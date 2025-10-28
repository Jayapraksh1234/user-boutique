package com.userboutique.dto;

import com.userboutique.model.User;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AuthResponse {
    private String token;
    private User user;
    private String message;
    
    // Nested UserResponse class for services that need it
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class UserResponse {
        private String id;
        private String name;
        private String email;
        private String phone;
        private Boolean profileComplete;
    }
}