package com.pharmaconnect.pharma.service;

import java.util.List;

import com.pharmaconnect.pharma.entity.Bookings;

public interface BookingService {

    public List<Bookings> getAllBookings();

    public Bookings addBookings(Bookings bookings);

    public List<Bookings> getBookingsByID(int id);
} 