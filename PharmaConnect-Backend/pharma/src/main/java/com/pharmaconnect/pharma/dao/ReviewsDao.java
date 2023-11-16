package com.pharmaconnect.pharma.dao;

import com.pharmaconnect.pharma.entity.Reviews;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface ReviewsDao extends JpaRepository<Reviews,Integer> {
    
    // @Query("SELECT R FROM REVIEWS R WHERE R.STORE_ID = :storeId")
    // List<Reviews> findByStore(int storeId);

   // @Query(value = "SELECT * FROM REVIEWS WHERE STORE_ID = :storeId", nativeQuery = true)
   @Query("SELECT r FROM Reviews r WHERE r.storeId = :storeId")
    List<Reviews> findByStore(@Param("storeId") int storeId);
}
