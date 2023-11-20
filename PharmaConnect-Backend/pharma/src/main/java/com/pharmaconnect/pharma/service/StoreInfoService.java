package com.pharmaconnect.pharma.service;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.pharmaconnect.pharma.dao.DrugsDao;
import com.pharmaconnect.pharma.dao.StoreDao;
import com.pharmaconnect.pharma.dao.StoreDrugPriceDao;
import com.pharmaconnect.pharma.entity.Drugs;
import com.pharmaconnect.pharma.entity.Store;
import com.pharmaconnect.pharma.entity.StoreDrugPrice;
import com.pharmaconnect.pharma.model.DrugDetailsForSpecificStore;
import com.pharmaconnect.pharma.model.StoreDetailsForSpecificDrug;

@Service
public class StoreInfoService {

    @Autowired
StoreDao storeDao;

@Autowired
StoreDrugPriceDao storeDrugPriceDao;

@Autowired
DrugsDao drugsDao;

public Store findByStoreId(Long storeId) {
    try {
        return storeDao.findByStoreId(storeId);
    } catch (Exception e) {
        e.printStackTrace();
    }
    return null;
}

    public List<DrugDetailsForSpecificStore> findDrugDetailsForSpecificStore(Long storeId) {
        return storeDrugPriceDao.findAll().stream()
            .filter(price -> price.getStoreDrugPriceId().getStoreId().equals(storeId))
            .map(price -> {
                Drugs drug = drugsDao.findByDrugId(price.getStoreDrugPriceId().getDrugId());
                return new DrugDetailsForSpecificStore(
                        drug.getDrugId(),
                        drug.getDrug_name(),
                        drug.getCode(),
                        drug.getUnit_price(),
                        drug.getCompany_name(),
                        drug.getProduction_date(),
                        drug.getExpiration_date(),
                        drug.getPrescription(),
                        drug.getDescription(),
                        price.getQuantity()
                );
            })
            .collect(Collectors.toList());
    }

    public List<StoreDetailsForSpecificDrug> findStoreDetailsForSpecificDrug(Long drugId) {
        return storeDrugPriceDao.findAll().stream()
            .filter(price -> price.getStoreDrugPriceId().getDrugId().equals(drugId))
            .map(price -> {
                Store store = storeDao.findByStoreId(price.getStoreDrugPriceId().getStoreId().longValue());
                return new StoreDetailsForSpecificDrug(
                        price.getStoreDrugPriceId().getDrugId().longValue(),
                        price.getStoreDrugPriceId().getStoreId(),
                        store.getStore_name(),
                        store.getEmail(),
                        store.getRegistration_number(),
                        price.getUnit_price(),
                        price.getQuantity(),
                        store.getManager_name(),
                        store.getPhone(),
                        store.getAddress(),
                        store.getZipcode()
                );
            })
            .collect(Collectors.toList());
    }

    
    
}