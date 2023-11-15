package com.pharmaconnect.pharma.service;

import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;

import com.pharmaconnect.pharma.entity.Drugs;

public interface DrugServcie {
    
    public ResponseEntity<String> addNewDrug(Map<String,String> requestMap);

    public List<Drugs> getAllDrugs();

    public ResponseEntity<String> updateStoreDrugPrice(Map<String,String> requestMap);

    public ResponseEntity<String> deleteStoreDrugPriceId(int drugId, int storeId);

   // public Drugs findById(int drugId);

}
