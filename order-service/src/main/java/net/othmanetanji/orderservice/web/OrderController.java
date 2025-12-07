package net.othmanetanji.orderservice.web;

import lombok.RequiredArgsConstructor;
import net.othmanetanji.orderservice.dto.CreateOrderRequest;
import net.othmanetanji.orderservice.entities.Order;
import net.othmanetanji.orderservice.services.OrderService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/orders")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;

    // ➤ Créer une commande
    @PostMapping
    public Order create(@RequestBody CreateOrderRequest request) {
        return orderService.createOrder(request);
    }

    // ➤ Récupérer une commande par ID
    @GetMapping("/{id}")
    public Order getById(@PathVariable Long id) {
        return orderService.getOrder(id);
    }
}
