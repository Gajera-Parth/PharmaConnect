package com.pharmaconnect.pharma.entity;



import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@AllArgsConstructor
@Data
@Builder
public class StoreDetailsForSpecificDrug {

    
    private Long drugId;
    private Integer storeId; 
    private String store_name;
    private String email;
    private String registration_number;
    private Float unit_price;
    private Integer quantity;
    private String manager_name;
    private String phone;
    private String address;
    private String zipcode ;
   
    
}
