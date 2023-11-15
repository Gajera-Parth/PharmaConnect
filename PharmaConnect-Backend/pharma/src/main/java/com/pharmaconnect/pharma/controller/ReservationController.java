package com.pharmaconnect.pharma.controller;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.pharmaconnect.pharma.service.ReservationService;

@RestController
@RequestMapping("/user/reservation")
public class ReservationController {

    @Autowired
    private ReservationService reservationService;

    @PostMapping("/drug-reserve")
    public ResponseEntity<String> reserveMedicine(@RequestBody(required = true) Map<String, String> requestMap) {
        return reservationService.reserveMedicine(requestMap);
        
    }

    @PostMapping("/drug-purchase")
    public ResponseEntity<String> purchaseMedicine(@RequestBody(required = true) Map<String, String> requestMap) {
        reservationService.purchaseMedicine(requestMap);
        return ResponseEntity.ok("Medicine purchased successfully");
    }
}