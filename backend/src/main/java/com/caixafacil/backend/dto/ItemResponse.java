package com.caixafacil.backend.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import java.math.BigDecimal;
import java.time.Instant;

@Schema(description = "Dados públicos retornados de um item/produto")
public record ItemResponse(

        @Schema(description = "Identificador público único do item (UUID)", example = "550e8400-e29b-41d4-a716-446655440000")
        String itemId,

        @Schema(description = "Nome do produto", example = "Coca-Cola 2L")
        String name,

        @Schema(description = "Preço unitário", example = "12.50")
        BigDecimal price,

        @Schema(description = "Descrição do produto", example = "Refrigerante sabor cola garrafa PET 2 litros")
        String description,

        @Schema(description = "URL da imagem do produto")
        String imageUrl,

        @Schema(description = "UUID público da categoria vinculada")
        String categoryId,

        @Schema(description = "Nome da categoria vinculada", example = "Bebidas")
        String categoryName,

        @Schema(description = "Data e hora de criação")
        Instant createdAt,

        @Schema(description = "Data e hora da última atualização")
        Instant updatedAt
) {
}
