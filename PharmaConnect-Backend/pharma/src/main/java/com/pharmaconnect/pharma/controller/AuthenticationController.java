package com.pharmaconnect.pharma.controller;


import org.springframework.web.bind.annotation.*;

import com.pharmaconnect.pharma.dto.JwtAuthenticationResponse;
import com.pharmaconnect.pharma.dto.SignInStoreRequest;
import com.pharmaconnect.pharma.dto.SignInUserRequest;
import com.pharmaconnect.pharma.dto.SignUpStoreRequest;
import com.pharmaconnect.pharma.dto.SignUpUserRequest;
import com.pharmaconnect.pharma.service.AuthenticationService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/auth/v1")
@RequiredArgsConstructor
public class AuthenticationController {

    private final AuthenticationService authenticationService;

    @PostMapping("/signup/users")
    public JwtAuthenticationResponse signUpUser(@RequestBody SignUpUserRequest request) {
        return authenticationService.signUpUser(request);
    }

    @PostMapping("/signin/users")
    public JwtAuthenticationResponse signInUser(@RequestBody SignInUserRequest request) {
        return authenticationService.signInUser(request);
    }

    @PostMapping("/signup/store")
    public JwtAuthenticationResponse signUpStore(@RequestBody SignUpStoreRequest request) {
        return authenticationService.signUpStore(request);
    }

    @PostMapping("/signin/store")
    public JwtAuthenticationResponse signInStore(@RequestBody SignInStoreRequest request) {
        return authenticationService.signInStore(request);
    }

}
