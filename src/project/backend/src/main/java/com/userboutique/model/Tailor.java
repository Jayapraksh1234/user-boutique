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
@Document(collection = "tailors")
public class Tailor {
    @Id
    private String id;
    
    private String name;
    private String email;
    private String phone;
    
    private Double rating;
    private Integer reviews;
    private String location;
    private Integer experience;
    
    private List<String> specialties;
    private Map<String, Integer> priceRange;
    private Map<String, Integer> deliveryTimeRange;
    private List<String> languages;
    
    private String avatar;
    private String description;
    private List<String> achievements;
    
    // Additional fields for ML matching
    private Double basePrice;
    private Integer avgDelivery;
    private Double workload;
    
    @Builder.Default
    private Boolean isActive = true;
    
    @CreatedDate
    private LocalDateTime createdAt;
    
    @LastModifiedDate
    private LocalDateTime updatedAt;
}