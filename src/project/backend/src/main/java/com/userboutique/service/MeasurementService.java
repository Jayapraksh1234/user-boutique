package com.userboutique.service;

import com.userboutique.model.Measurement;
import com.userboutique.repository.MeasurementRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.Map;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Slf4j
public class MeasurementService {
    
    private final MeasurementRepository measurementRepository;
    
    public Measurement saveMeasurement(String userEmail, Map<String, Object> measurementData) {
        log.info("Saving measurements for user: {}", userEmail);
        
        // Find existing measurement or create new one
        Optional<Measurement> existingMeasurement = measurementRepository.findByUserId(userEmail);
        
        Measurement measurement;
        if (existingMeasurement.isPresent()) {
            measurement = existingMeasurement.get();
            measurement.setMeasurements(measurementData);
        } else {
            measurement = Measurement.builder()
                    .userId(userEmail)
                    .measurements(measurementData)
                    .build();
        }
        
        return measurementRepository.save(measurement);
    }
    
    public Optional<Measurement> getUserMeasurements(String userEmail) {
        return measurementRepository.findByUserId(userEmail);
    }
    
    public void deleteMeasurement(String userEmail) {
        measurementRepository.deleteByUserId(userEmail);
    }
    
    public void validateMeasurements(Map<String, Object> measurementData) {
        // Basic validation logic
        if (measurementData.isEmpty()) {
            throw new IllegalArgumentException("Measurements cannot be empty");
        }
        
        // Validate required fields
        if (!measurementData.containsKey("chest") || 
            !measurementData.containsKey("waist") || 
            !measurementData.containsKey("height")) {
            throw new IllegalArgumentException("Required measurements are missing");
        }
        
        // Validate numeric values
        try {
            Double chest = Double.valueOf(measurementData.get("chest").toString());
            Double waist = Double.valueOf(measurementData.get("waist").toString());
            Double height = Double.valueOf(measurementData.get("height").toString());
            
            if (chest < 50 || waist < 40 || height < 120) {
                throw new IllegalArgumentException("Measurement values are outside valid range");
            }
        } catch (NumberFormatException e) {
            throw new IllegalArgumentException("Invalid measurement values");
        }
    }
}