package com.pharmaconnect.pharma.controller.controllerImpl;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;

import com.pharmaconnect.pharma.controller.StoreInfoController;
import com.pharmaconnect.pharma.dao.StoreDao;
import com.pharmaconnect.pharma.entity.DrugDetailsForSpecificStore;
import com.pharmaconnect.pharma.entity.Drugs;
import com.pharmaconnect.pharma.entity.Store;
import com.pharmaconnect.pharma.entity.StoreDetailsForSpecificDrug;

import java.util.List;
import java.util.Map;
import java.util.Optional;

import com.pharmaconnect.pharma.service.StoreInfoService;
import com.pharmaconnect.pharma.service.StoreService;

@RestController
public class StoreInfoControllerImpl implements StoreInfoController{

     @Autowired
     StoreInfoService storeInfoService;

     @Autowired
     StoreService storeService;

    
    @Override
    public  Store findByStoreId(Long storeId) {
      Store store=null;
      try{
         return storeInfoService.findByStoreId(storeId);
      } catch(Exception e){
         e.printStackTrace();
      }    
       return store;
    }

  
    @Override
    public List<DrugDetailsForSpecificStore> findStoreSpecificDrugDetails(Long storeId) {     
       return storeInfoService.findStoreSpecificDrugDetails(storeId);
    }


   @Override
   public List<StoreDetailsForSpecificDrug> findDrugsSpecificStores(Long drugId) {
     return storeInfoService.findDrugsSpecificStores(drugId);
   }

   
   @Override
   public ResponseEntity<String> updateStoreProfile(Map<String, String> requestMap) {
      return storeService.updateStoreProfile(requestMap);
   } 
   
}