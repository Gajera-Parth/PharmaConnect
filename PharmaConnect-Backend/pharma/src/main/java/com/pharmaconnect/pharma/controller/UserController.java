package com.pharmaconnect.pharma.controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.pharmaconnect.pharma.entity.User;

@RestController
@RequestMapping(path = "/user")
@CrossOrigin(origins = "*")
public interface UserController {

    @PostMapping(path="/profile")
    public ResponseEntity<String> findUserByEmail(@RequestBody(required = true) Map<String, String> requestMap);

    @PostMapping(path="/update/profile")
    public ResponseEntity<String> updateUserProfile(@RequestBody(required = true) Map<String, String> requestMap);
    
}
