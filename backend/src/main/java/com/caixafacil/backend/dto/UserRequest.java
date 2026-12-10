package com.caixafacil.backend.dto;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "Dados de entrada para cadastro ou atualização de um usuário")
public record UserRequest(

        @Schema(description = "Nome completo do usuário", example = "João Silva", requiredMode = Schema.RequiredMode.REQUIRED)
        String name,

        @Schema(description = "E-mail único para login", example = "joao@caixafacil.com", requiredMode = Schema.RequiredMode.REQUIRED)
        String email,

        @Schema(description = "Senha de acesso (será criptografada com BCrypt)", example = "Senha@123", requiredMode = Schema.RequiredMode.REQUIRED)
        String password,

        @Schema(description = "Papel/Permissão no sistema (ROLE_ADMIN ou ROLE_USER)", example = "ROLE_ADMIN")
        String role
) {
}

