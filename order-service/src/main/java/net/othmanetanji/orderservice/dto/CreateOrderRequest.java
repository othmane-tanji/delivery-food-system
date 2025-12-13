package net.othmanetanji.orderservice.dto;

import lombok.Data;

import java.util.List;

@Data
public class CreateOrderRequest {
    private Long restaurantId;
    private Long userId; // Customer ID
    private String customerName;
    private List<OrderItemRequest> items;
}
