package com.caixafacil.backend.service.impl;

import com.caixafacil.backend.dto.UserRequest;
import com.caixafacil.backend.dto.UserResponse;
import com.caixafacil.backend.entity.User;
import com.caixafacil.backend.exception.ResourceNotFoundException;
import com.caixafacil.backend.mapper.UserMapper;
import com.caixafacil.backend.repository.UserRepository;
import com.caixafacil.backend.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final UserMapper userMapper;
    private final PasswordEncoder passwordEncoder;

    @Override
    @Transactional
    public UserResponse registerUser(UserRequest request) {
        if (userRepository.existsByEmail(request.email())) {
            throw new DataIntegrityViolationException("Já existe um usuário cadastrado com este e-mail.");
        }

        User newUser = userMapper.toEntity(request);
        newUser.setPassword(passwordEncoder.encode(request.password()));

        // Garante o prefixo ROLE_ (ex: ADMIN -> ROLE_ADMIN)
        String rawRole = (request.role() == null || request.role().isBlank()) ? "ROLE_USER" : request.role().trim().toUpperCase();
        newUser.setRole(rawRole.startsWith("ROLE_") ? rawRole : "ROLE_" + rawRole);

        newUser = userRepository.save(newUser);
        return userMapper.toResponse(newUser);
    }

    @Override
    @Transactional(readOnly = true)
    public List<UserResponse> getAllUsers() {
        return userRepository.findAll()
                .stream()
                .map(userMapper::toResponse)
                .toList();
    }

    @Override
    @Transactional
    public void deleteUser(String userId) {
        User user = userRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Usuário não encontrado com o ID: " + userId
                ));

        userRepository.delete(user);
    }

    @Override
    @Transactional
    public UserResponse updateUser(String userId, UserRequest request) {
        User user = userRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Usuário não encontrado com o ID: " + userId
                ));

        // Verifica se o novo e-mail já está em uso por outro usuário
        if (!user.getEmail().equalsIgnoreCase(request.email()) && userRepository.existsByEmail(request.email())) {
            throw new DataIntegrityViolationException("Já existe outro usuário cadastrado com este e-mail.");
        }

        user.setName(request.name());
        user.setEmail(request.email());

        // Só atualiza a senha se uma nova for enviada
        if (request.password() != null && !request.password().isBlank()) {
            user.setPassword(passwordEncoder.encode(request.password()));
        }

        if (request.role() != null && !request.role().isBlank()) {
            String rawRole = request.role().trim().toUpperCase();
            user.setRole(rawRole.startsWith("ROLE_") ? rawRole : "ROLE_" + rawRole);
        }

        user = userRepository.save(user);
        return userMapper.toResponse(user);
    }

}

