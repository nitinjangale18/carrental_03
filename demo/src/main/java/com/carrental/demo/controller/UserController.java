package com.carrental.demo.controller;

import org.springframework.web.bind.annotation.*;

import com.carrental.demo.model.User;
import com.carrental.demo.service.UserService;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/customers")
    public List<User> getAllCustomers() {
        // 🔹 Log the incoming request
        System.out.println("📥 GET request received: /api/users/customers");

        List<User> customers = userService.getAllCustomers();

        // 🔹 Log what will be sent as response
        System.out.println("📤 Response data (customers): " + customers);

        return customers;
    }
}
