package com.pharmaconnect.pharma.dao;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.pharmaconnect.pharma.entity.Store;

public interface StoreDao extends JpaRepository<Store,Long> {
     Optional <Store> findByEmail(String email);
}
