package com.caixafacil.backend.service;

import com.caixafacil.backend.dto.OrderRequest;
import com.caixafacil.backend.dto.OrderResponse;

import java.util.List;

public interface OrderService {
    OrderResponse createOrder(OrderRequest request, String operatorName);
    List<OrderResponse> getAllOrders();
    OrderResponse getOrderById(String orderId);
}
