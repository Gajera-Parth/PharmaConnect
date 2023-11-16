package com.pharmaconnect.pharma.dao;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import com.pharmaconnect.pharma.entity.Purchases;

@Repository
public interface PurchasesDao extends JpaRepository<Purchases,Integer>{
    
    @Query("SELECT p FROM Purchases p WHERE p.store_id = :store_id")
    public List<Purchases> findByStore(int store_id);

}
