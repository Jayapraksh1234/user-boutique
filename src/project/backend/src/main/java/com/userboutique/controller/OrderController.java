package com.userboutique.controller;

import com.userboutique.model.Order;
import com.userboutique.model.Tailor;
import com.userboutique.model.User;
import com.userboutique.repository.OrderRepository;
import com.userboutique.repository.TailorRepository;
import com.userboutique.service.AuthService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/orders")
@RequiredArgsConstructor
@Slf4j
@CrossOrigin(origins = {"htt.//localhost:3000", "htt.//localhost:5173"})
public class OrderController {

    private final OrderRepository orderRepository;
    private final TailorRepository tailorRepository;
    private final AuthService authService;

    @PostMapping
    public ResponseEntity<Map<String, Object>> createOrder(
            @RequestBody Map<String, Object> orderData,
            Authentication authentication) {
        
        try {
            log.info("Creating order for user: {}", authentication.getName());
            
            // Get current user
            User user = authService.getCurrentUser(authentication.getName());
            
            // Extract order data
            @SuppressWarnings("unchecked")
            Map<String, Object> measurements = (Map<String, Object>) orderData.get("measurements");
            @SuppressWarnings("unchecked")
            Map<String, Object> design = (Map<String, Object>) orderData.get("design");
            String clothType = (String) orderData.get("clothType");
            String color = (String) orderData.get("color");
            String tailorId = (String) orderData.get("tailorId");
            
            // Get tailor details
            Optional<Tailor> tailorOpt = tailorRepository.findById(tailorId);
            if (tailorOpt.isEmpty()) {
                return ResponseEntity.badRequest()
                        .body(Map.of("error", "Tailor not found"));
            }
            
            Tailor tailor = tailorOpt.get();
            
            // Calculate pricing (simplified)
            Order.Pricing pricing = Order.Pricing.builder()
                    .base(tailor.getBasePrice())
                    .final_(tailor.getBasePrice() + 200) // Add material cost
                    .breakdown(Map.of(
                            "base", tailor.getBasePrice(),
                            "materials", 200.0,
                            "complexity", 0.0
                    ))
                    .build();
            
            // Create quality prediction
            Order.QualityPrediction qualityPrediction = Order.QualityPrediction.builder()
                    .score(tailor.getRating() * 20) // Convert 5-star to 100-point scale
                    .expectedQuality(tailor.getRating() >= 4.5 ? "Excellent" : "Good")
                    .riskFactors(List.of())
                    .build();
            
            // Create order
            Order order = Order.builder()
                    .userId(user.getId())
                    .measurements(measurements)
                    .design(design)
                    .clothType(clothType)
                    .color(color)
                    .tailorId(tailorId)
                    .tailorName(tailor.getName())
                    .status(Order.OrderStatus.PENDING)
                    .pricing(pricing)
                    .estimatedDelivery(tailor.getAvgDelivery())
                    .complexity(0.5) // Default complexity
                    .qualityPrediction(qualityPrediction)
                    .build();
            
            Order savedOrder = orderRepository.save(order);
            
            log.info("Order created successfully with ID: {}", savedOrder.getId());
            
            return ResponseEntity.ok(Map.of(
                    "message", "Order created successfully",
                    "order", convertOrderToResponse(savedOrder, tailor)
            ));
            
        } catch (Exception e) {
            log.error("Error creating order", e);
            return ResponseEntity.badRequest()
                    .body(Map.of("error", "Failed to create order: " + e.getMessage()));
        }
    }
    
    @GetMapping
    public ResponseEntity<List<Map<String, Object>>> getUserOrders(Authentication authentication) {
        try {
            User user = authService.getCurrentUser(authentication.getName());
            List<Order> orders = orderRepository.findByUserIdOrderByCreatedAtDesc(user.getId());
            
            List<Map<String, Object>> orderResponses = orders.stream()
                    .map(order -> {
                        Tailor tailor = tailorRepository.findById(order.getTailorId()).orElse(null);
                        return convertOrderToResponse(order, tailor);
                    })
                    .toList();
            
            return ResponseEntity.ok(orderResponses);
            
        } catch (Exception e) {
            log.error("Error fetching user orders", e);
            return ResponseEntity.badRequest().build();
        }
    }
    
    @GetMapping("/{orderId}")
    public ResponseEntity<Map<String, Object>> getOrder(
            @PathVariable String orderId,
            Authentication authentication) {
        
        try {
            User user = authService.getCurrentUser(authentication.getName());
            Optional<Order> orderOpt = orderRepository.findById(orderId);
            
            if (orderOpt.isEmpty()) {
                return ResponseEntity.notFound().build();
            }
            
            Order order = orderOpt.get();
            
            // Check if order belongs to user
            if (!order.getUserId().equals(user.getId())) {
                return ResponseEntity.status(403).build();
            }
            
            Tailor tailor = tailorRepository.findById(order.getTailorId()).orElse(null);
            
            return ResponseEntity.ok(convertOrderToResponse(order, tailor));
            
        } catch (Exception e) {
            log.error("Error fetching order", e);
            return ResponseEntity.badRequest().build();
        }
    }
    
    private Map<String, Object> convertOrderToResponse(Order order, Tailor tailor) {
        return Map.of(
                "id", order.getId(),
                "status", order.getStatus().toString().toLowerCase(),
                "tailorName", order.getTailorName(),
                "clothType", order.getClothType(),
                "color", order.getColor(),
                "createdAt", order.getCreatedAt().toString(),
                "pricing", Map.of("final", order.getPricing().getFinal_()),
                "estimatedDelivery", order.getEstimatedDelivery(),
                "tailor", tailor != null ? Map.of(
                        "name", tailor.getName(),
                        "rating", tailor.getRating(),
                        "location", tailor.getLocation()
                ) : Map.of("name", order.getTailorName())
        );
    }
}