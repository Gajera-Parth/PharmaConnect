package com.pharmaconnect.pharma.service.serviceImpl;

import java.util.ArrayList;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.pharmaconnect.pharma.dao.DrugsDao;
import com.pharmaconnect.pharma.dao.StoreDao;
import com.pharmaconnect.pharma.dao.StoreDrugPriceDao;
import com.pharmaconnect.pharma.entity.Drugs;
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
    public List<Drugs> findStoreSpecificDrugDetails(Long storeId) {
      
        List<Integer> drugsforSpecificStore=new ArrayList<>();       
        List<Drugs> drugs=new ArrayList<Drugs>();
        List<StoreDrugPrice> storeDrugPrices = storeDrugPriceDao.findAll();

        for (StoreDrugPrice storeDrugPrice : storeDrugPrices) {
            if (storeDrugPrice.getStoreDrugPriceId().getStoreId().longValue()==storeId) {
                // Access the StoreDrug entity and perform operations
                Integer drugId = storeDrugPrice.getStoreDrugPriceId().getDrugId();
                drugsforSpecificStore.add(drugId);             
            }
        }
    
        for (Integer drug : drugsforSpecificStore) {
            drugs.add(drugsDao.findByDrugId(drug));        
        } 

        return drugs;

    }


    @Override
    public List<Store> findDrugsSpecificStores(Long drugId) {

        List<Integer> storeForSpecificDrugs=new ArrayList<>();       
        List<Store> stores=new ArrayList<Store>();
        List<StoreDrugPrice> storeDrugPrices = storeDrugPriceDao.findAll();

        for (StoreDrugPrice storeDrugPrice : storeDrugPrices) {
            if (storeDrugPrice.getStoreDrugPriceId().getDrugId().longValue()==drugId) {
                // Access the StoreDrug entity and perform operations
                Integer storeId = storeDrugPrice.getStoreDrugPriceId().getStoreId();
                storeForSpecificDrugs.add(storeId);             
            }
        }
    
        for (Integer store : storeForSpecificDrugs) {
            stores.add(storeDao.findByStoreId(store.longValue()));        
        } 
        return stores;
    }
}
