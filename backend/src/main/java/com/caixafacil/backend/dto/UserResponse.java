package com.caixafacil.backend.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.Instant;

@Schema(description = "Dados públicos retornados de um usuário cadastrado")
public record UserResponse(

        @Schema(description = "Identificador público único (UUID)", example = "550e8400-e29b-41d4-a716-446655440000")
        String userId,

        @Schema(description = "Nome completo do usuário", example = "João Silva")
        String name,

        @Schema(description = "E-mail cadastrado", example = "joao@caixafacil.com")
        String email,

        @Schema(description = "Papel de acesso no sistema", example = "ROLE_ADMIN")
        String role,

        @Schema(description = "Data e hora de criação")
        Instant createdAt,

        @Schema(description = "Data e hora da última atualização")
        Instant updatedAt
) {
}
