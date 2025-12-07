package net.othmanetanji.deliveryservice.services;

import lombok.RequiredArgsConstructor;
import net.othmanetanji.deliveryservice.dto.CreateDeliveryRequest;
import net.othmanetanji.deliveryservice.entities.Delivery;
import net.othmanetanji.deliveryservice.repositories.DeliveryRepository;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Mono;

@Service
@RequiredArgsConstructor
public class DeliveryService {

    private final DeliveryRepository deliveryRepo;

    // ➤ Créer une livraison
    public Delivery createDelivery(CreateDeliveryRequest request) {
        Delivery delivery = new Delivery(
                null,
                request.getOrderId(),
                request.getDeliveryPersonName(),
                "CREATED",
                "Restaurant"
        );
        return deliveryRepo.save(delivery);
    }

    // ➤ Mock de réponse sans API externe
    public Mono<String> getEstimatedTime(String origin, String destination) {
        return Mono.just("{\"estimated\":\"30 minutes\"}");
    }

    // ➤ Mettre à jour le statut
    public Delivery updateStatus(Long id, String newStatus) {
        Delivery delivery = deliveryRepo.findById(id).orElseThrow();
        delivery.setStatus(newStatus);
        return deliveryRepo.save(delivery);
    }

    // ➤ Récupérer une livraison
    public Delivery getDelivery(Long id) {
        return deliveryRepo.findById(id).orElse(null);
    }
}
