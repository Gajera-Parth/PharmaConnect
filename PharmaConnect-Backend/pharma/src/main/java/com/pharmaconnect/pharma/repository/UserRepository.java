package com.pharmaconnect.pharma.repository;


import org.springframework.data.jpa.repository.JpaRepository;

import com.pharmaconnect.pharma.entity.User;

public interface UserRepository extends JpaRepository<User, Long> {
    User findByEmail(String email);
}
