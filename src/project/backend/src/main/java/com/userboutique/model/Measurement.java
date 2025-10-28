package com.userboutique.model;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import lombok.Builder;
import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.index.Indexed;

import java.time.LocalDateTime;
import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Document(collection = "measurements")
public class Measurement {
    @Id
    private String id;

    @Indexed
    private String userId;

    private Map<String, Object> measurements;

    @CreatedDate
    @Indexed
    private LocalDateTime createdAt;
}