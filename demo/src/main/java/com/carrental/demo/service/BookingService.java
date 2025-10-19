package com.carrental.demo.service;


import com.carrental.demo.model.Booking;
import com.carrental.demo.model.Car;
import com.carrental.demo.repo.BookingRepository;
import com.carrental.demo.repo.CarRepository;
import org.springframework.stereotype.Service;

import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Optional;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final CarRepository carRepository;

    public BookingService(BookingRepository bookingRepository, CarRepository carRepository) {
        this.bookingRepository = bookingRepository;
        this.carRepository = carRepository;
    }

    public Booking createBooking(Long carId, Long userId, String startDateStr, String endDateStr) throws Exception {
        Optional<Car> carOpt = carRepository.findById(carId);
        if(carOpt.isEmpty()) throw new Exception("Car not found");

        Car car = carOpt.get();
        if(!car.getAvailable()) throw new Exception("Car is not available");

        LocalDate startDate = LocalDate.parse(startDateStr);
        LocalDate endDate = LocalDate.parse(endDateStr);

        long days = ChronoUnit.DAYS.between(startDate, endDate) + 1; // inclusive
        double totalAmount = days * car.getRentPerDay();

        Booking booking = new Booking(carId, userId, startDate, endDate, totalAmount);
        return bookingRepository.save(booking);
    }

    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    public List<Booking> getBookingsByUser(Long userId) {
        return bookingRepository.findByUserId(userId);
    }

    public Booking updateBookingStatus(Long bookingId, String status) throws Exception {
        Optional<Booking> bookingOpt = bookingRepository.findById(bookingId);
        if(bookingOpt.isEmpty()) throw new Exception("Booking not found");

        Booking booking = bookingOpt.get();
        booking.setStatus(status);
        return bookingRepository.save(booking);
    }
}

