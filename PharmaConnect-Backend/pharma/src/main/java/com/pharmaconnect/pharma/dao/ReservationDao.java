package com.pharmaconnect.pharma.dao;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.pharmaconnect.pharma.entity.Reservation;

@Repository
public interface ReservationDao extends JpaRepository<Reservation, Integer> {
   // List<Reservation> findByStatusAndLockAcquiredTimeBefore(String status, LocalDateTime time, Integer reservationId);
   Reservation findByReservationId(Integer reservationId);
   List<Reservation> findByUserEmail(String userEmail);
   List<Reservation> findByStoreId(Long storeId);

    @Query("SELECT r FROM Reservation r WHERE r.status = 'Hold' AND r.releaseTime < :currentTime")
    List<Reservation> findReservationsToRelease(@Param("currentTime") LocalDateTime currentTime);

    
    
}
