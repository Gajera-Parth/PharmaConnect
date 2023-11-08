package com.pharmaconnect.pharma.service.serviceImpl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.pharmaconnect.pharma.dao.PurchasesDao;
import com.pharmaconnect.pharma.entity.Purchases;
import com.pharmaconnect.pharma.service.PurchaseService;

@Service
public class PurchasesServiceImpl implements PurchaseService{

    @Autowired
    PurchasesDao purchasesDao;

    //  return drugsDao.findAll();
    @Override
    public List<Purchases> getAllPurchases() {

       try {

        return purchasesDao.findAll();

       } catch (Exception e) {
       
        e.printStackTrace();
       }
       return null;
    }
    

}