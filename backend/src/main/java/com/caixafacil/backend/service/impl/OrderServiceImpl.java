package com.caixafacil.backend.service.impl;

import com.caixafacil.backend.dto.OrderRequest;
import com.caixafacil.backend.dto.OrderResponse;
import com.caixafacil.backend.entity.Item;
import com.caixafacil.backend.entity.Order;
import com.caixafacil.backend.entity.OrderItem;
import com.caixafacil.backend.exception.BusinessException;
import com.caixafacil.backend.exception.ResourceNotFoundException;
import com.caixafacil.backend.mapper.OrderMapper;
import com.caixafacil.backend.repository.ItemRepository;
import com.caixafacil.backend.repository.OrderRepository;
import com.caixafacil.backend.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class OrderServiceImpl implements OrderService {

    private final OrderRepository orderRepository;
    private final ItemRepository itemRepository;
    private final OrderMapper orderMapper;

    @Override
    @Transactional
    public OrderResponse createOrder(OrderRequest request, String operatorName) {
        if (request.items() == null || request.items().isEmpty()) {
            throw new BusinessException("A venda deve conter pelo menos um item.");
        }

        Order order = Order.builder()
                .customerName((request.customerName() == null || request.customerName().isBlank())
                        ? "Consumidor Final"
                        : request.customerName().trim())
                .paymentMethod(request.paymentMethod() != null ? request.paymentMethod().toUpperCase() : "PIX")
                .operatorName(operatorName)
                .build();

        BigDecimal subtotal = BigDecimal.ZERO;

        for (OrderRequest.OrderItemRequest itemReq : request.items()) {
            if (itemReq.quantity() == null || itemReq.quantity() <= 0) {
                throw new BusinessException("Quantidade inválida para o item informado.");
            }

            Item product = itemRepository.findByItemId(itemReq.itemId())
                    .orElseThrow(() -> new ResourceNotFoundException("Produto não encontrado com ID: " + itemReq.itemId()));

            BigDecimal lineTotal = product.getPrice().multiply(BigDecimal.valueOf(itemReq.quantity()));
            subtotal = subtotal.add(lineTotal);

            OrderItem orderItem = OrderItem.builder()
                    .itemId(product.getItemId())
                    .itemName(product.getName())
                    .unitPrice(product.getPrice())
                    .quantity(itemReq.quantity())
                    .totalPrice(lineTotal)
                    .build();

            order.addItem(orderItem);
        }

        BigDecimal amountPaid = (request.amountPaid() != null && request.amountPaid().compareTo(BigDecimal.ZERO) > 0)
                ? request.amountPaid()
                : subtotal;

        if ("DINHEIRO".equals(order.getPaymentMethod()) && amountPaid.compareTo(subtotal) < 0) {
            throw new BusinessException("O valor pago em dinheiro é menor que o total da venda.");
        }

        BigDecimal changeAmount = "DINHEIRO".equals(order.getPaymentMethod())
                ? amountPaid.subtract(subtotal).max(BigDecimal.ZERO)
                : BigDecimal.ZERO;

        order.setSubtotal(subtotal);
        order.setAmountPaid(amountPaid);
        order.setChangeAmount(changeAmount);

        Order savedOrder = orderRepository.save(order);
        return orderMapper.toResponse(savedOrder);
    }

    @Override
    @Transactional(readOnly = true)
    public List<OrderResponse> getAllOrders() {
        return orderRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(orderMapper::toResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public OrderResponse getOrderById(String orderId) {
        Order order = orderRepository.findByOrderId(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Venda não encontrada com ID: " + orderId));
        return orderMapper.toResponse(order);
    }
}
