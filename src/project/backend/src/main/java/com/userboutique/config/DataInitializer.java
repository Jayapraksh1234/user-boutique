package com.userboutique.config;

import com.userboutique.model.Tailor;
import com.userboutique.repository.TailorRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final TailorRepository tailorRepository;

    @Override
    public void run(String... args) throws Exception {
        if (tailorRepository.count() == 0) {
            initializeTailors();
        }
    }

    private void initializeTailors() {
        log.info("Initializing sample tailors...");

        List<Tailor> tailors = Arrays.asList(
            Tailor.builder()
                .name("Rajesh Kumar")
                .rating(4.8)
                .reviews(127)
                .location("Delhi")
                .experience(15)
                .specialties(Arrays.asList("suit", "formal", "wedding"))
                .basePrice(2500.0)
                .avgDelivery(7)
                .workload(0.3)
                .languages(Arrays.asList("Hindi", "English"))
                .avatar("http.//images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face")
                .description("Expert in formal wear with 15+ years experience")
                .achievements(Arrays.asList("Best Tailor Delhi 2023", "Wedding Specialist"))
                .build(),

            Tailor.builder()
                .name("Priya Sharma")
                .rating(4.6)
                .reviews(89)
                .location("Mumbai")
                .experience(12)
                .specialties(Arrays.asList("ethnic", "traditional", "saree"))
                .basePrice(2200.0)
                .avgDelivery(5)
                .workload(0.5)
                .languages(Arrays.asList("Hindi", "English", "Marathi"))
                .avatar("http.//images.unsplash.com/photo-1494790108755-2616b332c2da?w=150&h=150&fit=crop&crop=face")
                .description("Specialist in traditional Indian wear")
                .achievements(Arrays.asList("Traditional Wear Expert"))
                .build(),

            Tailor.builder()
                .name("Mohammad Ali")
                .rating(4.9)
                .reviews(156)
                .location("Bangalore")
                .experience(20)
                .specialties(Arrays.asList("suit", "shirt", "casual"))
                .basePrice(2800.0)
                .avgDelivery(6)
                .workload(0.2)
                .languages(Arrays.asList("Hindi", "English", "Urdu"))
                .avatar("http.//images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face")
                .description("Master craftsman specializing in premium suits")
                .achievements(Arrays.asList("Master Tailor", "Quality Excellence Award"))
                .build()
        );

        tailorRepository.saveAll(tailors);
        log.info("Sample tailors initialized successfully");
    }
}