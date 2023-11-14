package com.pharmaconnect.pharma.controller.controllerImpl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RestController;

import com.pharmaconnect.pharma.controller.StoreLocationController;
import com.pharmaconnect.pharma.entity.StoreLocation;
import com.pharmaconnect.pharma.service.StoreLocationService;

@RestController
public class StoreLocationControllerImpl implements StoreLocationController{

    @Autowired
    StoreLocationService storelocationservice;

    @Override
    public List<StoreLocation> getAllLocations() {
       
        return storelocationservice.getAllLocations();  

        // try {

        //    return storelocationservice.getAllLocations();
            
        // } catch (Exception e) {
        //     e.printStackTrace();
        // }
        //         return null;

    }
    
}
