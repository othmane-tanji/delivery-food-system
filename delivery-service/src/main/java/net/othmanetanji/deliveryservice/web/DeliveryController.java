package net.othmanetanji.deliveryservice.web;

import lombok.RequiredArgsConstructor;
import net.othmanetanji.deliveryservice.dto.CreateDeliveryRequest;
import net.othmanetanji.deliveryservice.entities.Delivery;
import net.othmanetanji.deliveryservice.services.DeliveryService;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Mono;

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

    // ➤ Simulation d'appel externe (Google Maps mock)
    @GetMapping("/estimate")
    public Mono<String> estimate(
            @RequestParam String origin,
            @RequestParam String destination) {
        return deliveryService.getEstimatedTime(origin, destination);
    }
}