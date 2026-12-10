package com.caixafacil.backend.mapper;

import com.caixafacil.backend.dto.OrderResponse;
import com.caixafacil.backend.entity.Order;
import com.caixafacil.backend.entity.OrderItem;
import org.mapstruct.Mapper;

import java.util.List;

@Mapper(componentModel = "spring")
public interface OrderMapper {

    OrderResponse toResponse(Order order);

    OrderResponse.OrderItemResponse toItemResponse(OrderItem orderItem);

    List<OrderResponse.OrderItemResponse> toItemResponseList(List<OrderItem> items);
}
