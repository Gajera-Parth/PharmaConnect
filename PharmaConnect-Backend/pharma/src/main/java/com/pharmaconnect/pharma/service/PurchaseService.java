package com.pharmaconnect.pharma.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.pharmaconnect.pharma.dao.PurchasesDao;
import com.pharmaconnect.pharma.entity.Purchases;

@Service
public class PurchaseService {

    @Autowired
    PurchasesDao purchasesDao;

    public List<Purchases> getStorePurchases(int store_id) {
        try {

            return purchasesDao.findByStore(store_id);

        } catch (Exception e) {

            e.printStackTrace();
        }
        return null;
    }

}
