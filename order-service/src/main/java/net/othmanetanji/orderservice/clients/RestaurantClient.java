package net.othmanetanji.orderservice.clients;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.List;

@FeignClient(name = "restaurant-service", url = "http://localhost:8081")
public interface RestaurantClient {

    @GetMapping("/restaurants/{id}/menu")
    List<MenuItemDTO> getMenu(@PathVariable("id") Long restaurantId);
}
