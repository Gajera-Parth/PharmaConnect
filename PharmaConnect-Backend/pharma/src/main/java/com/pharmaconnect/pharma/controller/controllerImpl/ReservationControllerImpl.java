package com.pharmaconnect.pharma.controller.controllerImpl;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.pharmaconnect.pharma.controller.ReservationController;
import com.pharmaconnect.pharma.service.ReservationService;


@RestController
public class ReservationControllerImpl implements ReservationController {

     @Autowired
    private ReservationService reservationService;

    @Override
    public ResponseEntity<String> reserveMedicine(@RequestBody(required = true) Map<String, String> requestMap) {
        return reservationService.reserveMedicine(requestMap);
        
    }

    @Override
    public ResponseEntity<String> purchaseMedicine(@RequestBody(required = true) Map<String, String> requestMap) {
        return reservationService.purchaseMedicine(requestMap);
        
    }

    @Override
    public ResponseEntity<String> findUserReservations(@PathVariable String userEmail){
        return reservationService.findUserReservations(userEmail);
    }

    @Override
    public ResponseEntity<String> findStoreReservations(@PathVariable Long storeId){
        return reservationService.findStoreReservations(storeId);
    }

    // @Override
    // public ResponseEntity<String> startLockReleaseService() {
    //     reservationService.continuouslyCheckLocksAndRelease();
    //     return ResponseEntity.ok("Lock release service started.");
    // }
    
}
