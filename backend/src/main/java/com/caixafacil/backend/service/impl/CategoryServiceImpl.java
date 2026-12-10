package com.caixafacil.backend.service.impl;

import com.caixafacil.backend.dto.CategoryRequest;
import com.caixafacil.backend.dto.CategoryResponse;
import com.caixafacil.backend.entity.Category;
import com.caixafacil.backend.exception.BusinessException;
import com.caixafacil.backend.exception.ResourceNotFoundException;
import com.caixafacil.backend.mapper.CategoryMapper;
import com.caixafacil.backend.repository.CategoryRepository;
import com.caixafacil.backend.repository.ItemRepository;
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
    private final ItemRepository itemRepository;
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
        return categoryMapper.toResponse(newCategory, 0L);
    }

    @Override
    @Transactional(readOnly = true)
    public List<CategoryResponse> get() {
        return categoryRepository.findAll()
                .stream()
                .map(category -> categoryMapper.toResponse(
                        category,
                        itemRepository.countByCategoryId(category.getId())
                ))
                .toList();
    }

    @Override
    @Transactional
    public void delete(String categoryId) {
        Category category = categoryRepository.findByCategoryId(categoryId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Categoria não encontrada com o ID: " + categoryId
                ));

        long linkedItems = itemRepository.countByCategoryId(category.getId());
        if (linkedItems > 0) {
            throw new BusinessException(
                    "Não é possível excluir esta categoria pois existem " + linkedItems + " produto(s) vinculados a ela."
            );
        }

        fileStorageService.deleteFileByUrl(category.getImgUrl());
        categoryRepository.delete(category);
    }
}
