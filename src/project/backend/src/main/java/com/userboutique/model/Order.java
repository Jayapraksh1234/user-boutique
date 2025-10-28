package com.userboutique.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Document(collection = "orders")
public class Order {
    @Id
    private String id;
    
    private String userId;
    private String tailorId;
    private String tailorName;
    
    private Map<String, Object> measurements;
    private Object design;
    private String clothType;
    private String color;
    
    private OrderStatus status;
    
    private Pricing pricing;
    private Integer estimatedDelivery; // days
    private Double complexity;
    private QualityPrediction qualityPrediction;
    
    @CreatedDate
    private LocalDateTime createdAt;
    
    @LastModifiedDate
    private LocalDateTime updatedAt;

    // Order status enum
    public enum OrderStatus {
        PENDING, CONFIRMED, IN_PROGRESS, COMPLETED, CANCELLED
    }

    // Nested class for pricing
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class Pricing {
        private Double base;
        private Double final_;
        private Map<String, Double> breakdown;
    }

    // Nested class for quality prediction
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class QualityPrediction {
        private Double score;
        private String expectedQuality;
        private List<String> riskFactors;
    }
}