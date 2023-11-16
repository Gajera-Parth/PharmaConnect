package com.pharmaconnect.pharma.controller.controllerImpl;


import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RestController;

import com.pharmaconnect.pharma.controller.PurchaseController;
import com.pharmaconnect.pharma.entity.PurchaseDetailsforStore;
import com.pharmaconnect.pharma.service.PurchaseService;

@RestController
public class PurchaseControllerImpl implements PurchaseController{

     @Autowired
     PurchaseService purchaseService;


      @Override
      public List<PurchaseDetailsforStore> getStorePurchasesById(int store_id) {
            
            return purchaseService.getStorePurchasesById(store_id);
      }
          
}
