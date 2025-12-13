package net.othmanetanji.deliveryservice.web;

import lombok.RequiredArgsConstructor;
import net.othmanetanji.deliveryservice.dto.AssignDeliveryRequest;
import net.othmanetanji.deliveryservice.dto.CreateDeliveryRequest;
import net.othmanetanji.deliveryservice.entities.Delivery;
import net.othmanetanji.deliveryservice.services.DeliveryService;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Mono;

import java.util.List;

@RestController
@RequestMapping("/deliveries")
@RequiredArgsConstructor
public class DeliveryController {

    private final DeliveryService deliveryService;

    // ➤ Créer une livraison
    @PostMapping
    public Delivery create(@RequestBody CreateDeliveryRequest request) {
        return deliveryService.createDelivery(request);
    }

    // ➤ Mettre à jour le statut
    @PutMapping("/{id}/status/{status}")
    public Delivery updateStatus(@PathVariable Long id, @PathVariable String status) {
        return deliveryService.updateStatus(id, status);
    }

    // ➤ Récupérer
    @GetMapping("/{id}")
    public Delivery getById(@PathVariable Long id) {
        return deliveryService.getDelivery(id);
    }

    // ➤ Assigner un livreur (Admin) - par delivery ID
    @PutMapping("/{id}/assign")
    public Delivery assignDeliveryPerson(@PathVariable Long id, @RequestBody AssignDeliveryRequest request) {
        return deliveryService.assignDeliveryPerson(id, request.getDeliveryPersonId(), request.getDeliveryPersonName());
    }

    // ➤ Assigner un livreur par orderId (Admin) - crée la livraison si elle n'existe pas
    @PutMapping("/order/{orderId}/assign")
    public Delivery assignDeliveryPersonByOrderId(@PathVariable Long orderId, @RequestBody AssignDeliveryRequest request) {
        return deliveryService.assignDeliveryPersonByOrderId(orderId, request.getDeliveryPersonId(), request.getDeliveryPersonName());
    }

    // ➤ Récupérer les livraisons d'un livreur
    @GetMapping("/person/{deliveryPersonId}")
    public List<Delivery> getDeliveriesByPerson(@PathVariable Long deliveryPersonId) {
        return deliveryService.getDeliveriesByPerson(deliveryPersonId);
    }

    // ➤ Récupérer les livraisons non assignées (Admin)
    @GetMapping("/unassigned")
    public List<Delivery> getUnassignedDeliveries() {
        return deliveryService.getUnassignedDeliveries();
    }

    // ➤ Récupérer par orderId (crée si n'existe pas)
    @GetMapping("/order/{orderId}")
    public Delivery getByOrderId(@PathVariable Long orderId) {
        Delivery delivery = deliveryService.getDeliveryByOrderId(orderId);
        if (delivery == null) {
            // Créer une livraison par défaut si elle n'existe pas
            return deliveryService.getOrCreateDeliveryByOrderId(orderId);
        }
        return delivery;
    }

    // ➤ Simulation d'appel externe (Google Maps mock)
    @GetMapping("/estimate")
    public Mono<String> estimate(
            @RequestParam String origin,
            @RequestParam String destination) {
        return deliveryService.getEstimatedTime(origin, destination);
    }
}