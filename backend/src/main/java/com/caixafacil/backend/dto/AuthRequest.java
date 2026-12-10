package com.caixafacil.backend.dto;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "Credenciais de acesso para realizar login")
public record AuthRequest(

        @Schema(description = "E-mail cadastrado", example = "admin@caixafacil.com", requiredMode = Schema.RequiredMode.REQUIRED)
        String email,

        @Schema(description = "Senha do usuário", example = "admin123", requiredMode = Schema.RequiredMode.REQUIRED)
        String password
) {
}
