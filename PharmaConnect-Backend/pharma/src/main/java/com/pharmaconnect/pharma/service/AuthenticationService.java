package com.pharmaconnect.pharma.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import com.pharmaconnect.pharma.dao.StoreDao;
import com.pharmaconnect.pharma.dao.UserDao;
import com.pharmaconnect.pharma.entity.Store;
import com.pharmaconnect.pharma.entity.User;
import com.pharmaconnect.pharma.exceptions.UserRegistrationException;
import com.pharmaconnect.pharma.model.JwtAuthenticationResponseStore;
import com.pharmaconnect.pharma.model.JwtAuthenticationResponseUser;
import com.pharmaconnect.pharma.model.SignInStoreRequest;
import com.pharmaconnect.pharma.model.SignInUserRequest;
import com.pharmaconnect.pharma.model.SignUpStoreRequest;
import com.pharmaconnect.pharma.model.SignUpUserRequest;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AuthenticationService {

        @Autowired
        private  UserDao userRepository;

        @Autowired
        private  UserService userService;

        @Autowired
        private  StoreDao storeRepository;

        @Autowired
        private  StoreService storeService;

        @Autowired
        private  PasswordEncoder passwordEncoder;

        @Autowired
        private  JwtService jwtService;

        @Autowired
        private  AuthenticationManager authenticationManager;

        @Autowired
        DaoAuthenticationProvider authenticationProvider = new DaoAuthenticationProvider();
        public ResponseEntity<JwtAuthenticationResponseUser> signUpUser(SignUpUserRequest request) {
                authenticationProvider.setUserDetailsService(userService);
        
                if (containsNullValues(request)) {
                    return createBadRequestResponse("Null values found.");
                }
        
                if (userExists(request.getEmail())) {
                    return createExpectationFailedResponse("User already exists.");
                }
        
                User user = saveUser(request);
        
                String jwt = jwtService.generateToken(user);
        
                return ResponseEntity
                        .status(HttpStatus.OK)
                        .body(buildJwtAuthenticationResponseUser(jwt, user.getEmail()));
            }
        
            private boolean userExists(String email) {
                return userRepository.findByEmail(email).isPresent();
            }
        
            private User saveUser(SignUpUserRequest request) {
                User user = buildUserFromRequest(request);
                try {
                    return userService.save(user);
                } catch (DataIntegrityViolationException ex) {
                    throw new UserRegistrationException("Failed to register the user.");
                }
            }
        
            private JwtAuthenticationResponseUser buildJwtAuthenticationResponseUser(String jwt, String email) {
                return JwtAuthenticationResponseUser.builder()
                        .token(jwt)
                        .errorMessage(null)
                        .emailId(email)
                        .build();
            }
            
            private boolean containsNullValues(SignUpUserRequest request) {
                return isNullOrEmpty(request.getAddress())
                        || isNullOrEmpty(request.getEmail())
                        || isNullOrEmpty(request.getName())
                        || isNullOrEmpty(request.getPassword())
                        || isNullOrEmpty(request.getPhone())
                        || isNullOrEmpty(request.getZipcode())
                        || request.getCreatedAt() == null
                        || request.getUpdatedAt() == null
                        || request.getDate_Of_Birth() == null;
            }
            
            private boolean isNullOrEmpty(String value) {
                return value == null || value.isEmpty();
            }
            
            protected ResponseEntity<JwtAuthenticationResponseUser> createBadRequestResponse(String errorMessage) {
                JwtAuthenticationResponseUser response = JwtAuthenticationResponseUser.builder()
                        .token(null)
                        .errorMessage(errorMessage)
                        .build();
            
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
            }            
            
            protected ResponseEntity<JwtAuthenticationResponseUser> createExpectationFailedResponse(String errorMessage) {
                JwtAuthenticationResponseUser response = JwtAuthenticationResponseUser.builder()
                        .token(null)
                        .errorMessage(errorMessage)
                        .build();
            
                return ResponseEntity.status(HttpStatus.EXPECTATION_FAILED).body(response);
            }            
            
            private User buildUserFromRequest(SignUpUserRequest request) {
                return User.builder()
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
            }

            public JwtAuthenticationResponseUser signInUser(SignInUserRequest request) {
                authenticationProvider.setUserDetailsService(userService);
                authenticateUser(request.getEmail(), request.getPassword());
        
                User user = findUserByEmail(request.getEmail());
        
                JwtAuthenticationResponseUser responseBuilder = buildJwtAuthenticationResponse(user);
        
                return responseBuilder;
            }
        
            private void authenticateUser(String email, String password) {
                authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(email, password));
            }
        
            private User findUserByEmail(String email) {
                return userRepository.findByEmail(email)
                        .orElseThrow(() -> new IllegalArgumentException("Invalid email or password."));
            }
        
            private JwtAuthenticationResponseUser buildJwtAuthenticationResponse(User user) {
                String jwt = jwtService.generateToken(user);
        
                JwtAuthenticationResponseUser responseBuilder = new JwtAuthenticationResponseUser();
                responseBuilder.setToken(jwt);
                responseBuilder.setEmailId(user.getEmail());
                responseBuilder.setUserId(user.getUserId());
        
                return responseBuilder;
            }

            public JwtAuthenticationResponseStore signUpStore(SignUpStoreRequest request) {
                authenticationProvider.setUserDetailsService(storeService);
        
                Store store = buildStoreFromRequest(request);
                store = saveStore(store);
        
                String jwt = jwtService.generateToken(store);
        
                return buildJwtAuthenticationResponseStore(jwt, store.getStoreId());
            }
        
            private Store buildStoreFromRequest(SignUpStoreRequest request) {
                return Store.builder()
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
            }
        
            private Store saveStore(Store store) {
                return storeService.save(store);
            }
        
            private JwtAuthenticationResponseStore buildJwtAuthenticationResponseStore(String jwt, Long storeId) {
                return JwtAuthenticationResponseStore.builder().token(jwt).storeId(storeId).build();
            }

            public JwtAuthenticationResponseStore signInStore(SignInStoreRequest request) {
                authenticationProvider.setUserDetailsService(storeService);
                authenticateStore(request.getEmail(), request.getPassword());
        
                Store store = findStoreByEmail(request.getEmail());
        
                String jwt = jwtService.generateToken(store);
        
                return buildJwtAuthenticationResponseStore(jwt, store.getStoreId());
            }
        
            private void authenticateStore(String email, String password) {
                authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(email, password));
            }
        
            private Store findStoreByEmail(String email) {
                return storeRepository.findByEmail(email)
                        .orElseThrow(() -> new IllegalArgumentException("Invalid email or password."));
            }

}