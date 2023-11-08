package com.pharmaconnect.pharma.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.pharmaconnect.pharma.dao.UserDao;
import com.pharmaconnect.pharma.dao.StoreDao;
import com.pharmaconnect.pharma.dto.JwtAuthenticationResponse;
import com.pharmaconnect.pharma.dto.SignInStoreRequest;
import com.pharmaconnect.pharma.dto.SignInUserRequest;
import com.pharmaconnect.pharma.dto.SignUpStoreRequest;
import com.pharmaconnect.pharma.dto.SignUpUserRequest;
import com.pharmaconnect.pharma.entity.Role;
import com.pharmaconnect.pharma.entity.Store;
import com.pharmaconnect.pharma.entity.User;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AuthenticationService {
    

  private final UserDao userRepository;
  private final UserService userService;
  private final StoreDao storeRepository;
  private final StoreService storeService;
  private final PasswordEncoder passwordEncoder;
  private final JwtService jwtService;
  private final AuthenticationManager authenticationManager;

  @Autowired
 DaoAuthenticationProvider authenticationProvider =new DaoAuthenticationProvider();

  public JwtAuthenticationResponse signUpUser(SignUpUserRequest request) {
        authenticationProvider.setUserDetailsService(userService);
        
    var user = User
                .builder()
                .name(request.getName())
                .address(request.getAddress())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .phone(request.getPhone())
                .zipcode(request.getZipcode())
                .date_Of_Birth(request.getDate_Of_Birth())
                .createdAt(request.getCreatedAt())
                .updatedAt(request.getUpdatedAt())
                .build();

    user = userService.save(user);
    var jwt = jwtService.generateToken(user);
    return JwtAuthenticationResponse.builder().token(jwt).build();
}



  public JwtAuthenticationResponse signInUser(SignInUserRequest request) {
  
        authenticationProvider.setUserDetailsService(userService);
      authenticationManager.authenticate(
              new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword()));
      var user = userRepository.findByEmail(request.getEmail())
              .orElseThrow(() -> new IllegalArgumentException("Invalid email or password."));
      var jwt = jwtService.generateToken(user);
      return JwtAuthenticationResponse.builder().token(jwt).emailId(user.getEmail()).build();
  }


 public JwtAuthenticationResponse signUpStore(SignUpStoreRequest request) {
      authenticationProvider.setUserDetailsService(storeService);
       var store = Store
                .builder()
                .store_name(request.getStore_name())
                .manager_name(request.getManager_name())           
                .address(request.getAddress())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .phone(request.getPhone())
                .zipcode(request.getZipcode())
                .registration_number(request.getRegistration_number())
                .createdAt(request.getCreatedAt())
                .updatedAt(request.getUpdatedAt())
                .build();

    store = storeService.save(store);
    var jwt = jwtService.generateToken(store);
    return JwtAuthenticationResponse.builder().token(jwt).build();
}


public JwtAuthenticationResponse signInStore(SignInStoreRequest request) {
       authenticationProvider.setUserDetailsService(storeService);
      authenticationManager.authenticate(
              new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword()));
      var store = storeRepository.findByEmail(request.getEmail())
              .orElseThrow(() -> new IllegalArgumentException("Invalid email or password."));
      var jwt = jwtService.generateToken(store);
      return JwtAuthenticationResponse.builder().token(jwt).storeId(store.getStoreId()).build();
  }

}
