package com.caixafacil.backend.mapper;

import com.caixafacil.backend.dto.ItemRequest;
import com.caixafacil.backend.dto.ItemResponse;
import com.caixafacil.backend.entity.Item;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface ItemMapper {

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "itemId", ignore = true)
    @Mapping(target = "category", ignore = true) // Será associada no Service via categoryId
    @Mapping(source = "imageUrl", target = "imgUrl")
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    Item toEntity(ItemRequest request);

    @Mapping(source = "imgUrl", target = "imageUrl")
    @Mapping(source = "category.categoryId", target = "categoryId")
    @Mapping(source = "category.name", target = "categoryName")
    ItemResponse toResponse(Item item);
}

