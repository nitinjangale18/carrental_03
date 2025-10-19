package com.carrental.demo.service;

import com.carrental.demo.model.Car;
import com.carrental.demo.repo.CarRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.util.List;
import java.util.UUID;

@Service
public class CarService {

    private final CarRepository carRepository;

    // 🔹 CHANGE 1: Use new folder name and absolute path
    private final String uploadDir = System.getProperty("user.dir") + File.separator + "uploadss" + File.separator;

    public CarService(CarRepository carRepository) {
        this.carRepository = carRepository;
    }

    public Car addCar(String brand, String model, String color, Double rentPerDay, Boolean available, MultipartFile image) throws IOException {
        String fileName = null;

        if (image != null && !image.isEmpty()) {

            // 🔹 Generate unique filename
            fileName = UUID.randomUUID() + "_" + image.getOriginalFilename();

            // 🔹 Ensure folder exists
            File dir = new File(uploadDir);
            if (!dir.exists()) {
                dir.mkdirs(); // create folder if missing
            }

            // 🔹 Save file to disk inside "uploadss" folder
            File file = new File(uploadDir + fileName);
            image.transferTo(file);
        }

        // 🔹 CHANGE 2: Update URL path to match new folder name
        Car car = new Car(brand, model, color, rentPerDay, available, "/uploadss/" + fileName);

        return carRepository.save(car);
    }

    public List<Car> getAllCars() {
        return carRepository.findAll();
    }
}
