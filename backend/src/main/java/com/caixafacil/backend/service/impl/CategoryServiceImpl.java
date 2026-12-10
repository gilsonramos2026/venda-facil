package com.caixafacil.backend.service.impl;

import com.caixafacil.backend.dto.CategoryRequest;
import com.caixafacil.backend.dto.CategoryResponse;
import com.caixafacil.backend.entity.Category;
import com.caixafacil.backend.exception.ResourceNotFoundException;
import com.caixafacil.backend.mapper.CategoryMapper;
import com.caixafacil.backend.repository.CategoryRepository;
import com.caixafacil.backend.service.CategoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class CategoryServiceImpl implements CategoryService {

    private final CategoryRepository categoryRepository;
    private final CategoryMapper categoryMapper;

    @Override
    @Transactional
    public CategoryResponse create(CategoryRequest request) {
        Category newCategory = categoryMapper.toEntity(request);
        newCategory = categoryRepository.save(newCategory);
        return categoryMapper.toResponse(newCategory);
    }

    @Override
    @Transactional(readOnly = true)
    public List<CategoryResponse> get() {
        return categoryRepository.findAll()
                .stream()
                .map(categoryMapper::toResponse)
                .toList();
    }

    @Override
    @Transactional
    public void delete(String categoryId) {
        Category category = categoryRepository.findByCategoryId(categoryId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Categoria não encontrada com o ID: " + categoryId
                ));
        categoryRepository.delete(category);
    }


}
