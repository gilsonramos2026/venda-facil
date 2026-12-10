package com.caixafacil.backend.service;

import com.caixafacil.backend.dto.CategoryRequest;
import com.caixafacil.backend.dto.CategoryResponse;

import java.util.List;

public interface CategoryService {
    CategoryResponse create(CategoryRequest request);

    List<CategoryResponse> get();

    void delete(String categoryId);
}
