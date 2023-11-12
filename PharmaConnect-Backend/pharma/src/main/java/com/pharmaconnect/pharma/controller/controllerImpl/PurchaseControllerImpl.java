package com.pharmaconnect.pharma.controller.controllerImpl;

//import java.util.ArrayList;
import java.util.List;

//import org.springframework.beans.factory.annotation.Autowire;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
//import org.springframework.http.HttpStatus;
//import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;

import com.pharmaconnect.pharma.controller.PurchaseController;
import com.pharmaconnect.pharma.entity.Purchases;
import com.pharmaconnect.pharma.service.PurchaseService;

@RestController
public class PurchaseControllerImpl implements PurchaseController{

     @Autowired
     PurchaseService purchaseService;

    
     @Override
    public List<Purchases> getAllPurchases() {
          return purchaseService.getAllPurchases();
    }
          
}
