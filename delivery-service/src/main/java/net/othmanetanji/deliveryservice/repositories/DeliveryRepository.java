package net.othmanetanji.deliveryservice.repositories;

import net.othmanetanji.deliveryservice.entities.Delivery;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DeliveryRepository extends JpaRepository<Delivery, Long> {
}
