package com.pharmaconnect.pharma.utils;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
 
// Annotations
@Data
@AllArgsConstructor
@NoArgsConstructor
 
// Class
public class EmailDetails {
 
    // Class data members
    private String recipient;
    private String msgBody;
    private String subject;
    private String attachment;
    private String name;
    private String address;
    private String dateOfBirth;
    private String gender;
    private String phone;
    private String age;
    private Boolean donatedPreviously;
}