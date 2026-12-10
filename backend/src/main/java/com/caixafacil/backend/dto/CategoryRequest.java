package com.caixafacil.backend.dto;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "Dados de entrada para criação ou atualização de uma categoria")
public record CategoryRequest(

        @Schema(description = "Nome único da categoria", example = "Bebidas", requiredMode = Schema.RequiredMode.REQUIRED)
        String name,

        @Schema(description = "Descrição detalhada da categoria", example = "Refrigerantes, sucos naturais e águas")
        String description,

        @Schema(description = "Cor de destaque em hexadecimal para exibição no PDV", example = "#FF5733")
        String bgColor,

        @Schema(description = "URL externa da imagem (opcional)", example = "https://flaticon.com")
        String imageUrl

) {
}
