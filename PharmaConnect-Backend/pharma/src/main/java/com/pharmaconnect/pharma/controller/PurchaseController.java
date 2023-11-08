package com.pharmaconnect.pharma.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.pharmaconnect.pharma.entity.Purchases;

import java.util.List;
//import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;

@RestController
@RequestMapping(path = "/purchases")
@CrossOrigin(origins = "*")
public interface PurchaseController {

    @GetMapping(path="/getAllPurchases")
    public List<Purchases> getAllPurchases();
    
}
