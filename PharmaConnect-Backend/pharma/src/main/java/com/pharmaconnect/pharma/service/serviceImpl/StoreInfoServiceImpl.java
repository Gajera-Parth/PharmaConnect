package com.pharmaconnect.pharma.service.serviceImpl;

import java.util.ArrayList;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.pharmaconnect.pharma.dao.DrugsDao;
import com.pharmaconnect.pharma.dao.StoreDao;
import com.pharmaconnect.pharma.dao.StoreDrugPriceDao;
import com.pharmaconnect.pharma.entity.DrugDetailsForSpecificStore;
import com.pharmaconnect.pharma.entity.Drugs;
import com.pharmaconnect.pharma.entity.StoreDetailsForSpecificDrug;
import com.pharmaconnect.pharma.entity.Store;
import com.pharmaconnect.pharma.entity.StoreDrugPrice;
import com.pharmaconnect.pharma.service.StoreInfoService;

@Service
public class StoreInfoServiceImpl implements StoreInfoService {

    @Autowired
    StoreDao storeDao;

    @Autowired
    StoreDrugPriceDao storeDrugPriceDao;
    
    @Autowired
    DrugsDao drugsDao;

    @Override
    public Store findByStoreId(Long storeId) {
        Store store=null;
        try{
             return storeDao.findByStoreId(storeId); 
        }catch(Exception e){
            e.printStackTrace();
        }
       return store;
           
    }

    
    @Override
    public List<DrugDetailsForSpecificStore> findStoreSpecificDrugDetails(Long storeId) {
      
        List<DrugDetailsForSpecificStore> drugDetailsForSpecificStore=new ArrayList<DrugDetailsForSpecificStore>();
        // List<Drugs> drugs=new ArrayList<Drugs>();
        List<StoreDrugPrice> storeDrugPrices = storeDrugPriceDao.findAll();

        for (StoreDrugPrice storeDrugPrice : storeDrugPrices) {
            if (storeDrugPrice.getStoreDrugPriceId().getStoreId().longValue()==storeId) {
                // Access the StoreDrug entity and perform operations
                Drugs drug=new Drugs();
                Integer drugId = storeDrugPrice.getStoreDrugPriceId().getDrugId();
                Integer quantity=storeDrugPrice.getQuantity();
                drug=drugsDao.findByDrugId(drugId);
                drugDetailsForSpecificStore.add(new DrugDetailsForSpecificStore(drugId, drug.getDrug_name(), drug.getCode(), storeDrugPrice.getUnit_price(), drug.getCompany_name(), drug.getProduction_date(), drug.getExpiration_date(), drug.getPrescription(), drug.getDescription(), quantity));
                //drugsforSpecificStore.add(drugId);             
            }
        }

        return drugDetailsForSpecificStore;

    }


    @Override
    public List<StoreDetailsForSpecificDrug> findDrugsSpecificStores(Long drugId) {

        List<StoreDrugPrice> storeDrugPrices = storeDrugPriceDao.findAll();
        List<StoreDetailsForSpecificDrug> storeDetailsForSpecificDrug=new ArrayList<>();
        for (StoreDrugPrice storeDrugPrice : storeDrugPrices) {
            if (storeDrugPrice.getStoreDrugPriceId().getDrugId().longValue()==drugId) {
                Store store=new Store();
                // Access the StoreDrug entity and perform operations
                Integer storeId = storeDrugPrice.getStoreDrugPriceId().getStoreId();
                Float unit_price=storeDrugPrice.getUnit_price();
                Integer quantity=storeDrugPrice.getQuantity();
                store=storeDao.findByStoreId(storeId.longValue());
                storeDetailsForSpecificDrug.add(new StoreDetailsForSpecificDrug(storeDrugPrice.getStoreDrugPriceId().getDrugId().longValue(), storeId,store.getStore_name(),store.getEmail(),store.getRegistration_number() ,unit_price, quantity, store.getManager_name(), store.getPhone(), store.getAddress(), store.getZipcode()));    
                
            }
        }
    
        // for (Integer store : storeForSpecificDrugs) {
        //     stores.add(storeDao.findByStoreId(store.longValue()));        
        // } 
        return storeDetailsForSpecificDrug;
    }
}
