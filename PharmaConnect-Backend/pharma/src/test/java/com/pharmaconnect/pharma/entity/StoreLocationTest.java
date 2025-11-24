package com.pharmaconnect.pharma.entity;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.math.BigDecimal;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

public class StoreLocationTest {

    private StoreLocation storeLocation;

    @BeforeEach
    void setUp() {
        storeLocation = StoreLocation.builder()
                .location_id(87)
                .store_id(5)
                .store_name("Wellness Pharmacy")
                .store_number("W298")
                .address("489 Oak Avenue")
                .city("Toronto")
                .state("Ontario")
                .country("Canada")
                .postcode("M4B 1B3")
                .latitude(BigDecimal.valueOf(37.7749))
                .longitude(BigDecimal.valueOf(-122.4194))
                .build();
    }

    @Test
    void testGettersAndSetters() {
        int locationId = 87;
        int storeId = 5;
        String storeName = "Wellness Pharmacy";
        String storeNumber = "W298";
        String address = "489 Oak Avenue";
        String city = "Toronto";
        String state = "Ontario";
        String country = "Canada";
        String postcode = "M4B 1B3";
        BigDecimal latitude = BigDecimal.valueOf(37.7749);
        BigDecimal longitude = BigDecimal.valueOf(-122.4194);

        // Ensure getters and setters work as expected
        assertEquals(locationId, storeLocation.getLocation_id());
        assertEquals(storeId, storeLocation.getStore_id());
        assertEquals(storeName, storeLocation.getStore_name());
        assertEquals(storeNumber, storeLocation.getStore_number());
        assertEquals(address, storeLocation.getAddress());
        assertEquals(city, storeLocation.getCity());
        assertEquals(state, storeLocation.getState());
        assertEquals(country, storeLocation.getCountry());
        assertEquals(postcode, storeLocation.getPostcode());
        assertEquals(latitude, storeLocation.getLatitude());
        assertEquals(longitude, storeLocation.getLongitude());

        // Test setters
        storeLocation.setLocation_id(2);
        assertEquals(2, storeLocation.getLocation_id());

        storeLocation.setStore_id(102);
        assertEquals(102, storeLocation.getStore_id());
    }

}

