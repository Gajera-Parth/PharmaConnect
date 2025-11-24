package com.pharmaconnect.pharma.entity;

import static org.junit.jupiter.api.Assertions.assertEquals;
import java.sql.Date;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

public class BookingsTest {

    private Bookings bookings;

    @BeforeEach
    void setUp() {
        bookings = Bookings.builder()
                .user_id(5)
                .booking_id(586)
                .booking_date(Date.valueOf("2023-03-15"))
                .drug_code("KDI728")
                .price(19.99f)
                .quantity(7)
                .store_id(2)
                .store_name("Wellness Pharmacy")
                .drug_name("Vitality Plus")
                .satus("Processing")
                .reservation_date(Date.valueOf("2023-03-16"))
                .build();
    }

    @Test
    void testGettersAndSetters() {
        int userId = 5;
        int bookingId = 586;
        Date bookingDate = Date.valueOf("2023-03-15");
        String drugCode = "KDI728";
        float price = 19.99f;
        int quantity = 7;
        int storeId = 2;
        String storeName = "Wellness Pharmacy";
        String drugName = "Vitality Plus";
        String status = "Processing";
        Date reservationDate = Date.valueOf("2023-03-16");


        // Ensure getters and setters work as expected
        assertEquals(userId, bookings.getUser_id());
        assertEquals(bookingId, bookings.getBooking_id());
        assertEquals(bookingDate, bookings.getBooking_date());
        assertEquals(drugCode, bookings.getDrug_code());
        assertEquals(price, bookings.getPrice());
        assertEquals(quantity, bookings.getQuantity());
        assertEquals(storeId, bookings.getStore_id());
        assertEquals(storeName, bookings.getStore_name());
        assertEquals(drugName, bookings.getDrug_name());
        assertEquals(status, bookings.getSatus());
        assertEquals(reservationDate, bookings.getReservation_date());

        // Test setters
        bookings.setUser_id(2);
        assertEquals(2, bookings.getUser_id());
    }

}
