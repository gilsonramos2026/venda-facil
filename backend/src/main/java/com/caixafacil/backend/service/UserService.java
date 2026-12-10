package com.caixafacil.backend.service;

import com.caixafacil.backend.dto.UserRequest;
import com.caixafacil.backend.dto.UserResponse;

import java.util.List;

public interface UserService {
    UserResponse registerUser(UserRequest request);
    List<UserResponse> getAllUsers();
    UserResponse updateUser(String userId, UserRequest request);
    void deleteUser(String userId);
}

