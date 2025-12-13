package net.othmanetanji.deliveryservice.dto;

import lombok.Data;

@Data
public class AssignDeliveryRequest {
    private Long deliveryPersonId;
    private String deliveryPersonName;
}

