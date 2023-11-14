package com.pharmaconnect.pharma.dao;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.pharmaconnect.pharma.entity.Bookings;

@Repository
public interface BookingsDao extends JpaRepository<Bookings,Integer>{
    

    @Query("SELECT b FROM Bookings b WHERE b.user_id = :id")
    List<Bookings> findByUser(int id);
}
