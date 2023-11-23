package com.pharmaconnect.pharma.entity;

import java.sql.Date;
import java.time.LocalDateTime;
import java.time.Month;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.security.core.authority.SimpleGrantedAuthority;

import static org.junit.jupiter.api.Assertions.*;

public class UserTest {

    private User user;

    @BeforeEach
    void setUp() {
        LocalDateTime createdAt = LocalDateTime.of(2023, Month.MAY, 20, 9, 30, 0);
        LocalDateTime updatedAt = LocalDateTime.of(2023, Month.MAY, 25, 4, 30, 0);
        user = User.builder()
                .userId(8L)
                .name("Peter Parker")
                .email("peter@medico.com")
                .password("run@3456")
                .date_Of_Birth(Date.valueOf("2001-05-25"))
                .phone("9827836812")
                .address("283 Raja Park, Jaipur")
                .zipcode("49844")
                .createdAt(createdAt)
                .updatedAt(updatedAt)
                .build();
    }

    @Test
    void testGettersAndSetters() {
        long userId = 8L;
        String name = "Peter Parker";
        String email = "peter@medico.com";
        String password = "run@3456";
        Date dateOfBirth = Date.valueOf("2001-05-25");
        String phone = "9827836812";
        String address = "283 Raja Park, Jaipur";
        String zipcode = "49844";
        LocalDateTime createdAt = LocalDateTime.of(2023, Month.MAY, 20, 9, 30, 0);
        LocalDateTime updatedAt = LocalDateTime.of(2023, Month.MAY, 25, 4, 30, 0);

        // Ensure getters and setters work as expected
        assertEquals(userId, user.getUserId());
        assertEquals(name, user.getName());
        assertEquals(email, user.getEmail());
        assertEquals(password, user.getPassword());
        assertEquals(dateOfBirth, user.getDate_Of_Birth());
        assertEquals(phone, user.getPhone());
        assertEquals(address, user.getAddress());
        assertEquals(zipcode, user.getZipcode());
        assertEquals(createdAt, user.getCreatedAt());
        assertEquals(updatedAt, user.getUpdatedAt());

        // Test setters
        user.setUserId(4L);
        assertEquals(4L, user.getUserId());

        user.setName("Peter Parker");
        assertEquals("Peter Parker", user.getName());
    }

    @Test
    void testAuthorities() {
        // Ensure the user has the ROLE_USER authority
        assertEquals(1, user.getAuthorities().size());
        assertTrue(user.getAuthorities().contains(new SimpleGrantedAuthority("ROLE_USER")));
    }

    @Test
    void testUserDetailsMethods() {
        // Ensure UserDetails methods work as expected
        assertEquals("peter@medico.com", user.getUsername());
        assertEquals("run@3456", user.getPassword());
        assertTrue(user.isAccountNonExpired());
        assertTrue(user.isAccountNonLocked());
        assertTrue(user.isCredentialsNonExpired());
        assertTrue(user.isEnabled());
    }

    @Test
    void testToString() {
        // Ensure toString() method works
        assertNotNull(user.toString());
    }

}

