package net.othmanetanji.orderservice.web;

import lombok.RequiredArgsConstructor;
import net.othmanetanji.orderservice.dto.CreateOrderRequest;
import net.othmanetanji.orderservice.entities.Order;
import net.othmanetanji.orderservice.entities.OrderItem;
import net.othmanetanji.orderservice.services.OrderService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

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

    // ➤ Récupérer toutes les commandes (Admin)
    @GetMapping
    public List<Order> getAllOrders() {
        return orderService.getAllOrders();
    }

    // ➤ Récupérer les commandes d'un utilisateur
    @GetMapping("/user/{userId}")
    public List<Order> getOrdersByUser(@PathVariable Long userId) {
        return orderService.getOrdersByUserId(userId);
    }

    // ➤ Mettre à jour le statut d'une commande (Admin)
    @PutMapping("/{id}/status")
    public Order updateStatus(@PathVariable Long id, @RequestParam String status) {
        return orderService.updateOrderStatus(id, status);
    }

    // ➤ Récupérer les items d'une commande
    @GetMapping("/{id}/items")
    public List<OrderItem> getOrderItems(@PathVariable Long id) {
        return orderService.getOrderItems(id);
    }

    // ➤ Assigner un livreur à une commande (Admin)
    @PutMapping("/{id}/assign-delivery")
    public Order assignDeliveryPerson(@PathVariable Long id, @RequestBody net.othmanetanji.orderservice.dto.AssignDeliveryDTO request) {
        return orderService.assignDeliveryPerson(id, request);
    }
}
