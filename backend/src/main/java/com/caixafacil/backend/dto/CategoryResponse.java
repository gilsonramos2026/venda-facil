package com.caixafacil.backend.dto;

import java.time.Instant;

public record CategoryResponse(
        String categoryId,
        String name,
        String description,
        String bgColor,
        String imageUrl,
        Instant createdAt,
        Instant updatedAt
) {
}
