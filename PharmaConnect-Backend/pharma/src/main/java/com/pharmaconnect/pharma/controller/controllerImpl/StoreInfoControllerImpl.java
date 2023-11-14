package com.pharmaconnect.pharma.controller.controllerImpl;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;

import com.pharmaconnect.pharma.controller.StoreInfoController;
import com.pharmaconnect.pharma.entity.Drugs;
import com.pharmaconnect.pharma.entity.Store;
import com.pharmaconnect.pharma.entity.StoreDetailsForSpecificDrug;

import java.util.List;
import java.util.Optional;

import com.pharmaconnect.pharma.service.StoreInfoService;

@RestController
public class StoreInfoControllerImpl implements StoreInfoController{

     @Autowired
     StoreInfoService storeInfoService;
    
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
    public List<Drugs> findStoreSpecificDrugDetails(Long storeId) {     
       return storeInfoService.findStoreSpecificDrugDetails(storeId);
    }


   @Override
   public List<StoreDetailsForSpecificDrug> findDrugsSpecificStores(Long drugId) {
     return storeInfoService.findDrugsSpecificStores(drugId);
   } 
   
}