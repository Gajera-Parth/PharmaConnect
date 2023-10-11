package com.pharmaconnect.pharma.service.impl;

import java.sql.Date;
import java.util.Calendar;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.thymeleaf.util.DateUtils;

import com.pharmaconnect.pharma.dto.UserDto;
import com.pharmaconnect.pharma.entity.User;
import com.pharmaconnect.pharma.repository.UserRepository;
import com.pharmaconnect.pharma.service.UserService;


@Service
public class UserServiceImpl implements UserService {

    private UserRepository userRepository;
    private PasswordEncoder passwordEncoder;

    public UserServiceImpl(UserRepository userRepository,PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void saveUser(UserDto userDto) {
        User user = new User();
        user.setName(userDto.getName());
        user.setEmail(userDto.getEmail());
        user.setAddress(userDto.getAddress());       
        user.setDateOfBirth(userDto.getDateOfBirth());
        user.setPhone(userDto.getPhone());
        user.setId(userDto.getId());
        user.setZipcode(userDto.getZipcode());
        //encrypt the password once we integrate spring security
        //user.setPassword(userDto.getPassword());
        user.setPassword(passwordEncoder.encode(userDto.getPassword()));
        System.out.print("Unnati ::::::::"+user.getName()+"   "+user.getEmail()+"    "+user.getPassword());
        userRepository.save(user);
    }

    @Override
    public User findByEmail(String email) {
        System.out.print("findByEmail"+ email);
        return userRepository.findByEmail(email);
    }

    // @Override
    // public List<UserDto> findAllUsers() {
    //     List<User> users = userRepository.findAll();
    //     return users.stream().map((user) -> convertEntityToDto(user))
    //             .collect(Collectors.toList());
    // }

    // private UserDto convertEntityToDto(User user){
    //     UserDto userDto = new UserDto();
    //     String[] name = user.getName().split(" ");
    //     userDto.setFirstName(name[0]);
    //     userDto.setLastName(name[1]);
    //     userDto.setEmail(user.getEmail());
    //     return userDto;
    // }

  
}
