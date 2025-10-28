package com.userboutique.controller;

import com.userboutique.model.Tailor;
import com.userboutique.service.TailorService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/tailors")
@RequiredArgsConstructor
@Slf4j
@CrossOrigin(origins = {"htt.//localhost:3000", "htt.//localhost:5173"})
public class TailorController {

    private final TailorService tailorService;

    @PostMapping("/match")
    public ResponseEntity<Map<String, Object>> matchTailors(
            @RequestBody Map<String, Object> requestData) {
        
        try {
            log.info("Matching tailors using ML algorithms");
            
            // Extract data from request
            @SuppressWarnings("unchecked")
            Map<String, Object> measurements = (Map<String, Object>) requestData.get("measurements");
            String clothType = (String) requestData.get("clothType");
            
            // Get matched tailors
            List<Tailor> matchedTailors = tailorService.getMatchedTailors(measurements, clothType);
            
            // Convert results to response format
            List<Map<String, Object>> tailorResults = matchedTailors.stream()
                    .map(this::convertToTailorResponse)
                    .collect(Collectors.toList());
            
            log.info("Found {} matching tailors", tailorResults.size());
            
            return ResponseEntity.ok(Map.of(
                    "tailors", tailorResults,
                    "totalFound", tailorResults.size()
            ));
            
        } catch (Exception e) {
            log.error("Error matching tailors", e);
            return ResponseEntity.badRequest()
                    .body(Map.of("error", "Failed to match tailors: " + e.getMessage()));
        }
    }
    
    @GetMapping
    public ResponseEntity<List<Map<String, Object>>> getAllTailors() {
        try {
            List<Tailor> tailors = tailorService.getAllTailors();
            List<Map<String, Object>> tailorResponses = tailors.stream()
                    .map(this::convertToTailorResponse)
                    .collect(Collectors.toList());
            return ResponseEntity.ok(tailorResponses);
        } catch (Exception e) {
            log.error("Error fetching tailors", e);
            return ResponseEntity.badRequest().build();
        }
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Map<String, Object>> getTailorById(@PathVariable String id) {
        try {
            return tailorService.getTailorById(id)
                    .map(this::convertToTailorResponse)
                    .map(ResponseEntity::ok)
                    .orElse(ResponseEntity.notFound().build());
        } catch (Exception e) {
            log.error("Error fetching tailor by ID", e);
            return ResponseEntity.badRequest().build();
        }
    }
    
    private Map<String, Object> convertToTailorResponse(Tailor tailor) {
        Map<String, Object> response = new HashMap<>();
        response.put("id", tailor.getId());
        response.put("name", tailor.getName());
        response.put("email", tailor.getEmail());
        response.put("id", tailor.getId())
        response.put("name", tailor.getName());
        response.put("rating", tailor.getRating());
        response.put("reviews", tailor.getReviews());
        response.put("location", tailor.getLocation());
        response.put("experience", tailor.getExperience());
        response.put("specialties", tailor.getSpecialties());
        response.put("price", "₹" + tailor.getBasePrice().intValue() + "-" + (tailor.getBasePrice().intValue() + 500));
        response.put("deliveryTime", tailor.getAvgDelivery() + "-" + (tailor.getAvgDelivery() + 3) + " days");
        response.put("languages", tailor.getLanguages() != null ? tailor.getLanguages() : List.of("Hindi", "English"));
        response.put("avatar", tailor.getAvatar());
        response.put("description", tailor.getDescription());
        response.put("achievements", tailor.getAchievements() != null ? tailor.getAchievements() : List.of());
        response.put("basePrice", tailor.getBasePrice());
        response.put("avgDelivery", tailor.getAvgDelivery());
        response.put("workload", tailor.getWorkload());
        return response;
    }
}