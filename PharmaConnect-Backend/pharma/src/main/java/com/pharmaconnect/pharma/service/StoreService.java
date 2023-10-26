package com.pharmaconnect.pharma.service;

import java.time.LocalDateTime;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import com.pharmaconnect.pharma.dao.StoreDao;
import com.pharmaconnect.pharma.entity.Store;


import lombok.RequiredArgsConstructor;


@Service
@RequiredArgsConstructor
public class StoreService implements UserDetailsService{


    private final StoreDao storeRepository;

    // public UserDetailsService userDetailsService() {
    //   return new UserDetailsService() {
    //         @Override
    //         public UserDetails loadUserByUsername(String username) {
    //             return storeRepository.findByEmail(username)
    //                     .orElseThrow(() -> new UsernameNotFoundException("Store not found"));
    //         }
    //     };
    // }


    public Store save(Store newStore) {
        if (newStore.getStore_id() == null) {
        newStore.setCreatedAt(LocalDateTime.now());
        }

        newStore.setUpdatedAt(LocalDateTime.now());
        return storeRepository.save(newStore);
  }


    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
         return storeRepository.findByEmail(username)
                        .orElseThrow(() -> new UsernameNotFoundException("Store not found"));
    }  
}
