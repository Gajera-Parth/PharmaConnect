package com.pharmaconnect.pharma.service;

import java.util.List;


import com.pharmaconnect.pharma.entity.Drugs;
import com.pharmaconnect.pharma.entity.Store;

public interface StoreInfoService {

    Store findByStoreId(Long storeId);
    List<Drugs> findStoreSpecificDrugDetails(Long storeId);
    List<Store> findDrugsSpecificStores(Long drugId);
    
}