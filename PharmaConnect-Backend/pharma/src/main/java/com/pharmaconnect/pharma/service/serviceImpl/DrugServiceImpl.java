package com.pharmaconnect.pharma.service.serviceImpl;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.pharmaconnect.pharma.dao.DrugsDao;
import com.pharmaconnect.pharma.dao.StoreDrugPriceDao;
import com.pharmaconnect.pharma.entity.Drugs;
import com.pharmaconnect.pharma.entity.StoreDrug;
import com.pharmaconnect.pharma.entity.StoreDrugPrice;
import com.pharmaconnect.pharma.service.DrugServcie;

@Service
public class DrugServiceImpl implements DrugServcie {


    @Autowired
    DrugsDao drugsDao;

    @Autowired
    StoreDrugPriceDao storeDrugPriceDao;

    @Autowired
    StoreDrug storeDrug;

    @Override
    public ResponseEntity<String> addNewDrug(Map<String, String> requestMap) {
        try {
            if(validateNewDrug(requestMap)){               
                storeDrugPriceDao.save(getStoreDrugPriceFromMap(requestMap));
                return new ResponseEntity<String>("{\"message\":\"" + "Drug Details Added" + "\"}",HttpStatus.OK);

            }else{
                return new ResponseEntity<String>("{\"message\":\"" + "Invaid Data." + "\"}",HttpStatus.BAD_REQUEST);
            }
        } catch (Exception e) {
            e.printStackTrace();
        }

        return new ResponseEntity<String>("{\"message\":\"" + "Something went wrong in Drug Service Implementation." + "\"}",HttpStatus.INTERNAL_SERVER_ERROR);
    }


    private boolean validateNewDrug(Map<String, String> requestMap) {
        if (requestMap.containsKey("code") && requestMap.containsKey("store_id")
                && requestMap.containsKey("unit_price") && requestMap.containsKey("drug_id")
                && requestMap.containsKey("quantity")) {
                 
            return true;
        }
        return false;
    }

    private StoreDrugPrice getStoreDrugPriceFromMap(Map<String,String> requestMap){
        
        StoreDrugPrice storeDrugPrice=new StoreDrugPrice();
      
        //storeDrugPrice.setStore_drug_price_id(new StoreDrug(Integer.parseInt(requestMap.get("drug_id")), Integer.parseInt(requestMap.get("store_id"))));
       //storeDrugPrice.setDrug_name(requestMap.get("drug_name"));
        storeDrugPrice.setStoreDrugPriceId(new StoreDrug(Integer.parseInt(requestMap.get("drug_id")), Integer.parseInt(requestMap.get("store_id"))));
        storeDrugPrice.setUnit_price(Float.parseFloat( requestMap.get("unit_price")));
        storeDrugPrice.setCode(requestMap.get("code"));
        storeDrugPrice.setQuantity(Integer.parseInt(requestMap.get("quantity")));
        return storeDrugPrice;
    }


    @Override
    public List<Drugs> getAllDrugs() {
            return drugsDao.findAll();
    }


    @Override
    public ResponseEntity<String> updateStoreDrugPrice(Map<String, String> requestMap) {
        
      if(validateNewDrug(requestMap)){
            Optional optional = storeDrugPriceDao.findByStoreDrugPriceId(new StoreDrug(Integer.parseInt(requestMap.get("drug_id")), Integer.parseInt(requestMap.get("store_id"))));
            if(!optional.isEmpty()){
                    storeDrugPriceDao.save(getStoreDrugPriceFromMap(requestMap));
                    return new ResponseEntity<String>("{\"message\":\"" + "Store Drug Price Details Updated" + "\"}",HttpStatus.OK);
            }else{
                return new ResponseEntity<String>("{\"message\":\"" + "Not able to found the drug in the database." + "\"}",HttpStatus.BAD_REQUEST);
            }

      }else{
                return new ResponseEntity<String>("{\"message\":\"" + "Invaid Data." + "\"}",HttpStatus.BAD_REQUEST);
            }
    
        //return new ResponseEntity<String>("{\"message\":\"" + "Something went wrong in Drug Service Implementation." + "\"}",HttpStatus.INTERNAL_SERVER_ERROR);
    }


    @Override
    public ResponseEntity<String> deleteStoreDrugPriceId(int drugId, int storeId) {
       try{

        if(drugId>=0 && storeId>=0){
            storeDrugPriceDao.deleteById(new StoreDrug(drugId, storeId));
            return new ResponseEntity<String>("{\"message\":\"" + "Store Drug Price Details Deleted" + "\"}",HttpStatus.OK);

        }else{
             return new ResponseEntity<String>("{\"message\":\"" + "Invaid Data store or drug ID" + "\"}",HttpStatus.BAD_REQUEST);
        }

       }catch(Exception ex){
            ex.printStackTrace();
       }

       return new ResponseEntity<String>("{\"message\":\"" + "Something went wrong in Drug Service Implementation." + "\"}",HttpStatus.INTERNAL_SERVER_ERROR);

    }



}
