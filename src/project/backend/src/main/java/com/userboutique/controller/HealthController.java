package com.userboutique.controller;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.Map;

@RestController
@RequestMapping("/health")
@RequiredArgsConstructor
@Slf4j
@CrossOrigin(origins = {"htt.//localhost:3000", "htt.//localhost:5173"})
public class HealthController {

    private final MongoTemplate mongoTemplate;

    @GetMapping
    public ResponseEntity<Map<String, Object>> healthCheck() {
        try {
            // Test MongoDB connection
            mongoTemplate.getCollectionNames();
            
            Map<String, Object> health = Map.of(
                    "status", "ok",
                    "timestamp", LocalDateTime.now().toString(),
                    "services", Map.of(
                            "auth", "ok",
                            "ml_engine", "ok",
                            "orders", "ok",
                            "measurements", "ok",
                            "analytics", "ok",
                            "database", "ok"
                    ),
                    "version", "1.0.0",
                    "database", "connected"
            );
            
            return ResponseEntity.ok(health);
            
        } catch (Exception e) {
            log.error("Health check failed", e);
            
            Map<String, Object> health = Map.of(
                    "status", "degraded",
                    "timestamp", LocalDateTime.now().toString(),
                    "services", Map.of(
                            "auth", "ok",
                            "ml_engine", "ok",
                            "orders", "ok",
                            "measurements", "ok",
                            "analytics", "ok",
                            "database", "error"
                    ),
                    "version", "1.0.0",
                    "database", "disconnected",
                    "error", e.getMessage()
            );
            
            return ResponseEntity.status(503).body(health);
        }
    }
}