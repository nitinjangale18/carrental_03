package com.carrental.demo.service;

import com.carrental.demo.dto.RegisterRequest;
import com.carrental.demo.dto.LoginRequest;
import com.carrental.demo.model.User;
import com.carrental.demo.repo.UserRepository;
import com.carrental.demo.dto.ApiResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder;

    @Autowired
    public AuthService(UserRepository userRepository) {
        this.userRepository = userRepository;
        this.passwordEncoder = new BCryptPasswordEncoder();
    }

    public ApiResponse register(RegisterRequest req) {
        System.out.println("📥 Incoming RegisterRequest: " + req);

        if (userRepository.existsByEmail(req.getEmail())) {
            System.out.println("❌ Email already in use: " + req.getEmail());
            return new ApiResponse(false, "Email already in use", null);
        }

        String hashed = passwordEncoder.encode(req.getPassword());
        User user = new User(req.getName(), req.getEmail(), hashed);

        // Set role (default = CUSTOMER)
        String roleToSet = (req.getRole() != null && !req.getRole().isEmpty())
                ? req.getRole().toUpperCase()
                : "CUSTOMER";
        user.setRole(roleToSet);

        userRepository.save(user);

        System.out.println("✅ User registered successfully:");
        System.out.println(user); // print full user object

        return new ApiResponse(true, "User registered successfully", user);
    }

    public ApiResponse login(LoginRequest req) {
        System.out.println("📥 Incoming LoginRequest: " + req);

        return userRepository.findByEmail(req.getEmail())
            .map(user -> {
                if (passwordEncoder.matches(req.getPassword(), user.getPassword())) {
                    System.out.println("✅ Login success. Full user data:");
                    System.out.println(user); // print complete user object
                    return new ApiResponse(true, "Login successful", user);
                } else {
                    System.out.println("❌ Invalid credentials for: " + req.getEmail());
                    return new ApiResponse(false, "Invalid credentials", null);
                }
            })
            .orElseGet(() -> {
                System.out.println("❌ User not found: " + req.getEmail());
                return new ApiResponse(false, "User not found", null);
            });
    }
    
    
    
    
    
    
}
