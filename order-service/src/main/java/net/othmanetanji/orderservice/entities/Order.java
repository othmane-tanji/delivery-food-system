package net.othmanetanji.orderservice.entities;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity(name = "orders") // "order" est mot réservé SQL, on évite conflit
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Order {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long restaurantId;
    private Long userId; // Customer who placed the order
    private String customerName;
    private String status; // PENDING, ACCEPTED, REJECTED, IN_DELIVERY, DELIVERED
}
