package com.caixafacil.backend.controller;

import com.caixafacil.backend.dto.ItemRequest;
import com.caixafacil.backend.dto.ItemResponse;
import com.caixafacil.backend.service.ItemService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;
import tools.jackson.core.JacksonException;
import tools.jackson.databind.ObjectMapper;

import java.util.List;

@RestController
@RequestMapping("/v1/items")
@RequiredArgsConstructor
@Tag(name = "Itens / Produtos", description = "Endpoints para gerenciamento de produtos do catálogo e PDV")
public class ItemController {

    private final ItemService itemService;
    private final ObjectMapper objectMapper;

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @ResponseStatus(HttpStatus.CREATED)
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(
            summary = "Cadastrar novo item/produto (Apenas ADMIN)",
            description = "Cria um novo item vinculado a uma categoria. Envie os dados em JSON no campo 'data' e, opcionalmente, um arquivo de imagem no campo 'file'."
    )
    @ApiResponses(value = {
            @ApiResponse(responseCode = "201", description = "Item criado com sucesso"),
            @ApiResponse(responseCode = "400", description = "JSON inválido ou dados incorretos", content = @Content),
            @ApiResponse(responseCode = "403", description = "Acesso negado: apenas ADMIN pode cadastrar itens", content = @Content),
            @ApiResponse(responseCode = "404", description = "Categoria não encontrada", content = @Content)
    })
    public ItemResponse createItem(
            @Parameter(description = "Dados do item em formato JSON", schema = @Schema(implementation = ItemRequest.class))
            @RequestPart("data") String dataJson,
            @RequestPart(value = "file", required = false) MultipartFile file
    ) {
        try {
            ItemRequest request = objectMapper.readValue(dataJson, ItemRequest.class);
            return itemService.create(request, file);
        } catch (JacksonException e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Formato de JSON inválido no campo 'data'.");
        }
    }

    @GetMapping
    @Operation(
            summary = "Listar todos os itens/produtos",
            description = "Retorna todos os itens cadastrados (ou filtrados por categoryId via query param opcional)."
    )
    @ApiResponse(responseCode = "200", description = "Lista de itens retornada com sucesso")
    public List<ItemResponse> getAllItems(
            @RequestParam(value = "categoryId", required = false) String categoryId
    ) {
        if (categoryId != null && !categoryId.isBlank()) {
            return itemService.getByCategory(categoryId);
        }
        return itemService.getAll();
    }

    @PutMapping(value = "/{itemId}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(
            summary = "Atualizar um item/produto (Apenas ADMIN)",
            description = "Atualiza dados, preço, categoria ou imagem de um item existente."
    )
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Item atualizado com sucesso"),
            @ApiResponse(responseCode = "400", description = "JSON inválido", content = @Content),
            @ApiResponse(responseCode = "403", description = "Acesso negado: apenas ADMIN pode editar itens", content = @Content),
            @ApiResponse(responseCode = "404", description = "Item ou categoria não encontrada", content = @Content)
    })
    public ItemResponse updateItem(
            @PathVariable String itemId,
            @Parameter(description = "Dados atualizados do item em JSON", schema = @Schema(implementation = ItemRequest.class))
            @RequestPart("data") String dataJson,
            @RequestPart(value = "file", required = false) MultipartFile file
    ) {
        try {
            ItemRequest request = objectMapper.readValue(dataJson, ItemRequest.class);
            return itemService.update(itemId, request, file);
        } catch (JacksonException e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Formato de JSON inválido no campo 'data'.");
        }
    }

    @DeleteMapping("/{itemId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(
            summary = "Deletar um item/produto (Apenas ADMIN)",
            description = "Remove permanentemente um item e sua imagem local (se houver) a partir do UUID público."
    )
    @ApiResponses(value = {
            @ApiResponse(responseCode = "204", description = "Item removido com sucesso"),
            @ApiResponse(responseCode = "403", description = "Acesso negado: apenas ADMIN pode deletar itens", content = @Content),
            @ApiResponse(responseCode = "404", description = "Item não encontrado", content = @Content)
    })
    public void deleteItem(@PathVariable String itemId) {
        itemService.delete(itemId);
    }
}
