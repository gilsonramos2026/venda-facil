package com.caixafacil.backend.dto;

import java.sql.Timestamp;

public record CategoryResponse(
        String categoryId,
        String name,
        String description,
        String bgColor,
        String imageUrl,
        Timestamp createdAt,
        Timestamp updatedAt
) {
}
