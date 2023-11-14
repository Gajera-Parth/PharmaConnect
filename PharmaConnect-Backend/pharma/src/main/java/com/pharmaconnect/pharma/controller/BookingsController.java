package com.pharmaconnect.pharma.controller;

import java.util.List;

// import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.pharmaconnect.pharma.entity.Bookings;


@RestController
@RequestMapping(path = "/bookings")
@CrossOrigin(origins = "*")
public interface BookingsController {

    @PostMapping(path="/addBookings")
    public Bookings addBookings(@RequestBody(required = true) Bookings bookings);

    @GetMapping(path="/getAllBookings")
    public List<Bookings> getAllBookings();
    
    @GetMapping(path="/getBookingsByID/{id}")
    public List<Bookings> getBookingsByID(@PathVariable int id);

} 
