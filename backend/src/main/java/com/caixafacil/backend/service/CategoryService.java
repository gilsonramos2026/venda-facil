package com.caixafacil.backend.service;

import com.caixafacil.backend.dto.CategoryRequest;
import com.caixafacil.backend.dto.CategoryResponse;

public interface CategoryService {
    CategoryResponse create(CategoryRequest request);
}
