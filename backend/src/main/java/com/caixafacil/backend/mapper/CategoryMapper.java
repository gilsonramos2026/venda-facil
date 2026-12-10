package com.caixafacil.backend.mapper;

import com.caixafacil.backend.dto.CategoryRequest;
import com.caixafacil.backend.dto.CategoryResponse;
import com.caixafacil.backend.entity.Category;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface CategoryMapper {

    // Converte DTO de entrada para Entidade (mapeando imageUrl -> imgUrl)
    @Mapping(target = "id", ignore = true)
    @Mapping(target = "categoryId", ignore = true)
    @Mapping(source = "imageUrl", target = "imgUrl")
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    Category toEntity(CategoryRequest request);

    // Converte Entidade para Record de resposta automaticamente
    @Mapping(source = "imgUrl", target = "imageUrl")
    CategoryResponse toResponse(Category category);
}
