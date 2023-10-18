package com.pharmaconnect.pharma.config;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import java.time.LocalDateTime;

import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import com.pharmaconnect.pharma.dao.UserDao;
import com.pharmaconnect.pharma.entity.Role;
import com.pharmaconnect.pharma.entity.User;
import com.pharmaconnect.pharma.service.UserService;

@Component
@RequiredArgsConstructor
@Slf4j
public class SeedDataConfig implements CommandLineRunner {

    private final UserDao userRepository;
    private final PasswordEncoder passwordEncoder;
    private final UserService userService;

    @Override
    public void run(String... args) throws Exception {
        
      if (userRepository.count() == 0) {

        User admin = User
                      .builder()
                      .name("admin")
                      .address("Brunswick Street Halifax")
                      .email("admin@admin.com")
                      .password(passwordEncoder.encode("password"))
                      .phone(Integer.parseInt("78277"))
                      .updatedAt(LocalDateTime.parse("2023-03-27T10:15:30"))
                      .createdAt(LocalDateTime.parse("2019-03-27T10:15:30"))
                      .zipcode("B3K 2Z2")
                      .date_Of_Birth(java.sql.Date.valueOf("2022-09-12"))
                      .role(Role.ROLE_ADMIN)
                      .build();

        userService.save(admin);
        log.debug("created ADMIN user - {}", admin);
      }
    }

}