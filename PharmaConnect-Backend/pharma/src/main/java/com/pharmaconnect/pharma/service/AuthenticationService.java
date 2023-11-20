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

        private final UserDao userRepository;
        private final UserService userService;
        private final StoreDao storeRepository;
        private final StoreService storeService;
        private final PasswordEncoder passwordEncoder;
        private final JwtService jwtService;
        private final AuthenticationManager authenticationManager;

        @Autowired
        DaoAuthenticationProvider authenticationProvider = new DaoAuthenticationProvider();
        public ResponseEntity<JwtAuthenticationResponseUser> signUpUser(SignUpUserRequest request) {
                authenticationProvider.setUserDetailsService(userService);
            
                if (containsNullValues(request)) {
                    return createBadRequestResponse("Null values found.");
                }
            
                if (userRepository.findByEmail(request.getEmail()).isPresent()) {
                    return createExpectationFailedResponse("User already exists.");
                }
            
                User user = buildUserFromRequest(request);
            
                try {
                    user = userService.save(user);
                } catch (DataIntegrityViolationException ex) {
                    throw new UserRegistrationException("Failed to register the user.");
                }
            
                String jwt = jwtService.generateToken(user);
            
                return ResponseEntity
                        .status(HttpStatus.OK)
                        .body(
                                JwtAuthenticationResponseUser.builder()
                                        .token(jwt)
                                        .errorMessage(null)
                                        .emailId(user.getEmail())
                                        .build()
                );
            }
            
            private boolean containsNullValues(SignUpUserRequest request) {
                return request.getAddress() == null || request.getAddress().isEmpty() ||
                        request.getEmail() == null || request.getEmail().isEmpty() ||
                        request.getName() == null || request.getName().isEmpty() ||
                        request.getPassword() == null || request.getPassword().isEmpty() ||
                        request.getPhone() == null || request.getPhone().isEmpty() ||
                        request.getZipcode() == null || request.getZipcode().isEmpty() ||
                        request.getCreatedAt() == null ||
                        request.getUpdatedAt() == null ||
                        request.getDate_Of_Birth() == null;
            }
            
            private ResponseEntity<JwtAuthenticationResponseUser> createBadRequestResponse(String errorMessage) {
                return ResponseEntity
                        .status(HttpStatus.BAD_REQUEST)
                        .body(JwtAuthenticationResponseUser.builder()
                                .token(null)
                                .errorMessage(errorMessage)
                                .build());
            }
            
            private ResponseEntity<JwtAuthenticationResponseUser> createExpectationFailedResponse(String errorMessage) {
                return ResponseEntity
                        .status(HttpStatus.EXPECTATION_FAILED)
                        .body(JwtAuthenticationResponseUser.builder()
                                .token(null)
                                .errorMessage(errorMessage)
                                .build());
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
                authenticationManager.authenticate(
                                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword()));
                var user = userRepository.findByEmail(request.getEmail())
                                .orElseThrow(() -> new IllegalArgumentException("Invalid email or password."));
                var jwt = jwtService.generateToken(user);

                JwtAuthenticationResponseUser responseBuilder=new JwtAuthenticationResponseUser() ;
                responseBuilder.setToken(jwt);
                responseBuilder.setEmailId(user.getEmail());
                responseBuilder.setUserId(user.getUserId());

                return responseBuilder;
                
        }

        public JwtAuthenticationResponseStore signUpStore(SignUpStoreRequest request) {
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
                return JwtAuthenticationResponseStore.builder().token(jwt).storeId(store.getStoreId()).build();
        }

        public JwtAuthenticationResponseStore signInStore(SignInStoreRequest request) {
                authenticationProvider.setUserDetailsService(storeService);
                authenticationManager.authenticate(
                                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword()));
                var store = storeRepository.findByEmail(request.getEmail())
                                .orElseThrow(() -> new IllegalArgumentException("Invalid email or password."));
                var jwt = jwtService.generateToken(store);
                return JwtAuthenticationResponseStore.builder().token(jwt).storeId(store.getStoreId()).build();
        }

}
