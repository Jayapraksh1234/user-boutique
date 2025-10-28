package com.userboutique.service;

import com.userboutique.model.Tailor;
import com.userboutique.repository.TailorRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Slf4j
public class TailorService {
    
    private final TailorRepository tailorRepository;
    private final MLService mlService;
    
    public List<Tailor> getAllTailors() {
        return tailorRepository.findAll();
    }
    
    public Optional<Tailor> getTailorById(String id) {
        return tailorRepository.findById(id);
    }
    
    public List<Tailor> getTailorsBySpecialty(String specialty) {
        return tailorRepository.findBySpecialtiesContaining(specialty);
    }
    
    public List<Tailor> getTailorsByLocation(String location) {
        return tailorRepository.findByLocation(location);
    }
    
    public List<Tailor> getMatchedTailors(Map<String, Object> measurements, String clothType) {
        log.info("Finding matched tailors for cloth type: {}", clothType);
        
        // Get tailors that specialize in the requested cloth type
        List<Tailor> specializedTailors = getTailorsBySpecialty(clothType);
        
        if (specializedTailors.isEmpty()) {
            log.info("No specialized tailors found, returning all tailors");
            specializedTailors = getAllTailors();
        }
        
        // Use ML service to rank tailors based on measurements and preferences
        List<Tailor> rankedTailors = mlService.rankTailors(measurements, clothType, specializedTailors);
        
        log.info("Found {} matched tailors", rankedTailors.size());
        return rankedTailors;
    }
    
    public Tailor saveTailor(Tailor tailor) {
        log.info("Saving tailor: {}", tailor.getName());
        return tailorRepository.save(tailor);
    }
    
    public void deleteTailor(String id) {
        log.info("Deleting tailor with ID: {}", id);
        tailorRepository.deleteById(id);
    }
    
    public List<Tailor> getTopRatedTailors(int limit) {
        return tailorRepository.findTop10ByOrderByRatingDesc()
                .stream()
                .limit(limit)
                .toList();
    }
    
    public List<Tailor> getFastestTailors(int limit) {
        return tailorRepository.findTop10ByOrderByAvgDeliveryAsc()
                .stream()
                .limit(limit)
                .toList();
    }
    
    public double calculateMatchScore(Tailor tailor, Map<String, Object> measurements, String clothType) {
        return mlService.calculateTailorMatchScore(tailor, measurements, clothType);
    }
}