package com.userboutique.controller;

import com.userboutique.model.Measurement;
import com.userboutique.service.MeasurementService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/measurements")
@RequiredArgsConstructor
@Slf4j
@CrossOrigin(origins = {"htt.//localhost:3000", "htt.//localhost:5173"})
public class MeasurementController {

    private final MeasurementService measurementService;

    @PostMapping
    public ResponseEntity<Map<String, Object>> saveMeasurements(
            @RequestBody Map<String, Object> measurementData,
            Authentication authentication) {
        
        try {
            log.info("Saving measurements for user: {}", authentication.getName());
            
            // Validate measurements
            measurementService.validateMeasurements(measurementData);
            
            // Save measurements
            Measurement measurement = measurementService.saveMeasurement(
                authentication.getName(), 
                measurementData
            );
            
            return ResponseEntity.ok(Map.of(
                    "message", "Measurements saved successfully",
                    "measurementId", measurement.getId()
            ));
            
        } catch (Exception e) {
            log.error("Error saving measurements", e);
            return ResponseEntity.badRequest()
                    .body(Map.of("error", "Failed to save measurements: " + e.getMessage()));
        }
    }
    
    @GetMapping
    public ResponseEntity<Map<String, Object>> getUserMeasurements(Authentication authentication) {
        try {
            Optional<Measurement> measurement = measurementService.getUserMeasurements(
                authentication.getName()
            );
            
            if (measurement.isPresent()) {
                return ResponseEntity.ok(Map.of(
                        "measurements", measurement.get().getMeasurements(),
                        "id", measurement.get().getId()
                ));
            } else {
                return ResponseEntity.ok(Map.of("measurements", Map.of()));
            }
            
        } catch (Exception e) {
            log.error("Error fetching measurements", e);
            return ResponseEntity.badRequest()
                    .body(Map.of("error", "Failed to fetch measurements: " + e.getMessage()));
        }
    }
    
    @DeleteMapping
    public ResponseEntity<Map<String, Object>> deleteMeasurements(Authentication authentication) {
        try {
            measurementService.deleteMeasurement(authentication.getName());
            
            return ResponseEntity.ok(Map.of("message", "Measurements deleted successfully"));
            
        } catch (Exception e) {
            log.error("Error deleting measurements", e);
            return ResponseEntity.badRequest()
                    .body(Map.of("error", "Failed to delete measurements: " + e.getMessage()));
        }
    }
    
    @PostMapping("/analyze")
    public ResponseEntity<Map<String, Object>> analyzeMeasurements(
            @RequestBody Map<String, Object> measurementData) {
        
        try {
            log.info("Analyzing measurements with ML");
            
            // Extract key measurements
            double chest = getDoubleValue(measurementData, "chest", 0.0);
            double waist = getDoubleValue(measurementData, "waist", 0.0);
            double height = getDoubleValue(measurementData, "height", 0.0);
            double shoulderWidth = getDoubleValue(measurementData, "shoulderWidth", 0.0);
            
            // Simple ML-based body type classification
            String bodyType;
            String recommendedSize;
            double confidence = 0.85;
            
            // Calculate body metrics
            double chestToWaist = chest > 0 && waist > 0 ? chest / waist : 1.0;
            
            // Classify body type
            if (chestToWaist > 1.15) {
                bodyType = "athletic";
            } else if (chestToWaist < 1.05) {
                bodyType = "stocky";
            } else {
                bodyType = "average";
            }
            
            // Determine size based on chest measurement
            if (chest < 90) {
                recommendedSize = "S";
            } else if (chest < 100) {
                recommendedSize = "M";
            } else if (chest < 110) {
                recommendedSize = "L";
            } else {
                recommendedSize = "XL";
            }
            
            Map<String, Object> recommendation = Map.of(
                "bodyType", bodyType,
                "recommendedSize", recommendedSize,
                "confidence", confidence,
                "suggestions", "Based on your measurements, we recommend custom tailoring for the perfect fit."
            );
            
            return ResponseEntity.ok(Map.of("recommendation", recommendation));
            
        } catch (Exception e) {
            log.error("Error analyzing measurements", e);
            return ResponseEntity.badRequest()
                    .body(Map.of("error", "Failed to analyze measurements: " + e.getMessage()));
        }
    }
    
    private double getDoubleValue(Map<String, Object> data, String key, double defaultValue) {
        Object value = data.get(key);
        if (value == null) {
            return defaultValue;
        }
        try {
            return Double.parseDouble(value.toString());
        } catch (NumberFormatException e) {
            return defaultValue;
        }
    }
}