package com.pharmaconnect.pharma.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.sql.Date;

import ch.qos.logback.core.subst.Token.Type;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "user")
public class User {

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;  // Use Integer instead of int for the ID

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String email;

    @Column(nullable = false)
    private String password;

   @Column(nullable = false)
    private String dateOfBirth;

    @Column(nullable = false)
    private String phone;  // Use Integer instead of int for the phone

    @Column(nullable = false)
    private String address;

    @Column(nullable = false)
    private String zipcode;
}