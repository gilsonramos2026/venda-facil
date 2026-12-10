package com.caixafacil.backend.repository;

import com.caixafacil.backend.entity.Item;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ItemRepository extends JpaRepository<Item, Long> {

    Optional<Item> findByItemId(String itemId);

    List<Item> findByCategoryCategoryId(String categoryId);

    long countByCategoryId(Long categoryId);
}
