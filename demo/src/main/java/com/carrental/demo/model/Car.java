package com.carrental.demo.model;

import jakarta.persistence.*;

@Entity
@Table(name = "cars")
public class Car {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String brand;
    private String model;
    private String color;
    private Double rentPerDay;
    private Boolean available = true;

    private String imageUrl; // ✅ new field to store image path or URL

    public Car() {}

    public Car(String brand, String model, String color, Double rentPerDay, Boolean available, String imageUrl) {
        this.brand = brand;
        this.model = model;
        this.color = color;
        this.rentPerDay = rentPerDay;
        this.available = available;
        this.imageUrl = imageUrl;
    }

    // Getters & Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getBrand() { return brand; }
    public void setBrand(String brand) { this.brand = brand; }

    public String getModel() { return model; }
    public void setModel(String model) { this.model = model; }

    public String getColor() { return color; }
    public void setColor(String color) { this.color = color; }

    public Double getRentPerDay() { return rentPerDay; }
    public void setRentPerDay(Double rentPerDay) { this.rentPerDay = rentPerDay; }

    public Boolean getAvailable() { return available; }
    public void setAvailable(Boolean available) { this.available = available; }

    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
}