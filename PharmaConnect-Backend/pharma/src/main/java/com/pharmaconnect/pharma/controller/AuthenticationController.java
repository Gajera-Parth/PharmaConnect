package com.pharmaconnect.pharma.controller;


import org.springframework.web.bind.annotation.*;

import com.pharmaconnect.pharma.dto.JwtAuthenticationResponse;
import com.pharmaconnect.pharma.dto.SignInRequest;
import com.pharmaconnect.pharma.dto.SignUpRequest;
import com.pharmaconnect.pharma.service.AuthenticationService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/v1")
@RequiredArgsConstructor
public class AuthenticationController {

    private final AuthenticationService authenticationService;

    @CrossOrigin(origins = {
            "http://localhost:4200",
    })
    @PostMapping("/signup")
    public JwtAuthenticationResponse signup(@RequestBody SignUpRequest request) {
        return authenticationService.signup(request);
    }

    @CrossOrigin(origins = {
            "http://localhost:4200",
    })
    @PostMapping("/signin")
    public JwtAuthenticationResponse signin(@RequestBody SignInRequest request) {
        return authenticationService.signin(request);
    }
}
