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
                null, // deliveryPersonId - will be assigned later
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

    // ➤ Récupérer une livraison par orderId
    public Delivery getDeliveryByOrderId(Long orderId) {
        return deliveryRepo.findByOrderId(orderId);
    }

    // ➤ Assigner un livreur à une livraison
    public Delivery assignDeliveryPerson(Long deliveryId, Long deliveryPersonId, String deliveryPersonName) {
        Delivery delivery = deliveryRepo.findById(deliveryId)
                .orElseThrow(() -> new RuntimeException("Delivery not found"));
        delivery.setDeliveryPersonId(deliveryPersonId);
        delivery.setDeliveryPersonName(deliveryPersonName);
        delivery.setStatus("PICKED_UP");
        return deliveryRepo.save(delivery);
    }

    // ➤ Assigner un livreur par orderId (crée la livraison si elle n'existe pas)
    public Delivery assignDeliveryPersonByOrderId(Long orderId, Long deliveryPersonId, String deliveryPersonName) {
        Delivery delivery = deliveryRepo.findByOrderId(orderId);
        
        // Si la livraison n'existe pas, on la crée
        if (delivery == null) {
            delivery = new Delivery();
            delivery.setOrderId(orderId);
            delivery.setStatus("CREATED");
            delivery.setCurrentLocation("Restaurant");
            delivery = deliveryRepo.save(delivery);
        }
        
        // Assigner le livreur
        delivery.setDeliveryPersonId(deliveryPersonId);
        delivery.setDeliveryPersonName(deliveryPersonName);
        delivery.setStatus("PICKED_UP");
        return deliveryRepo.save(delivery);
    }

    // ➤ Récupérer les livraisons d'un livreur
    public java.util.List<Delivery> getDeliveriesByPerson(Long deliveryPersonId) {
        return deliveryRepo.findByDeliveryPersonId(deliveryPersonId);
    }

    // ➤ Récupérer toutes les livraisons non assignées
    public java.util.List<Delivery> getUnassignedDeliveries() {
        return deliveryRepo.findByDeliveryPersonIdIsNull();
    }

    // ➤ Créer ou récupérer une livraison par orderId
    public Delivery getOrCreateDeliveryByOrderId(Long orderId) {
        Delivery delivery = deliveryRepo.findByOrderId(orderId);
        if (delivery == null) {
            delivery = new Delivery();
            delivery.setOrderId(orderId);
            delivery.setStatus("CREATED");
            delivery.setCurrentLocation("Restaurant");
            delivery = deliveryRepo.save(delivery);
        }
        return delivery;
    }
}
