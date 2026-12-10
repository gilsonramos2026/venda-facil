package com.caixafacil.backend.dto;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "Resposta contendo o token JWT e os dados do usuário autenticado")
public record AuthResponse(

        @Schema(description = "Token JWT para enviar no cabeçalho Authorization: Bearer <token>")
        String token,

        @Schema(description = "E-mail do usuário autenticado", example = "admin@caixafacil.com")
        String email,

        @Schema(description = "Nome do usuário autenticado", example = "Administrador")
        String name,

        @Schema(description = "Papel/Permissão do usuário", example = "ROLE_ADMIN")
        String role
) {
}
