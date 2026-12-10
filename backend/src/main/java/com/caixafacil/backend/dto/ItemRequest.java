package com.caixafacil.backend.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import java.math.BigDecimal;

@Schema(description = "Dados de entrada para criação ou atualização de um item/produto")
public record ItemRequest(

        @Schema(description = "Nome do produto", example = "Coca-Cola 2L", requiredMode = Schema.RequiredMode.REQUIRED)
        String name,

        @Schema(description = "Preço unitário de venda", example = "12.50", requiredMode = Schema.RequiredMode.REQUIRED)
        BigDecimal price,

        @Schema(description = "Descrição detalhada do produto", example = "Refrigerante sabor cola garrafa PET 2 litros")
        String description,

        @Schema(description = "UUID público da categoria à qual o produto pertence", example = "550e8400-e29b-41d4-a716-446655440000", requiredMode = Schema.RequiredMode.REQUIRED)
        String categoryId,

        @Schema(description = "URL externa da imagem (opcional, ignorada se um arquivo for enviado)", example = "https://exemplo.com")
        String imageUrl
) {
}
