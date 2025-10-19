package com.carrental.demo.dto;

public class LoginResponse {
    private String token;
    private String role;
    private String name;
    private String email;

    public LoginResponse(String token, String role, String name, String email) {
        this.token = token;
        this.role = role;
        this.name = name;
        this.email = email;
    }

    // Getters & Setters
    public String getToken() { return token; }
    public String getRole() { return role; }
    public String getName() { return name; }
    public String getEmail() { return email; }
}