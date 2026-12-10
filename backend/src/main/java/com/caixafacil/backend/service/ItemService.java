package com.caixafacil.backend.service;

import com.caixafacil.backend.dto.ItemRequest;
import com.caixafacil.backend.dto.ItemResponse;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface ItemService {
    ItemResponse create(ItemRequest request, MultipartFile file);
    List<ItemResponse> getAll();
    List<ItemResponse> getByCategory(String categoryId);
    ItemResponse update(String itemId, ItemRequest request, MultipartFile file);
    void delete(String itemId);
}
