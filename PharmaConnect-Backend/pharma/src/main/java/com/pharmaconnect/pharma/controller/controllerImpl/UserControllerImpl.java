package com.pharmaconnect.pharma.controller.controllerImpl;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RestController;

import com.pharmaconnect.pharma.controller.UserController;
import com.pharmaconnect.pharma.dao.UserDao;
import com.pharmaconnect.pharma.entity.User;
import com.pharmaconnect.pharma.service.UserService;

@RestController
public class UserControllerImpl implements UserController{


    @Autowired
    UserService userService;

    @Autowired
    private  UserDao userRepository;

    @Override
    public User findUserByEmail(Map<String, String> requestMap) {
      try{
         var user= userRepository.findByEmail(requestMap.get("emailID"));
         if(user.isPresent()){
            return user.get();
         }
      } catch(Exception e){
         e.printStackTrace();
      }    
       return null;
    }
    
}
