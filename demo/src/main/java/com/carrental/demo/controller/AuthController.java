package com.carrental.demo.controller;


import  com.carrental.demo.dto.RegisterRequest;
import com.carrental.demo.dto.LoginRequest;
import com.carrental.demo.dto.ApiResponse;
import com.carrental.demo.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173") // allow your React dev server
public class AuthController {

    private final AuthService authService;

    @Autowired
    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public ApiResponse register(@RequestBody RegisterRequest request) {
        System.out.println("📥 Incoming RegisterRequest:");
        System.out.println("Name: " + request.getName());
        System.out.println("Email: " + request.getEmail());
        System.out.println("Password: " + request.getPassword());
        System.out.println("Role: " + request.getRole());

        // Call service
        ApiResponse response = authService.register(request);

        // Log outgoing response
        System.out.println("📤 ApiResponse:");
        System.out.println("Success: " + response.isSuccess());
        System.out.println("Message: " + response.getMessage());
        System.out.println("Data (full user object): " + response.getData()); // ✅ Full user object

        return response;
    }

    @PostMapping("/login")
    public ApiResponse login(@RequestBody LoginRequest request) {
        System.out.println("📥 Incoming LoginRequest: " + request);


        ApiResponse response = authService.login(request);

        if (response.isSuccess()) {
            System.out.println("✅ [AuthController] Login success, token issued");
        } else {
            System.out.println("❌ [AuthController] Login failed");
        }

        return response;
    }

}
