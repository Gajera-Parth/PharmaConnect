package com.pharmaconnect.pharma.entity;

import java.io.Serializable;
import java.sql.Date;

import javax.xml.bind.annotation.XmlRootElement;
import org.hibernate.annotations.DynamicInsert;
import org.hibernate.annotations.DynamicUpdate;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import lombok.Builder;
import lombok.Data;

import jakarta.persistence.Column;
// import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
// import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
// import lombok.Builder;
// import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@DynamicInsert
@DynamicUpdate
@Table(name="PURCHASES")
@XmlRootElement(name="PURCHASES")
@JsonIgnoreProperties(value={"hibernateLazyInitializer","handler"})
@AllArgsConstructor
@NoArgsConstructor
@Data
@Builder

public class Purchases implements Serializable {

    private static final long serialVersionUID = 1L;
 
    @Id
    @GeneratedValue(strategy=GenerationType.IDENTITY)
    @Column(name="Purchase_id")
    private Integer purchase_id;

    @Column(name="code")
    private String drug_code;

    @Column(name="drug_name")
    private String drug_name;

    @Column(name="company_name")
    private String company_name;

    @Column(name="quantity")
    private Integer quantity;

    @Column(name="price")
    private Float price;

    @Column(name="Total_Amount")
    private Integer total_amount;

    @Column(name="Store_id")
    private Integer store_id;
    
    @Column(name="user_id")
    private Integer user_id;

    @Column(name="purchase_date")
    private Date purchase_date;

  
}
