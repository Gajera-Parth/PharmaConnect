package com.pharmaconnect.pharma.entity;

import java.sql.Date;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@AllArgsConstructor
@Data
@Builder
@NoArgsConstructor
public class PurchaseDetailsforStore {

    private Integer purchase_id;
    private String drug_code;
    private String drug_name;
    private String company_name;
    private Integer quantity;
    private Float price;
    private Integer total_amount;
    private Integer store_id;
    private Integer user_id;
    private Date purchase_date;
    private String username;
    
}
