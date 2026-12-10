package com.caixafacil.backend.dto;

public record CategoryRequest(
        String name,
        String description,
        String bgColor
) {
}
