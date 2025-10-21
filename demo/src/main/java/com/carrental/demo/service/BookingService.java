
//this is version 6 code
package com.carrental.demo.service;

import com.carrental.demo.model.Booking;
import com.carrental.demo.model.Car;
import com.carrental.demo.model.User;
import com.carrental.demo.repo.BookingRepository;
import com.carrental.demo.repo.CarRepository;
import com.carrental.demo.repo.UserRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.*;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final CarRepository carRepository;
    private final UserRepository userRepository;

    public BookingService(BookingRepository bookingRepository, CarRepository carRepository, UserRepository userRepository) {
        this.bookingRepository = bookingRepository;
        this.carRepository = carRepository;
        this.userRepository = userRepository;
    }

    // ✅ Create booking
    public Booking createBooking(Long carId, Long userId, String startDateStr, String endDateStr) throws Exception {
        Car car = carRepository.findById(carId)
                .orElseThrow(() -> new Exception("Car not found"));

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new Exception("User not found"));

        if (!car.getAvailable()) throw new Exception("Car is not available");

        LocalDate startDate = LocalDate.parse(startDateStr);
        LocalDate endDate = LocalDate.parse(endDateStr);

        long days = ChronoUnit.DAYS.between(startDate, endDate) + 1; // inclusive
        double totalAmount = days * car.getRentPerDay();

        Booking booking = new Booking(car, user, startDate, endDate, totalAmount);
        return bookingRepository.save(booking);
    }

    // ✅ Get all bookings with detailed info (for frontend)
 // ✅ Get all bookings with simplified info
    public List<Map<String, Object>> getAllBookingsDetailed() {
        List<Booking> bookings = bookingRepository.findAll();
        List<Map<String, Object>> result = new ArrayList<>();

        for (Booking b : bookings) {
            Map<String, Object> data = new HashMap<>();
            data.put("id", b.getId());
            data.put("startDate", b.getStartDate());
            data.put("endDate", b.getEndDate());
            data.put("totalAmount", b.getTotalAmount());
            data.put("status", b.getStatus());

            // Include only required car info
            Car car = b.getCar();
            if (car != null) {
                Map<String, Object> carData = new HashMap<>();
                carData.put("id", car.getId());
                carData.put("brand", car.getBrand());
                carData.put("model", car.getModel());
                carData.put("rentPerDay", car.getRentPerDay());
                data.put("car", carData);
            }

            // Include username only
            User user = b.getUser();
            if (user != null) data.put("username", user.getName());

            result.add(data);
        }

        return result;
    }



    // ✅ Get bookings by user
    public List<Booking> getBookingsByUser(Long userId) {
        return bookingRepository.findByUserId(userId);
    }

    // ✅ Update booking status
    public Booking updateBookingStatus(Long bookingId, String status) throws Exception {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new Exception("Booking not found"));

        booking.setStatus(status);
        Booking updatedBooking = bookingRepository.save(booking);

        // Mark car unavailable if booking approved
        if ("APPROVED".equalsIgnoreCase(status)) {
            Car car = booking.getCar();
            if (car != null) {
                car.setAvailable(false);
                carRepository.save(car);
            }
        }

        return updatedBooking;
    }

    // ✅ Delete booking (optional utility)
    public void deleteBooking(Long bookingId) throws Exception {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new Exception("Booking not found"));
        bookingRepository.delete(booking);
    }
}
