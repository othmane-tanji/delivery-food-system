package net.othmanetanji.deliveryservice.entities;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Delivery {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long orderId;
    private Long deliveryPersonId; // User ID of the delivery person
    private String deliveryPersonName;
    private String status; // CREATED, PICKED_UP, DELIVERING, DELIVERED
    private String currentLocation;

}
