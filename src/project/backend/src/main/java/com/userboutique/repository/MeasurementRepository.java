package com.userboutique.repository;

import com.userboutique.model.Measurement;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface MeasurementRepository extends MongoRepository<Measurement, String> {
    Optional<Measurement> findByUserId(String userId);
    void deleteByUserId(String userId);
}