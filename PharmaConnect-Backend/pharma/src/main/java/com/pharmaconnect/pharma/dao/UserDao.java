package com.pharmaconnect.pharma.dao;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import com.pharmaconnect.pharma.entity.User;


public interface UserDao extends JpaRepository<User,Long> {
    Optional <User> findByEmail(String email);
}
