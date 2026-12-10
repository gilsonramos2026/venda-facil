package com.caixafacil.backend.controller;

import com.caixafacil.backend.dto.CategoryRequest;
import com.caixafacil.backend.dto.CategoryResponse;
import com.caixafacil.backend.service.CategoryService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("v1/categories")
@RequiredArgsConstructor
@Tag(name = "categorias", description = "Endpoints para gerenciamento de categorias de produtos")
public class CategoryController {

    private final CategoryService categoryService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(
            summary = "Cadastrar nova categoria",
            description = "Cria uma nova categoria no sistema e retorna os dados cadastrados com o ID público gerado."
    )
    @ApiResponses(value = {
            @ApiResponse(
                    responseCode = "201",
                    description = "categoria criada com sucesso",
                    content = @Content(mediaType = "application/Jason",
                    schema = @Schema(implementation = CategoryResponse.class))
            ),
            @ApiResponse(
                 responseCode = "400",
                 description = "Dados inválidos na requisição",
                 content = @Content
            ),
            @ApiResponse(
                    responseCode = "400",
                    description = "Dados inválidos na requisição",
                    content = @Content
            ),
            @ApiResponse(
                    responseCode = "409",
                    description = "Já existe uma categoria cadastrada com este nome",
                    content = @Content
            )
    })
    public CategoryResponse createCategory(@RequestBody CategoryRequest request){
        return categoryService.create(request);
    }
}
