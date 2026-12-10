package com.caixafacil.backend.controller;

import com.caixafacil.backend.dto.AuthRequest;
import com.caixafacil.backend.dto.AuthResponse;
import com.caixafacil.backend.dto.UserRequest;
import com.caixafacil.backend.dto.UserResponse;
import com.caixafacil.backend.entity.User;
import com.caixafacil.backend.repository.UserRepository;
import com.caixafacil.backend.service.JwtService;
import com.caixafacil.backend.service.UserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.Map;

@RestController
@RequestMapping("/v1/auth")
@RequiredArgsConstructor
@Tag(name = "Autenticação", description = "Endpoints públicos para login e geração de token JWT")
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final UserRepository userRepository;
    private final UserService userService;

    @PostMapping("/login")
    @Operation(
            summary = "Realizar login no sistema",
            description = "Autentica o usuário por e-mail e senha e retorna o token JWT para acesso às rotas protegidas."
    )
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Login realizado com sucesso"),
            @ApiResponse(responseCode = "401", description = "E-mail ou senha inválidos")
    })
    public AuthResponse login(@RequestBody AuthRequest request) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.email(), request.password())
        );

        User user = (User) authentication.getPrincipal();
        String token = jwtService.generateToken(user);

        return new AuthResponse(
                token,
                user.getEmail(),
                user.getName(),
                user.getRole()
        );
    }

    @GetMapping("/setup-status")
    @Operation(summary = "Verifica se já existe um administrador cadastrado no sistema")
    public Map<String, Boolean> getSetupStatus() {
        boolean hasAdmin = userRepository.existsByRole("ROLE_ADMIN");
        return Map.of("hasAdmin", hasAdmin);
    }

    @PostMapping("/setup-admin")
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Cria o primeiro administrador do sistema (bloqueado após o primeiro cadastro)")
    public UserResponse setupFirstAdmin(@RequestBody UserRequest request) {
        if (userRepository.existsByRole("ROLE_ADMIN")) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "O administrador inicial já foi configurado. Faça login para gerenciar usuários."
            );
        }

        UserRequest adminRequest = new UserRequest(
                request.name(),
                request.email(),
                request.password(),
                "ROLE_ADMIN"
        );
        return userService.registerUser(adminRequest);
    }
}
