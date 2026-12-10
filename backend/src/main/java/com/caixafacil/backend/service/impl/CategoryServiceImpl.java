package com.caixafacil.backend.service.impl;

import com.caixafacil.backend.dto.CategoryRequest;
import com.caixafacil.backend.dto.CategoryResponse;
import com.caixafacil.backend.entity.Category;
import com.caixafacil.backend.exception.ResourceNotFoundException;
import com.caixafacil.backend.mapper.CategoryMapper;
import com.caixafacil.backend.repository.CategoryRepository;
import com.caixafacil.backend.service.CategoryService;
import com.caixafacil.backend.service.FileStorageService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CategoryServiceImpl implements CategoryService {

    private final CategoryRepository categoryRepository;
    private final CategoryMapper categoryMapper;
    private final FileStorageService fileStorageService;

    @Override
    @Transactional
    public CategoryResponse create(CategoryRequest request, MultipartFile file) {
        Category newCategory = categoryMapper.toEntity(request);

        if (file != null && !file.isEmpty()) {
            String savedImageUrl = fileStorageService.saveFile(file, "categories");
            newCategory.setImgUrl(savedImageUrl);
        }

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

        fileStorageService.deleteFileByUrl(category.getImgUrl());
        categoryRepository.delete(category);
    }
}
