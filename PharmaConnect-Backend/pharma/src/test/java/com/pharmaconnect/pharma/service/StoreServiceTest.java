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

import com.pharmaconnect.pharma.dao.StoreDao;
import com.pharmaconnect.pharma.dao.UserDao;
import com.pharmaconnect.pharma.entity.Store;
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
public class StoreServiceTest {

    @Mock
    private StoreDao storeRepository;

    @Mock
    PasswordEncoder passwordEncoder ;

    @InjectMocks
    private StoreService storeService;


    @Test
    public void testUpdateStorePasswordSuccess() {

        Long storeId=1L;
        String currentPassword = "Hash@123";
        // Mock data
        Map<String, String> requestMap = new HashMap<>();
        requestMap.put("storeId", "1");
        requestMap.put("currentPassword", "Hash@123");
        requestMap.put("newPassword", "Ram@123");

        Store existingStore = new Store();
        existingStore.setStoreId(1L);
        when(passwordEncoder.encode(currentPassword)).thenReturn("Hash@123");
        existingStore.setPassword(passwordEncoder.encode(currentPassword));

        Optional<Store> storeOptional = Optional.of(existingStore);
        when(storeRepository.findById(storeId)).thenReturn(storeOptional);
        when(passwordEncoder.matches(currentPassword, existingStore.getPassword())).thenReturn(true);

        // Call the method
        ResponseEntity<String> response = storeService.updateStorePassword(requestMap);

        // Verify the results
        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertEquals("{\"message\":\"Store Password Updated Successfully\"}", response.getBody());
        verify(storeRepository, times(1)).save(existingStore);
    }


    @Test
    public void testUpdateStorePasswordIncorrect() {

        Long storeId=1L;
        String currentPassword = "Hash@123";
        // Mock data
        Map<String, String> requestMap = new HashMap<>();
        requestMap.put("storeId", "1");
        requestMap.put("currentPassword", "Hash@123");
        requestMap.put("newPassword", "Ram@123");

        Store existingStore = new Store();
        existingStore.setStoreId(1L);
        when(passwordEncoder.encode(currentPassword)).thenReturn("Hash@123");
        existingStore.setPassword(passwordEncoder.encode(currentPassword));

        Optional<Store> storeOptional = Optional.of(existingStore);
        when(storeRepository.findById(storeId)).thenReturn(storeOptional);
        when(passwordEncoder.matches(currentPassword, existingStore.getPassword())).thenReturn(false);

        // Call the method
        ResponseEntity<String> response = storeService.updateStorePassword(requestMap);

        // Verify the results
        assertEquals(HttpStatus.BAD_REQUEST, response.getStatusCode());
        assertEquals("{\"message\":\"Current password is incorrect\"}", response.getBody());

    }


    @Test
     public void testUpdateStorePasswordStoreNotFound() {
        // Mock data
        Map<String, String> requestMap = new HashMap<>();
        requestMap.put("storeId", "1");
        requestMap.put("currentPassword", "Hash@123");
        requestMap.put("newPassword", "Ram@123");


        // Call the method
        ResponseEntity<String> response = storeService.updateStorePassword(requestMap);

        // Verify the results
        assertEquals(HttpStatus.BAD_REQUEST, response.getStatusCode());
       assertEquals("{\"message\":\"Store not found in the database.\"}", response.getBody());
    }


    @Test
    public void testUpdateStorePasswordInvalidData() {
        // Mock data
        Map<String, String> requestMap = new HashMap<>();

        // Call the method
        ResponseEntity<String> response = storeService.updateStorePassword(requestMap);

        // Verify the results
        assertEquals(HttpStatus.BAD_REQUEST, response.getStatusCode());
        assertEquals("{\"message\":\"Invalid Data.\"}", response.getBody());
        verify(storeRepository, never()).save(any());
    }

    @Test
    public void testValidateStorePasswordDetails() {
        // Mock data
        Map<String, String> requestMap = new HashMap<>();
        requestMap.put("storeId", "1");
        requestMap.put("currentPassword", "oldPassword");
        requestMap.put("newPassword", "newPassword");

        // Call the method
        boolean result = storeService.validateStorePasswordDetails(requestMap);

        // Verify the results
        assertEquals(true, result);
    }

    @Test
    public void testValidateStorePasswordDetailsInvalidData() {
        // Mock data
        Map<String, String> requestMap = new HashMap<>();

        // Call the method
        boolean result = storeService.validateStorePasswordDetails(requestMap);

        // Verify the results
        assertEquals(false, result);
    }
    
}
