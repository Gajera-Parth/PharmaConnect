package com.pharmaconnect.pharma.service;

import java.util.List;

import com.pharmaconnect.pharma.entity.PurchaseDetailsforStore;

public interface PurchaseService {

    public List<PurchaseDetailsforStore> getStorePurchasesById(int store_id);


} 
