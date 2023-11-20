package com.pharmaconnect.pharma.service;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.pharmaconnect.pharma.dao.StoreLocationDao;
import com.pharmaconnect.pharma.entity.StoreLocation;

@Service
public class StoreLocationService {

            
      @Autowired
      StoreLocationDao storelcoationDao;

      public List<StoreLocation> getAllLocations(){
                   
        try {

            return storelcoationDao.findAll();
            
        } catch (Exception e) {
            e.printStackTrace();
        }
        return null;
      }

}