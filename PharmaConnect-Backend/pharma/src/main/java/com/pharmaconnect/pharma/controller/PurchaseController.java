package com.pharmaconnect.pharma.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.pharmaconnect.pharma.entity.Purchases;
import com.pharmaconnect.pharma.service.PurchaseService;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@RestController
@RequestMapping(path = "/purchases")
@CrossOrigin(origins = "*")
public class PurchaseController {

     @Autowired
     PurchaseService purchaseService;


    @GetMapping(path="/getStorePurchases/{store_id}")
    public List<Purchases> getStorePurchases(@PathVariable int store_id){
        return purchaseService.getStorePurchases(store_id);
    }
    
}
