package com.pharmaconnect.pharma.service.serviceImpl;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.pharmaconnect.pharma.dao.PurchasesDao;
import com.pharmaconnect.pharma.dao.UserDao;
import com.pharmaconnect.pharma.entity.PurchaseDetailsforStore;
import com.pharmaconnect.pharma.entity.Purchases;
import com.pharmaconnect.pharma.entity.User;
import com.pharmaconnect.pharma.service.PurchaseService;

@Service
public class PurchasesServiceImpl implements PurchaseService{

    @Autowired
    PurchasesDao purchasesDao;

    @Autowired
    private UserDao userRepository;


    @Override
    public List<PurchaseDetailsforStore> getStorePurchasesById(int store_id) {
       
        try {    
        
           PurchaseDetailsforStore purchasedetails = new PurchaseDetailsforStore();   
            List<Purchases> purchases = purchasesDao.findByStore(store_id);
            List<PurchaseDetailsforStore> purchasedetailsstore=new ArrayList<>();

            if(purchases.get(store_id).getStore_id() == null )
            {   
        
                return null;
            }
            else{
           
                for(Purchases pr : purchases)
                {
                    
                    Long user_id = (long) pr.getUser_id();

                    Optional<User> userDetails = userRepository.findById(user_id);
                    String name  = userDetails.get().getName();
                    
                    purchasedetails.setUsername(name);
                    purchasedetails.setDrug_code(pr.getDrug_code());
                    purchasedetails.setDrug_name(pr.getDrug_name());

                    purchasedetailsstore.add( new PurchaseDetailsforStore(pr.getPurchase_id(),pr.getDrug_code(),pr.getDrug_name(), pr.getCompany_name(), store_id, pr.getPrice(), 
                    pr.getTotal_amount(),pr.getStore_id(), pr.getUser_id(),
                    pr.getPurchase_date(),name));

                }

                return purchasedetailsstore;
            }   
        } catch (Exception e) {

            e.printStackTrace();

        }

        return null;
    }
    

}