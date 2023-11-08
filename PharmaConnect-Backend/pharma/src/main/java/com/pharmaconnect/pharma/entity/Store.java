package com.pharmaconnect.pharma.entity;

import java.sql.Date;
import java.time.LocalDateTime;
import java.util.Collection;
import java.util.List;

import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;




@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@ToString
@Builder
@Table(name = "STORE")
public class Store implements UserDetails {
    

     private static final long serialVersionUID = 1L;
     //private static String ROLE=null;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name="store_id")
    private Long storeId;  

    @Column(name="store_name", nullable = false)
    private String store_name;

    @Column(name="email",nullable = false, unique = true)
    private String email;

    @Column(name="password",nullable = false)
    private String password;

   @Column(name="manager_name",nullable = false)
    private String manager_name;

    @Column(name="phone",nullable = false)
    private String phone;

    @Column(name="address",nullable = false)
    private String address;

    @Column(name="zipcode",nullable = false)
    private String zipcode;

    @Column(name="registration_number",nullable = false)
    private String registration_number;

    @Column(name="createdAt",nullable = false)
    private LocalDateTime createdAt;

    @Column(name="updatedAt",nullable = false)
    private LocalDateTime updatedAt;




    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        com.pharmaconnect.pharma.entity.User.ROLE="ROLE_ADMIN";
        return List.of(new SimpleGrantedAuthority("ROLE_ADMIN"));
    }

    @Override
    public String getPassword() {
        return password;
    }

    @Override
    public String getUsername() {
        return email;
    }

    @Override
    public boolean isAccountNonExpired() {
        return true;
    }

    @Override
    public boolean isAccountNonLocked() {
        return true;
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }

    @Override
    public boolean isEnabled() {
        return true;
    }

   
    
}
