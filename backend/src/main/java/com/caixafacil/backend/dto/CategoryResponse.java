package com.caixafacil.backend.dto;

import io.swagger.v3.oas.annotations.media.Schema;

import java.time.Instant;

@Schema(description = "Dados de retorno de uma categoria cadastrada")
public record CategoryResponse(
        @Schema(description = "Identificador público único (UUID)", example = "550e8400-e29b-41d4-a716-446655440000")
        String categoryId,

        @Schema(description = "Nome da categoria", example = "Bebidas")
        String name,

        @Schema(description = "Descrição da categoria", example = "Refrigerantes, sucos naturais e águas")
        String description,

        @Schema(description = "Cor em hexadecimal", example = "#FF5733")
        String bgColor,

        @Schema(description = "URL da imagem ou ícone da categoria", example = "https://caixafacil.com")
        String imageUrl,

        @Schema(description = "Quantidade de produtos vinculados a esta categoria", example = "5")
        long itemCount,

        @Schema(description = "Data e hora de criação (UTC)", example = "2026-12-10T12:30:00Z")
        Instant createdAt,

        @Schema(description = "Data e hora da última atualização (UTC)", example = "2026-12-10T12:30:00Z")
        Instant updatedAt
) {
}
