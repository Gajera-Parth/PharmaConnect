package com.pharmaconnect.pharma.service;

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

@Service
public class DrugServcie {

    @Autowired
    DrugsDao drugsDao;

    @Autowired
    StoreDrugPriceDao storeDrugPriceDao;

    @Autowired
    StoreDrug storeDrug;

    public ResponseEntity<String> addNewDrug(Map<String, String> requestMap) {
        try {
            if (validateNewDrug(requestMap)) {
                storeDrugPriceDao.save(getStoreDrugPriceFromMap(requestMap));
                return ResponseEntity.ok("{\"message\":\"Drug Details Added\"}");
            } else {
                return ResponseEntity.badRequest().body("{\"message\":\"Invalid Data.\"}");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }

        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body("{\"message\":\"Something went wrong in Drug Service Implementation.\"}");
    }

    private boolean validateNewDrug(Map<String, String> requestMap) {
        return requestMap.containsKey("code") &&
               requestMap.containsKey("store_id") &&
               requestMap.containsKey("unit_price") &&
               requestMap.containsKey("drug_id") &&
               requestMap.containsKey("quantity");
    }

    private StoreDrugPrice getStoreDrugPriceFromMap(Map<String, String> requestMap) {
        StoreDrugPrice storeDrugPrice = new StoreDrugPrice();
        storeDrugPrice.setStoreDrugPriceId(new StoreDrug(
                Integer.parseInt(requestMap.get("drug_id")),
                Integer.parseInt(requestMap.get("store_id"))));
        storeDrugPrice.setUnit_price(Float.parseFloat(requestMap.get("unit_price")));
        storeDrugPrice.setCode(requestMap.get("code"));
        storeDrugPrice.setQuantity(Integer.parseInt(requestMap.get("quantity")));
        return storeDrugPrice;
    }

    public List<Drugs> getAllDrugs() {
        return drugsDao.findAll();
    }

    public ResponseEntity<String> updateStoreDrugPrice(Map<String, String> requestMap) {
        if (validateNewDrug(requestMap)) {
            Optional<StoreDrugPrice> optional = getStoreDrugPriceFromMapAndFind(requestMap);
            if (optional.isPresent()) {
                storeDrugPriceDao.save(getStoreDrugPriceFromMap(requestMap));
                return ResponseEntity.ok("{\"message\":\"Store Drug Price Details Updated\"}");
            } else {
                return ResponseEntity.badRequest()
                        .body("{\"message\":\"Not able to found the drug in the database.\"}");
            }
        } else {
            return ResponseEntity.badRequest().body("{\"message\":\"Invalid Data.\"}");
        }
    }

    private Optional<StoreDrugPrice> getStoreDrugPriceFromMapAndFind(Map<String, String> requestMap) {
        return storeDrugPriceDao.findByStoreDrugPriceId(new StoreDrug(
                Integer.parseInt(requestMap.get("drug_id")),
                Integer.parseInt(requestMap.get("store_id"))));
    }

    public ResponseEntity<String> deleteStoreDrugPriceId(int drugId, int storeId) {
        try {
            if (drugId >= 0 && storeId >= 0) {
                storeDrugPriceDao.deleteById(new StoreDrug(drugId, storeId));
                return ResponseEntity.ok("{\"message\":\"Store Drug Price Details Deleted\"}");
            } else {
                return ResponseEntity.badRequest()
                        .body("{\"message\":\"Invalid Data store or drug ID\"}");
            }
        } catch (Exception ex) {
            ex.printStackTrace();
        }

        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body("{\"message\":\"Something went wrong in Drug Service Implementation.\"}");
    }

}
