package net.othmanetanji.deliveryservice.dto;

import lombok.Data;

@Data
public class CreateDeliveryRequest {
    private Long orderId;
    private String deliveryPersonName;
}
