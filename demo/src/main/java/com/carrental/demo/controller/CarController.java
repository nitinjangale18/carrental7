package com.carrental.demo.controller;


import com.carrental.demo.dto.ApiResponse;
import com.carrental.demo.dto.AvailabilityRequest;
import com.carrental.demo.model.Car;
import com.carrental.demo.service.CarService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/cars")
@CrossOrigin(origins = "http://localhost:5173")
public class CarController {

    private final CarService carService;

    @Value("${server.port}")
    private String serverPort;

    public CarController(CarService carService) {
        this.carService = carService;
    }

    @PostMapping(consumes = {"multipart/form-data"})
    public ApiResponse addCar(
            @RequestParam("brand") String brand,
            @RequestParam("model") String model,
            @RequestParam("color") String color,
            @RequestParam("rentPerDay") Double rentPerDay,
            @RequestParam(value = "available", defaultValue = "true") Boolean available,
            @RequestParam(value = "image", required = false) MultipartFile image
    ) throws IOException {
        Car savedCar = carService.addCar(brand, model, color, rentPerDay, available, image);
        System.out.println("✅ Car Saved: " + savedCar);

        return new ApiResponse(true, "Car added successfully with image!", savedCar);
    }

    @GetMapping
    public ApiResponse getAllCars() {
        List<Car> cars = carService.getAllCars();
        return new ApiResponse(true, "Fetched all cars successfully!", cars);
    }
    
    
    
    @PutMapping("/{id}")
    public ResponseEntity<Car> updateCar(@PathVariable Long id, @RequestBody Car car) {
        Car updatedCar = carService.updateCar(id, car);
        return ResponseEntity.ok(updatedCar);
    }

    // ✅ Delete a car
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCar(@PathVariable Long id) {
        carService.deleteCar(id);
        return ResponseEntity.ok().build();
    }

    // ✅ Update availability only
    @PutMapping("/{id}/availability")
    public ResponseEntity<Car> updateAvailability(@PathVariable Long id, @RequestBody AvailabilityRequest request) {
        Car updatedCar = carService.updateAvailability(id, request.isAvailable());
        return ResponseEntity.ok(updatedCar);
    }
}

