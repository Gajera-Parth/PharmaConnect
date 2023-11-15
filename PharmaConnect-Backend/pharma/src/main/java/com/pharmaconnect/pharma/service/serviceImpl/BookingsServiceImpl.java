package com.pharmaconnect.pharma.service.serviceImpl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.pharmaconnect.pharma.dao.BookingsDao;
import com.pharmaconnect.pharma.entity.Bookings;
import com.pharmaconnect.pharma.service.BookingService;

@Service
public class BookingsServiceImpl implements BookingService{

    @Autowired
    BookingsDao bookingsdao;

    @Override
    public List<Bookings> getAllBookings() {

        try {
            return bookingsdao.findAll();
        } catch (Exception e) {
            e.printStackTrace();
        }
        return null;

    }

    @Override
    public Bookings addBookings(Bookings bookings) {
        
        try {
            // return bookingsdao.save(bookings);

            return bookingsdao.save(bookings);

        } catch (Exception e) {
            e.printStackTrace();
        }
        return null;

    }

    @Override
    public List<Bookings> getBookingsByID(int id) {
    
        try {
            return bookingsdao.findByUser(id);
            // (id).orElse(null);

        } catch (Exception e) {
            e.printStackTrace();
        }

        return null;
    }
    
}
