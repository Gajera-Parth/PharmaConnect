package com.pharmaconnect.pharma.service;

import java.util.List;


import com.pharmaconnect.pharma.entity.Drugs;
import com.pharmaconnect.pharma.entity.Store;
import com.pharmaconnect.pharma.entity.StoreDetailsForSpecificDrug;

public interface StoreInfoService {

    Store findByStoreId(Long storeId);
    List<Drugs> findStoreSpecificDrugDetails(Long storeId);
    List<StoreDetailsForSpecificDrug> findDrugsSpecificStores(Long drugId);
    
    
}