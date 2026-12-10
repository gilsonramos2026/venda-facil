package com.caixafacil.backend.controller;

import com.caixafacil.backend.dto.CategoryRequest;
import com.caixafacil.backend.dto.CategoryResponse;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("v1/categories")
public class CategoryController {

    @PostMapping
    public CategoryResponse createCategory(@RequestBody CategoryRequest request){

    }
}
