package com.caixafacil.backend.service;

import com.caixafacil.backend.dto.CategoryRequest;
import com.caixafacil.backend.dto.CategoryResponse;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface CategoryService {
    CategoryResponse create(CategoryRequest request, MultipartFile file);
    List<CategoryResponse> get();
    void delete(String categoryId);
}
