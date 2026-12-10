package com.caixafacil.backend.service.impl;

import com.caixafacil.backend.dto.ItemRequest;
import com.caixafacil.backend.dto.ItemResponse;
import com.caixafacil.backend.entity.Category;
import com.caixafacil.backend.entity.Item;
import com.caixafacil.backend.exception.ResourceNotFoundException;
import com.caixafacil.backend.mapper.ItemMapper;
import com.caixafacil.backend.repository.CategoryRepository;
import com.caixafacil.backend.repository.ItemRepository;
import com.caixafacil.backend.service.FileStorageService;
import com.caixafacil.backend.service.ItemService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ItemServiceImpl implements ItemService {

    private final ItemRepository itemRepository;
    private final CategoryRepository categoryRepository;
    private final ItemMapper itemMapper;
    private final FileStorageService fileStorageService;

    @Override
    @Transactional
    public ItemResponse create(ItemRequest request, MultipartFile file) {
        Category category = categoryRepository.findByCategoryId(request.categoryId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Categoria não encontrada com o ID: " + request.categoryId()
                ));

        Item newItem = itemMapper.toEntity(request);
        newItem.setCategory(category);

        if (file != null && !file.isEmpty()) {
            String savedImageUrl = fileStorageService.saveFile(file, "items");
            newItem.setImgUrl(savedImageUrl);
        }

        newItem = itemRepository.save(newItem);
        return itemMapper.toResponse(newItem);
    }

    @Override
    @Transactional(readOnly = true)
    public List<ItemResponse> getAll() {
        return itemRepository.findAll()
                .stream()
                .map(itemMapper::toResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<ItemResponse> getByCategory(String categoryId) {
        if (!categoryRepository.existsByCategoryId(categoryId)) {
            throw new ResourceNotFoundException("Categoria não encontrada com o ID: " + categoryId);
        }

        return itemRepository.findByCategoryCategoryId(categoryId)
                .stream()
                .map(itemMapper::toResponse)
                .toList();
    }

    @Override
    @Transactional
    public ItemResponse update(String itemId, ItemRequest request, MultipartFile file) {
        Item item = itemRepository.findByItemId(itemId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Item não encontrado com o ID: " + itemId
                ));

        Category category = categoryRepository.findByCategoryId(request.categoryId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Categoria não encontrada com o ID: " + request.categoryId()
                ));

        item.setName(request.name());
        item.setPrice(request.price());
        item.setDescription(request.description());
        item.setCategory(category);

        if (file != null && !file.isEmpty()) {
            // Remove imagem antiga do disco (se era local) e salva a nova
            fileStorageService.deleteFileByUrl(item.getImgUrl());
            String savedImageUrl = fileStorageService.saveFile(file, "items");
            item.setImgUrl(savedImageUrl);
        } else if (request.imageUrl() != null) {
            if (!request.imageUrl().equals(item.getImgUrl())) {
                fileStorageService.deleteFileByUrl(item.getImgUrl());
            }
            item.setImgUrl(request.imageUrl().isBlank() ? null : request.imageUrl());
        }

        item = itemRepository.save(item);
        return itemMapper.toResponse(item);
    }

    @Override
    @Transactional
    public void delete(String itemId) {
        Item item = itemRepository.findByItemId(itemId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Item não encontrado com o ID: " + itemId
                ));

        fileStorageService.deleteFileByUrl(item.getImgUrl());
        itemRepository.delete(item);
    }
}
