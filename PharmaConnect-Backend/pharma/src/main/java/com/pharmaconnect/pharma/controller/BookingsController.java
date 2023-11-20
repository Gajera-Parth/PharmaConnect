package com.pharmaconnect.pharma.controller;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.pharmaconnect.pharma.entity.Bookings;
import com.pharmaconnect.pharma.service.BookingService;

@RestController
@RequestMapping(path = "/bookings")
@CrossOrigin(origins = "*")
public class BookingsController {

    @Autowired
    BookingService bookingservice;

    @PostMapping(path = "/addBookings")
    public Bookings addBookings(@RequestBody(required = true) Bookings bookings) {
        try {
            return bookingservice.addBookings(bookings);

        } catch (Exception e) {
            e.printStackTrace();
        }
        return null;
    }

    @GetMapping(path = "/getBookingsByID/{id}")
    public List<Bookings> getBookingsByID(@PathVariable int id) {
        try {
            return bookingservice.getBookingsByID(id);

        } catch (Exception e) {
            e.printStackTrace();
        }

        return null;
    }

}
