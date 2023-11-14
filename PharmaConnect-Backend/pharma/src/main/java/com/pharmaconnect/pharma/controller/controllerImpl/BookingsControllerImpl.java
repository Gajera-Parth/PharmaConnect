package com.pharmaconnect.pharma.controller.controllerImpl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RestController;

import com.pharmaconnect.pharma.controller.BookingsController;
import com.pharmaconnect.pharma.entity.Bookings;
import com.pharmaconnect.pharma.service.BookingService;

@RestController
public class BookingsControllerImpl implements BookingsController{

    @Autowired
    BookingService bookingservice;

    @Override
    public List<Bookings> getAllBookings() {
        
        try {
            return bookingservice.getAllBookings();
            
        } catch (Exception e) {
            e.printStackTrace();
        }
        
        return null;
    }

    @Override
    public Bookings addBookings(Bookings bookings) {
               try {
            return bookingservice.addBookings(bookings);
            
        } catch (Exception e) {
            e.printStackTrace();
        }
        return null;
    }

    @Override
    public List<Bookings> getBookingsByID(int id) {
        try {
            return bookingservice.getBookingsByID(id);
            
        } catch (Exception e) {
            e.printStackTrace();
        }
        
        return null;
    }

    
}
