package com.pharmaconnect.pharma.dao;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.pharmaconnect.pharma.entity.Store;
import com.pharmaconnect.pharma.entity.StoreDrug;
import com.pharmaconnect.pharma.entity.StoreDrugPrice;

import java.util.List;


public interface StoreDao extends JpaRepository<Store,Long> {
     Optional <Store> findByEmail(String email);
     Store findByStoreId(Long storeId);
     
}
