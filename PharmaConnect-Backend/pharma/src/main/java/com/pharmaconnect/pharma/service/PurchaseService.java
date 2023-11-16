package com.pharmaconnect.pharma.service;

import java.util.List;
import com.pharmaconnect.pharma.entity.Purchases;

public interface PurchaseService {


    public List<Purchases> getStorePurchases(int store_id);

} 
