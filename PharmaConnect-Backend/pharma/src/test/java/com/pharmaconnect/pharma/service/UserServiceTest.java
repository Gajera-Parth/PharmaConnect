package com.pharmaconnect.pharma.service;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import com.pharmaconnect.pharma.dao.UserDao;
import com.pharmaconnect.pharma.entity.User;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.*;


@SpringBootTest
@ExtendWith(MockitoExtension.class)
public class UserServiceTest {

    @Mock
    private UserDao userRepository;

    @Mock
    PasswordEncoder passwordEncoder ;

    @InjectMocks
    private UserService userService;


    @Test
    public void testUpdateUserPasswordSuccess() {
        // Arrange
        String email = "test@example.com";
        String currentPassword = "Hash@123";
        String newPassword = "Ram@123";

        Map<String, String> requestMap = new HashMap<>();
        requestMap.put("emailID", email);
        requestMap.put("currentPassword", currentPassword);
        requestMap.put("newPassword", newPassword);

        User existingUser = new User();
        existingUser.setEmail(email);
        when(passwordEncoder.encode(currentPassword)).thenReturn("Hash@123");
        existingUser.setPassword(passwordEncoder.encode(currentPassword));

        Optional<User> userOptional = Optional.of(existingUser);
        when(userRepository.findByEmail(email)).thenReturn(userOptional);
        when(passwordEncoder.matches(currentPassword, existingUser.getPassword())).thenReturn(true);

        // Act
        ResponseEntity<String> response = userService.updateUserPassword(requestMap);

        // Assert
        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertEquals("{\"message\":\"Password updated successfully\"}", response.getBody());

        // Verify that userRepository.save was called with the correct user
        verify(userRepository).save(existingUser);
    }


    @Test
    public void testUpdateUserPasswordIncorrectCurrentPassword() {

        // Arrange
        String email = "test@example.com";
        String currentPassword = "Hash@123";
        String newPassword = "Ram@123";

        Map<String, String> requestMap = new HashMap<>();
        requestMap.put("emailID", email);
        requestMap.put("currentPassword", currentPassword);
        requestMap.put("newPassword", newPassword);

        User existingUser = new User();
        existingUser.setEmail(email);
        when(passwordEncoder.encode(currentPassword)).thenReturn("Hash@123");

        existingUser.setPassword(passwordEncoder.encode(currentPassword));
        Optional<User> userOptional = Optional.of(existingUser);
        when(userRepository.findByEmail(email)).thenReturn(userOptional);
        when(passwordEncoder.matches(currentPassword, existingUser.getPassword())).thenReturn(false);


        // Act
        ResponseEntity<String> response = userService.updateUserPassword(requestMap);

        // Assert
        assertEquals(HttpStatus.BAD_REQUEST, response.getStatusCode());
        assertEquals("{\"message\":\"Current password is incorrect\"}", response.getBody());
        verify(userRepository, never()).save(any(User.class));
    }

    @Test
    public void testUpdateUserPasswordUserNotFound() {
        // Arrange
        Map<String, String> requestMap = new HashMap<>();
        requestMap.put("emailID", "nonexistent@example.com");
        requestMap.put("currentPassword", "oldPassword");
        requestMap.put("newPassword", "newPassword");


        // Act
        ResponseEntity<String> response = userService.updateUserPassword(requestMap);

        // Assert
        assertEquals(HttpStatus.INTERNAL_SERVER_ERROR, response.getStatusCode());
        assertEquals("{\"message\":\"User not found\"}", response.getBody());
        verify(userRepository, never()).save(any(User.class));
    }

    @Test
    public void testErrorUpdatingPassword() {
        // Arrange
        Map<String, String> requestMap = new HashMap<>();
        requestMap.put("emailID", "test@example.com");
        requestMap.put("currentPassword", "oldPassword");
        requestMap.put("newPassword", "newPassword");

        User user = new User();
        user.setEmail("jacob.martin@gmail.com");
        user.setPassword(passwordEncoder.encode("Rameez@1234"));
        Optional<User> userOptional = Optional.of(user);

        when(userRepository.findByEmail(anyString())).thenReturn(userOptional); // Assume user is found
        when(passwordEncoder.matches(anyString(), anyString())).thenReturn(true); // Assume password matches
        when(userRepository.save(any(User.class))).thenThrow(new RuntimeException("Simulated error"));

        // Act
        ResponseEntity<String> response = userService.updateUserPassword(requestMap);

        // Assert
        assertEquals(HttpStatus.INTERNAL_SERVER_ERROR, response.getStatusCode());
        assertEquals("{\"message\":\"Error updating password\"}", response.getBody());
    }

    
}
