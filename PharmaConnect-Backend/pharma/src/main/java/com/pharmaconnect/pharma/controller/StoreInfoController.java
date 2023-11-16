package com.pharmaconnect.pharma.controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.pharmaconnect.pharma.entity.DrugDetailsForSpecificStore;
import com.pharmaconnect.pharma.entity.Drugs;
import com.pharmaconnect.pharma.entity.StoreDetailsForSpecificDrug;
import com.pharmaconnect.pharma.entity.Store;

@RestController
@RequestMapping(path = "/store")
@CrossOrigin(origins = "*")
public interface StoreInfoController {

    @PostMapping(path="/profile/{storeId}")
    public Store findByStoreId(@PathVariable Long storeId);

    @GetMapping(path="/availableDrugsFor/{storeId}")
    public List<DrugDetailsForSpecificStore> findStoreSpecificDrugDetails(@PathVariable Long storeId);

    @GetMapping(path="/availableStoresFor/{drugId}")
    public List<StoreDetailsForSpecificDrug> findDrugsSpecificStores(@PathVariable Long storeId);

    @PostMapping(path="/update/profile")
    public ResponseEntity<String> updateStoreProfile(@RequestBody(required = true) Map<String, String> requestMap);
  
}

