package com.caixafacil.backend.repository;

import com.caixafacil.backend.entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface CategoryRepository extends JpaRepository<Category, Long> {
    Optional<Category> findByCategoryId(String categoryId);

    boolean existsByCategoryId(String categoryId);
}
