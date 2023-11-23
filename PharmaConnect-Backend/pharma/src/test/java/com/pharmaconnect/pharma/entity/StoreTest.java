package com.pharmaconnect.pharma.entity;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.time.LocalDateTime;
import java.time.Month;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.security.core.authority.SimpleGrantedAuthority;

public class StoreTest {

    private Store store;

    @BeforeEach
    void setUp() {
        LocalDateTime createdAt = LocalDateTime.of(2023, Month.MARCH, 15, 10, 30, 0);
        LocalDateTime updatedAt = LocalDateTime.of(2023, Month.MARCH, 16, 12, 30, 0);
        store = Store.builder()
                .storeId(1L)
                .store_name("Staywell Pharmacy")
                .email("staywell@yahoo.com")
                .password("fluffy123")
                .manager_name("Linda")
                .phone("4054954909")
                .address("279 lakeview drive")
                .zipcode("73110")
                .registration_number("NDJ249")
                .createdAt(createdAt)
                .updatedAt(updatedAt)
                .working_hours("9:00 AM - 5:00 PM")
                .build();
    }

    @Test
    void testGettersAndSetters() {
        long storeId = 1L;
        String storeName = "Staywell Pharmacy";
        String email = "staywell@yahoo.com";
        String password = "fluffy123";
        String managerName = "Linda";
        String phone = "4054954909";
        String address = "279 lakeview drive";
        String zipcode = "73110";
        String registrationNumber = "NDJ249";
        LocalDateTime createdAt = LocalDateTime.of(2023, Month.MARCH, 15, 10, 30, 0);
        LocalDateTime updatedAt = LocalDateTime.of(2023, Month.MARCH, 16, 12, 30, 0);
        String workingHours = "9:00 AM - 5:00 PM";

        // Ensure getters and setters work as expected
        assertEquals(storeId, store.getStoreId());
        assertEquals(storeName, store.getStore_name());
        assertEquals(email, store.getEmail());
        assertEquals(password, store.getPassword());
        assertEquals(managerName, store.getManager_name());
        assertEquals(phone, store.getPhone());
        assertEquals(address, store.getAddress());
        assertEquals(zipcode, store.getZipcode());
        assertEquals(registrationNumber, store.getRegistration_number());
        assertEquals(createdAt, store.getCreatedAt());
        assertEquals(updatedAt, store.getUpdatedAt());
        assertEquals(workingHours, store.getWorking_hours());

        // Test setters
        store.setStoreId(2L);
        assertEquals(2L, store.getStoreId());
    }

    @Test
    void testAuthorities() {
        // Ensure the user has the ROLE_ADMIN authority
        assertEquals(1, store.getAuthorities().size());
        assertTrue(store.getAuthorities().contains(new SimpleGrantedAuthority("ROLE_ADMIN")));
    }

    @Test
    void testUserDetailsMethods() {
        // Ensure UserDetails methods work as expected
        assertEquals("staywell@yahoo.com", store.getUsername());
        assertEquals("fluffy123", store.getPassword());
        assertTrue(store.isAccountNonExpired());
        assertTrue(store.isAccountNonLocked());
        assertTrue(store.isCredentialsNonExpired());
        assertTrue(store.isEnabled());
    }

    @Test
    void testToString() {
        // Ensure toString() method works
        assertNotNull(store.toString());
    }

}

