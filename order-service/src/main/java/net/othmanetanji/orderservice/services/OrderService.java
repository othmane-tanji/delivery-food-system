package net.othmanetanji.orderservice.services;

import lombok.RequiredArgsConstructor;
import net.othmanetanji.orderservice.clients.MenuItemDTO;
import net.othmanetanji.orderservice.clients.RestaurantClient;
import net.othmanetanji.orderservice.dto.CreateOrderRequest;
import net.othmanetanji.orderservice.dto.OrderItemRequest;
import net.othmanetanji.orderservice.entities.Order;
import net.othmanetanji.orderservice.entities.OrderItem;
import net.othmanetanji.orderservice.repositories.OrderItemRepository;
import net.othmanetanji.orderservice.repositories.OrderRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepo;
    private final OrderItemRepository itemRepo;
    private final RestaurantClient restaurantClient;

    public Order createOrder(CreateOrderRequest request) {

        // Récupération du menu du restaurant (Feign)
        List<MenuItemDTO> menu = restaurantClient.getMenu(request.getRestaurantId());

        // Optionnel : validation basique que les menuItemIds existent dans le menu
        // (on transforme la liste en ids pour vérif rapide)
        List<Long> availableIds = menu.stream().map(MenuItemDTO::getId).toList();
        for (OrderItemRequest itemReq : request.getItems()) {
            if (!availableIds.contains(itemReq.getMenuItemId())) {
                throw new IllegalArgumentException("Menu item id " + itemReq.getMenuItemId() + " not found in restaurant " + request.getRestaurantId());
            }
        }

        // Création de la commande avec statut PENDING
        Order order = orderRepo.save(
                new Order(null, request.getRestaurantId(), request.getUserId(), request.getCustomerName(), "PENDING")
        );

        // Ajout des items
        for (OrderItemRequest i : request.getItems()) {
            itemRepo.save(new OrderItem(null, order.getId(), i.getMenuItemId(), i.getQuantity()));
        }

        return order;
    }

    public Order getOrder(Long id) {
        return orderRepo.findById(id).orElse(null);
    }

    public List<Order> getAllOrders() {
        return orderRepo.findAll();
    }

    public List<Order> getOrdersByUserId(Long userId) {
        return orderRepo.findByUserId(userId);
    }

    public Order updateOrderStatus(Long id, String status) {
        Order order = orderRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found"));
        order.setStatus(status);
        return orderRepo.save(order);
    }

    public List<OrderItem> getOrderItems(Long orderId) {
        return itemRepo.findByOrderId(orderId);
    }
}
