package com.carrental.demo.controller;


import com.carrental.demo.dto.ApiResponse;
import com.carrental.demo.dto.BookingRequest;
import com.carrental.demo.model.Booking;
import com.carrental.demo.service.BookingService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "http://localhost:5173")
public class BookingController {

    private final BookingService bookingService;

    public BookingController(BookingService bookingService) {
        this.bookingService = bookingService;
    }

    @PostMapping
    public ApiResponse createBooking(@RequestBody BookingRequest request) {
        try {
            Booking saved = bookingService.createBooking(
                    request.getCarId(),
                    request.getUserId(),
                    request.getStartDate(),
                    request.getEndDate()
            );
            return new ApiResponse(true, "Booking created successfully!", saved);
        } catch (Exception e) {
            return new ApiResponse(false, e.getMessage(), null);
        }
    }



    @GetMapping("/user/{userId}")
    public ApiResponse getUserBookings(@PathVariable Long userId) {
        List<Booking> bookings = bookingService.getBookingsByUser(userId);
        return new ApiResponse(true, "Fetched bookings successfully!", bookings);
    }

    @GetMapping
    public ApiResponse getAllBookings() {
        List<Map<String, Object>> bookings = bookingService.getAllBookingsDetailed(); // 🔹 updated
        return new ApiResponse(true, "Fetched all bookings successfully!", bookings);
    }

    @PutMapping("/{id}/status")
    public ApiResponse updateBookingStatus(@PathVariable Long id, @RequestParam String status) {
        try {
            Booking updated = bookingService.updateBookingStatus(id, status);
            return new ApiResponse(true, "Booking status updated!", updated);
        } catch (Exception e) {
            return new ApiResponse(false, e.getMessage(), null);
        }
    }
}

