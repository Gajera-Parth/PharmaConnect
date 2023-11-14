package com.pharmaconnect.pharma.service.serviceImpl;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.pharmaconnect.pharma.dao.StoreLocationDao;
import com.pharmaconnect.pharma.entity.StoreLocation;
import com.pharmaconnect.pharma.service.StoreLocationService;

@Service
public class StoreLocationServiceImpl implements StoreLocationService {

    @Autowired
    StoreLocationDao storelcoationDao;

    @Override
    public List<StoreLocation> getAllLocations() {
       
        try {

            return storelcoationDao.findAll();
            
        } catch (Exception e) {
            e.printStackTrace();
        }
        return null;
    }
    
}
