package com.pharmaconnect.pharma.controller;

import com.pharmaconnect.pharma.entity.StoreLocation;
import java.util.List;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping(path = "/storelocation")
@CrossOrigin(origins = "*")
public interface StoreLocationController {
    
    @GetMapping(path="/getAllLocations")
    public List<StoreLocation> getAllLocations();

}
