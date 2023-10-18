package com.pharmaconnect.pharma.service;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.pharmaconnect.pharma.dao.UserDao;
import com.pharmaconnect.pharma.dto.JwtAuthenticationResponse;
import com.pharmaconnect.pharma.dto.SignInRequest;
import com.pharmaconnect.pharma.dto.SignUpRequest;
import com.pharmaconnect.pharma.entity.Role;
import com.pharmaconnect.pharma.entity.User;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AuthenticationService {
    

  private final UserDao userRepository;
  private final UserService userService;
  private final PasswordEncoder passwordEncoder;
  private final JwtService jwtService;
  private final AuthenticationManager authenticationManager;


  public JwtAuthenticationResponse signup(SignUpRequest request) {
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
                .role(Role.ROLE_USER)
                .build();

    user = userService.save(user);
    var jwt = jwtService.generateToken(user);
    return JwtAuthenticationResponse.builder().token(jwt).build();
}



  public JwtAuthenticationResponse signin(SignInRequest request) {
      authenticationManager.authenticate(
              new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword()));
      var user = userRepository.findByEmail(request.getEmail())
              .orElseThrow(() -> new IllegalArgumentException("Invalid email or password."));
      var jwt = jwtService.generateToken(user);
      return JwtAuthenticationResponse.builder().token(jwt).build();
  }



}
