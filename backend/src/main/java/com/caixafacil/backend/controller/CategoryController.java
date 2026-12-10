package com.caixafacil.backend.controller;

import com.caixafacil.backend.dto.CategoryRequest;
import com.caixafacil.backend.dto.CategoryResponse;
import com.caixafacil.backend.service.CategoryService;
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
@RequestMapping("/v1/categories")
@RequiredArgsConstructor
@Tag(name = "Categorias", description = "Endpoints para gerenciamento de categorias de produtos")
public class CategoryController {

    private final CategoryService categoryService;
    private final ObjectMapper objectMapper;

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @ResponseStatus(HttpStatus.CREATED)
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(
            summary = "Cadastrar nova categoria (Apenas ADMIN)",
            description = "Cria uma nova categoria. Envie os dados em JSON no campo 'data' e, opcionalmente, um arquivo de imagem no campo 'file'."
    )
    @ApiResponses(value = {
            @ApiResponse(
                    responseCode = "201",
                    description = "Categoria criada com sucesso",
                    content = @Content(mediaType = "application/json",
                            schema = @Schema(implementation = CategoryResponse.class))
            ),
            @ApiResponse(responseCode = "400", description = "JSON inválido ou dados incorretos", content = @Content),
            @ApiResponse(responseCode = "403", description = "Acesso negado: apenas ADMIN pode cadastrar categorias", content = @Content),
            @ApiResponse(responseCode = "409", description = "Já existe uma categoria cadastrada com este nome", content = @Content)
    })
    public CategoryResponse createCategory(
            @Parameter(description = "Dados da categoria em formato JSON", schema = @Schema(implementation = CategoryRequest.class))
            @RequestPart("data") String dataJson,
            @RequestPart(value = "file", required = false) MultipartFile file
    ) {
        try {
            CategoryRequest request = objectMapper.readValue(dataJson, CategoryRequest.class);
            return categoryService.create(request, file);
        } catch (JacksonException e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Formato de JSON inválido no campo 'data'.");
        }
    }

    @GetMapping
    @Operation(
            summary = "Listar todas as categorias",
            description = "Retorna uma lista com todas as categorias cadastradas no sistema."
    )
    @ApiResponse(responseCode = "200", description = "Lista de categorias retornada com sucesso")
    public List<CategoryResponse> getAllCategories() {
        return categoryService.get();
    }

    @DeleteMapping("/{categoryId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(
            summary = "Deletar uma categoria (Apenas ADMIN)",
            description = "Remove permanentemente uma categoria do sistema a partir do seu ID público (UUID)."
    )
    @ApiResponses(value = {
            @ApiResponse(responseCode = "204", description = "Categoria removida com sucesso"),
            @ApiResponse(responseCode = "403", description = "Acesso negado: apenas ADMIN pode deletar categorias", content = @Content),
            @ApiResponse(responseCode = "404", description = "Categoria não encontrada", content = @Content)
    })
    public void deleteCategory(@PathVariable String categoryId) {
        categoryService.delete(categoryId);
    }
}
