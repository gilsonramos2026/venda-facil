package com.caixafacil.backend.controller;

import com.caixafacil.backend.dto.OrderRequest;
import com.caixafacil.backend.dto.OrderResponse;
import com.caixafacil.backend.entity.User;
import com.caixafacil.backend.service.OrderService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/v1/orders")
@RequiredArgsConstructor
@Tag(name = "Vendas / Pedidos", description = "Endpoints para registro e consulta de vendas no PDV")
public class OrderController {

    private final OrderService orderService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Registrar uma nova venda", description = "Grava a venda e os itens vendidos no banco de dados.")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "201", description = "Venda registrada com sucesso"),
            @ApiResponse(responseCode = "400", description = "Carrinho vazio ou valor pago insuficiente"),
            @ApiResponse(responseCode = "404", description = "Produto não encontrado")
    })
    public OrderResponse createOrder(@RequestBody OrderRequest request, Authentication authentication) {
        String operatorName = "Operador";
        if (authentication != null && authentication.getPrincipal() instanceof User user) {
            operatorName = user.getName();
        }
        return orderService.createOrder(request, operatorName);
    }

    @GetMapping
    @Operation(summary = "Listar histórico de vendas", description = "Retorna todas as vendas ordenadas da mais recente para a mais antiga.")
    public List<OrderResponse> getAllOrders() {
        return orderService.getAllOrders();
    }

    @GetMapping("/{orderId}")
    @Operation(summary = "Buscar detalhes de uma venda pelo UUID")
    public OrderResponse getOrderById(@PathVariable String orderId) {
        return orderService.getOrderById(orderId);
    }
}
