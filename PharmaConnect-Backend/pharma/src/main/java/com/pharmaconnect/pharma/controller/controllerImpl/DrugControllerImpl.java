package com.pharmaconnect.pharma.controller.controllerImpl;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.RestController;

import com.pharmaconnect.pharma.controller.DrugsController;
import com.pharmaconnect.pharma.dao.UserDao;
import com.pharmaconnect.pharma.entity.Drugs;
import com.pharmaconnect.pharma.entity.Store;
import com.pharmaconnect.pharma.entity.User;
import com.pharmaconnect.pharma.service.DrugServcie;
import com.pharmaconnect.pharma.service.StoreInfoService;
import com.pharmaconnect.pharma.service.UserService;

@RestController
public class DrugControllerImpl implements DrugsController {

    @Autowired
    DrugServcie drugService;

    @Autowired
    StoreInfoService storeInfoService;

    @Autowired
    UserService userService;

    @Autowired
    private  UserDao userRepository;

    @Override
    public ResponseEntity<String> addNewDrug(Map<String, String> requestMap) {

        try {
            return drugService.addNewDrug(requestMap);
        } catch (Exception e) {
            e.printStackTrace();
        }
        return new ResponseEntity<String>("{\"message\":\"" + "Something went wrong" + "\"}",
                HttpStatus.INTERNAL_SERVER_ERROR);
    }

    @Override
    public List<Drugs> getAllDrugs() {
         return drugService.getAllDrugs();
    }
  

    @Override
    public ResponseEntity<String> updateStoreDrugPrice(Map<String, String> requestMap) {

        try {
            return drugService.updateStoreDrugPrice(requestMap);
        } catch (Exception e) {
            e.printStackTrace();
        }
        return new ResponseEntity<String>("{\"message\":\"" + "Something went wrong" + "\"}",
                HttpStatus.INTERNAL_SERVER_ERROR);
    }

    @Override
    public ResponseEntity<String> deleteStoreDrugPriceId(int drugId, int storeId) {
        try{

             return drugService.deleteStoreDrugPriceId( drugId,  storeId);

        }catch(Exception ex){
                ex.printStackTrace();
        }
         return new ResponseEntity<String>("{\"message\":\"" + "Something went wrong" + "\"}",
                HttpStatus.INTERNAL_SERVER_ERROR);
    }



}
