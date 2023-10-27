package com.pharmaconnect.pharma.controller;

import org.springframework.web.bind.annotation.RequestMapping;

import com.pharmaconnect.pharma.entity.Purchases;

import java.util.List;
//import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;

@RequestMapping(path = "/purchases")
@CrossOrigin(origins = "*")
public interface PurchaseRest {

    @GetMapping(path="/getAllPurchases")
    public List<Purchases> getAllPurchases();
    
}
