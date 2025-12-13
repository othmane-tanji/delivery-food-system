package net.othmanetanji.orderservice.clients;

import net.othmanetanji.orderservice.dto.AssignDeliveryDTO;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;

@FeignClient(name = "delivery-service")
public interface DeliveryClient {

    @PutMapping("/deliveries/order/{orderId}/assign")
    void assignDeliveryPerson(@PathVariable("orderId") Long orderId, @RequestBody AssignDeliveryDTO request);
}

