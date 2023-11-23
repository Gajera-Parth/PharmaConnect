package com.pharmaconnect.pharma.entity;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;

import java.time.LocalDateTime;
import java.time.Month;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

public class ReservationTest {

    private Reservation reservation;

    @BeforeEach
    void setUp() {
        LocalDateTime LockAcquiredTime = LocalDateTime.of(2023, Month.JANUARY, 15, 10, 30, 0);
        LocalDateTime releaseTime = LocalDateTime.of(2023, Month.JANUARY, 15, 12, 30, 0);

        reservation = Reservation.builder()
                .reservationId(45)
                .storeId(5L)
                .drugId(28)
                .userEmail("Mike@outlook.com")
                .status("Hold")
                .lockAcquiredTime(LockAcquiredTime)
                .releaseTime(releaseTime)
                .quantityNeeded(10)
                .unitPrice(10.5f)
                .build();
    }

    @Test
    void testGettersAndSetters() {
        int reservationId = 45;
        long storeId = 5L;
        int drugId = 28;
        String userEmail = "Mike@outlook.com";
        String status = "Hold";
        LocalDateTime LockAcquiredTime = LocalDateTime.of(2023, Month.JANUARY, 15, 10, 30, 0);
        LocalDateTime releaseTime = LocalDateTime.of(2023, Month.JANUARY, 15, 12, 30, 0);
        int quantityNeeded = 10;
        float unitPrice = 10.5f;

        // Ensure getters and setters work as expected
        assertEquals(reservationId, reservation.getReservationId());
        assertEquals(storeId, reservation.getStoreId());
        assertEquals(drugId, reservation.getDrugId());
        assertEquals(userEmail, reservation.getUserEmail());
        assertEquals(status, reservation.getStatus());
        assertEquals(LockAcquiredTime, reservation.getLockAcquiredTime());
        assertEquals(releaseTime, reservation.getReleaseTime());
        assertEquals(quantityNeeded, reservation.getQuantityNeeded());
        assertEquals(unitPrice, reservation.getUnitPrice());

        // Test setters
        reservation.setReservationId(2);
        assertEquals(2, reservation.getReservationId());
    }

    @Test
    void testToString() {
        // Ensure toString() method works
        assertNotNull(reservation.toString());
    }

}
