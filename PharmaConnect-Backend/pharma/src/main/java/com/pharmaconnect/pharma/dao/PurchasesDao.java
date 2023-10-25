package com.pharmaconnect.pharma.dao;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
//import com.pharmaconnect.pharma.entity.Drugs;
import com.pharmaconnect.pharma.entity.Purchases;

@Repository
public interface PurchasesDao extends JpaRepository<Purchases,Integer>{
    
}
