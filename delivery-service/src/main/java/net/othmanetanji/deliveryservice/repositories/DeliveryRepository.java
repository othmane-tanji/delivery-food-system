package net.othmanetanji.deliveryservice.repositories;

import net.othmanetanji.deliveryservice.entities.Delivery;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DeliveryRepository extends JpaRepository<Delivery, Long> {
    List<Delivery> findByDeliveryPersonId(Long deliveryPersonId);
    List<Delivery> findByDeliveryPersonIdIsNull();
    Delivery findByOrderId(Long orderId);
}
