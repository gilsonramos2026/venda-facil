package com.caixafacil.backend.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import java.math.BigDecimal;
import java.util.List;

@Schema(description = "Dados de entrada para registrar uma venda no PDV")
public record OrderRequest(

        @Schema(description = "Nome ou CPF do cliente (opcional)", example = "Consumidor Final")
        String customerName,

        @Schema(description = "Forma de pagamento (PIX, CARTAO, DINHEIRO)", example = "PIX", requiredMode = Schema.RequiredMode.REQUIRED)
        String paymentMethod,

        @Schema(description = "Valor entregue pelo cliente (usado para calcular troco no dinheiro)", example = "50.00")
        BigDecimal amountPaid,

        @Schema(description = "Lista de itens vendidos", requiredMode = Schema.RequiredMode.REQUIRED)
        List<OrderItemRequest> items
) {
    public record OrderItemRequest(
            @Schema(description = "UUID público do produto", requiredMode = Schema.RequiredMode.REQUIRED)
            String itemId,

            @Schema(description = "Quantidade vendida", example = "2", requiredMode = Schema.RequiredMode.REQUIRED)
            Integer quantity
    ) {}
}
