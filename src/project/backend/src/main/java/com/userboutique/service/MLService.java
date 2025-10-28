package com.userboutique.service;

import com.userboutique.model.Tailor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
@Slf4j
public class MLService {

    /**
     * Rank tailors based on measurements and preferences using ML algorithms
     */
    public List<Tailor> rankTailors(Map<String, Object> measurements, String clothType, List<Tailor> tailors) {
        log.info("Ranking {} tailors for cloth type: {}", tailors.size(), clothType);
        
        return tailors.stream()
                .map(tailor -> {
                    double score = calculateTailorMatchScore(tailor, measurements, clothType);
                    return new TailorWithScore(tailor, score);
                })
                .sorted((a, b) -> Double.compare(b.score, a.score))
                .map(tws -> tws.tailor)
                .collect(Collectors.toList());
    }

    /**
     * Calculate match score for a tailor based on measurements and requirements
     */
    public double calculateTailorMatchScore(Tailor tailor, Map<String, Object> measurements, String clothType) {
        double score = 0.0;
        
        // Base score from rating (40% weight)
        score += (tailor.getRating() / 5.0) * 40;
        
        // Experience score (20% weight)
        score += Math.min(tailor.getExperience() / 20.0, 1.0) * 20;
        
        // Specialty match (25% weight)
        if (clothType != null && tailor.getSpecialties().contains(clothType)) {
            score += 25;
        }
        
        // Availability (10% weight)
        double availabilityFactor = 1.0 - tailor.getWorkload();
        score += availabilityFactor * 10;
        
        // Add some randomness for variety (5% weight)
        score += Math.random() * 5;
        
        return Math.min(100, score);
    }

    /**
     * Calculate design complexity for pricing and delivery estimation
     */
    public double calculateDesignComplexity(String clothType) {
        return switch (clothType != null ? clothType.toLowerCase() : "simple") {
            case "suit", "wedding", "formal" -> 0.8;
            case "ethnic", "traditional" -> 0.7;
            case "casual", "shirt" -> 0.3;
            default -> 0.5;
        };
    }
    
    /**
     * Helper class to hold tailor with score for sorting
     */
    private static class TailorWithScore {
        final Tailor tailor;
        final double score;
        
        TailorWithScore(Tailor tailor, double score) {
            this.tailor = tailor;
            this.score = score;
        }
    }
}