package com.pharmaconnect.pharma.service;


import com.pharmaconnect.pharma.dto.UserDto;
import com.pharmaconnect.pharma.entity.User;

public interface UserService {

    User findByEmail(String email);
    void saveUser(UserDto userDto);
  
}