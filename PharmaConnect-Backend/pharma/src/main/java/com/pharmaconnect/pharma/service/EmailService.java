package com.pharmaconnect.pharma.service;

import com.pharmaconnect.pharma.utils.EmailDetails;

// Importing required classes
 
// Interface
public interface EmailService {
 
    // Method
    // To send a simple email
    String sendHtmlMail(EmailDetails details);
 

}