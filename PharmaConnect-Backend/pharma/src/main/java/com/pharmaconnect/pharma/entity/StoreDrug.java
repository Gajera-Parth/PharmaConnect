package com.pharmaconnect.pharma.entity;

import java.io.Serializable;

import org.springframework.stereotype.Component;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@AllArgsConstructor
@Embeddable
@Data
@NoArgsConstructor
@Builder
@Component
public class StoreDrug implements Serializable {

    @Column(name = "drug_id")
    private Integer drug_id;
    @Column(name = "store_id")
    private Integer store_id; 
}
