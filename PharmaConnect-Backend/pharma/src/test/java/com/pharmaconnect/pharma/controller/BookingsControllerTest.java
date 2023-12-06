//package com.pharmaconnect.pharma.controller;
//
//import static org.junit.jupiter.api.Assertions.assertEquals;
//import static org.mockito.Mockito.*;
//
//import java.util.ArrayList;
//import java.util.List;
//
//import com.pharmaconnect.pharma.entity.Bookings;
//import com.pharmaconnect.pharma.service.BookingService;
//import org.junit.jupiter.api.BeforeEach;
//import org.junit.jupiter.api.Test;
//import org.springframework.http.HttpStatus;
//import org.springframework.http.ResponseEntity;
//
//public class BookingsControllerTest {
//
//    private BookingsController bookingsController;
//    private BookingService bookingService;
//
//    @BeforeEach
//    void setUp() {
//        bookingService = mock(BookingService.class);
//        bookingsController = new BookingsController();
//        bookingsController.bookingservice = bookingService;
//    }
//
//    @Test
//    void testAddBookings() {
//        // Arrange
//        Bookings mockBookings = new Bookings();
//        when(bookingService.addBookings(any())).thenReturn(mockBookings);
//
//        // Act
//        Bookings response = bookingsController.addBookings(mockBookings);
//
//        // Assert
//        assertEquals(HttpStatus.OK, response.getStatusCode());
//        assertEquals(mockBookings, response.getBody());
//        verify(bookingService, times(1)).addBookings(any());
//    }
//
//    @Test
//    void testAddBookingsException() {
//        // Arrange
//        when(bookingService.addBookings(any())).thenThrow(new RuntimeException("Test Exception"));
//
//        // Act
//        Bookings response = bookingsController.addBookings(new Bookings());
//
//        // Assert
//        assertEquals(HttpStatus.INTERNAL_SERVER_ERROR, response.getStatusCode());
//        verify(bookingService, times(1)).addBookings(any());
//    }
//
//    @Test
//    void testGetBookingsByID() {
//        // Arrange
//        int userId = 1;
//        List<Bookings> mockBookingsList = new ArrayList<>();
//        when(bookingService.getBookingsByID(userId)).thenReturn(mockBookingsList);
//
//        // Act
//        ResponseEntity<List<Bookings>> response = (ResponseEntity<List<Bookings>>) bookingsController.getBookingsByID(userId);
//
//        // Assert
//        assertEquals(HttpStatus.OK, response.getStatusCode());
//        assertEquals(mockBookingsList, response.getBody());
//        verify(bookingService, times(1)).getBookingsByID(userId);
//    }
//
//    @Test
//    void testGetBookingsByIDException() {
//        // Arrange
//        int userId = 1;
//        when(bookingService.getBookingsByID(userId)).thenThrow(new RuntimeException("Test Exception"));
//
//        // Act
//        ResponseEntity<List<Bookings>> response = (ResponseEntity<List<Bookings>>) bookingsController.getBookingsByID(userId);
//
//        // Assert
//        assertEquals(HttpStatus.INTERNAL_SERVER_ERROR, response.getStatusCode());
//        verify(bookingService, times(1)).getBookingsByID(userId);
//    }
//}
