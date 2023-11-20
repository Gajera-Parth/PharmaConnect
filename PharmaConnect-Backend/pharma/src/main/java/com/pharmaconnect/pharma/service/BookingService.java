package com.pharmaconnect.pharma.service;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.pharmaconnect.pharma.dao.BookingsDao;
import com.pharmaconnect.pharma.entity.Bookings;

@Service
public class BookingService {

    @Autowired
    BookingsDao bookingsdao;

    public Bookings addBookings(Bookings bookings){
        try {
            return bookingsdao.save(bookings);
        } catch (Exception e) {
            e.printStackTrace();
        }
        return null;
    }

    public List<Bookings> getBookingsByID(int id){
        try {
            return bookingsdao.findByUser(id);

        } catch (Exception e) {
            e.printStackTrace();
        }

        return null;
    }
} 