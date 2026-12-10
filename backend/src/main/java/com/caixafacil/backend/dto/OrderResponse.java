package com.caixafacil.backend.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;

@Schema(description = "Comprovante completo de uma venda registrada")
public record OrderResponse(
        String orderId,
        String customerName,
        String paymentMethod,
        BigDecimal subtotal,
        BigDecimal amountPaid,
        BigDecimal changeAmount,
        String operatorName,
        Instant createdAt,
        List<OrderItemResponse> items
) {
    public record OrderItemResponse(
            String itemId,
            String itemName,
            BigDecimal unitPrice,
            Integer quantity,
            BigDecimal totalPrice
    ) {}
}
