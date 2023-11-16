package com.pharmaconnect.pharma.service;

import java.sql.Date;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeParseException;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;
import com.pharmaconnect.pharma.dao.StoreDao;
import com.pharmaconnect.pharma.entity.Store;
import com.pharmaconnect.pharma.entity.User;
import com.pharmaconnect.pharma.utils.WorkingHours;

import lombok.RequiredArgsConstructor;


@Service
@RequiredArgsConstructor
public class StoreService implements UserDetailsService{

    @Autowired
    private final StoreDao storeRepository;

    private final PasswordEncoder passwordEncoder;

    public Store save(Store newStore) {
        if (newStore.getStoreId() == null) {
        newStore.setCreatedAt(LocalDateTime.now());
        }

        newStore.setUpdatedAt(LocalDateTime.now());
        return storeRepository.save(newStore);
  }


    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
         return storeRepository.findByEmail(username)
                        .orElseThrow(() -> new UsernameNotFoundException("Store not found"));
    }
    
    
    public ResponseEntity<String> updateStoreProfile(Map<String, String> requestMap) {

        if (validateStoreDetails(requestMap)) {
            Optional<Store> optional = storeRepository.findById(Long.valueOf(requestMap.get("storeId")));
    
            if (optional.isPresent()) {
                Store store = optional.get();
                store.setEmail(requestMap.get("email"));
                store.setAddress(requestMap.get("address"));
                store.setManager_name(requestMap.get("manager_name"));
                store.setPassword(passwordEncoder.encode(requestMap.get("password")));
                store.setPhone(requestMap.get("phone"));
                store.setRegistration_number(requestMap.get("registration_number"));
                store.setStore_name(requestMap.get("store_name"));
                store.setZipcode(requestMap.get("zipcode"));
                ObjectMapper objectMapper = new ObjectMapper();
                objectMapper.registerModule(new JavaTimeModule());              
                WorkingHours workingHours=new WorkingHours(requestMap.get("monday"), requestMap.get("tuesday"), requestMap.get("wednesday"), requestMap.get("thursday"), requestMap.get("friday"), requestMap.get("saturday"), requestMap.get("sunday"));
                try {
                    String workingHoursJson = objectMapper.writeValueAsString(workingHours);
                    store.setWorking_hours(workingHoursJson);
    
                } catch (JsonProcessingException e) {
                    // TODO Auto-generated catch block
                    e.printStackTrace();
                }
                
                // Parse updatedAt and createdAt using DateTimeFormatter.ISO_LOCAL_DATE_TIME
                try {
                    LocalDateTime updatedDateTime = LocalDateTime.parse(requestMap.get("updatedAt"), DateTimeFormatter.ISO_LOCAL_DATE_TIME);
                    store.setCreatedAt(optional.get().getCreatedAt());
                    store.setUpdatedAt(updatedDateTime);
                    
                } catch (DateTimeParseException e) {
                    return new ResponseEntity<>("{\"message\":\"Invalid date format.\"}", HttpStatus.BAD_REQUEST);
                }
    

                storeRepository.save(store);
    
                return new ResponseEntity<>("{\"message\":\"Store Details Updated Successfully\"}", HttpStatus.OK);
            } else {
                return new ResponseEntity<>("{\"message\":\"Store not found in the database.\"}", HttpStatus.BAD_REQUEST);
            }
        } else {
            return new ResponseEntity<>("{\"message\":\"Invalid Data.\"}", HttpStatus.BAD_REQUEST);
        }
    }
    private boolean validateStoreDetails(Map<String, String> requestMap) {
        if (requestMap.containsKey("storeId") 
                && requestMap.containsKey("email")
                && requestMap.containsKey("address") 
                && requestMap.containsKey("manager_name")
                && requestMap.containsKey("password") 
                && requestMap.containsKey("phone")
                && requestMap.containsKey("registration_number")
                && requestMap.containsKey("store_name")
                && requestMap.containsKey("updatedAt")
                && requestMap.containsKey("monday")
                && requestMap.containsKey("tuesday")
                && requestMap.containsKey("wednesday")
                && requestMap.containsKey("thursday")
                && requestMap.containsKey("friday")
                && requestMap.containsKey("saturday")
                && requestMap.containsKey("sunday")        
                ) 
                {
            return true;
        }
        return false;
    }
}
