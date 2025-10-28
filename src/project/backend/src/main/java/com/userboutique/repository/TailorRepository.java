package com.userboutique.repository;

import com.userboutique.model.Tailor;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;

public interface TailorRepository extends MongoRepository<Tailor, String> {
    List<Tailor> findBySpecialtiesContaining(String specialty);
    List<Tailor> findByLocation(String location);
    List<Tailor> findTop10ByOrderByRatingDesc();
    List<Tailor> findTop10ByOrderByAvgDeliveryAsc();
}
