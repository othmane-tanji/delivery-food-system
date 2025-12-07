package net.othmanetanji.orderservice.clients;

import lombok.Data;

@Data
public class MenuItemDTO {
    private Long id;
    private Long restaurantId;
    private String name;
    private double price;
    private boolean available;
}
