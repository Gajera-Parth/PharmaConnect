package com.pharmaconnect.pharma.entity;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.sql.Date;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

public class DrugsTest {

    private Drugs drugs;

    @BeforeEach
    void setUp() {
        drugs = Drugs.builder()
                .drugId(1)
                .drug_name("Paracetamol")
                .code("BSU463")
                .unit_price(5.0f)
                .company_name("Zydus Cadila Healthcare Ltd")
                .production_date(Date.valueOf("2021-05-25"))
                .expiration_date(Date.valueOf("2023-01-26"))
                .prescription(true)
                .description("Painkiller")
                .build();
    }

    @Test
    void testGettersAndSetters() {
        int drugId = 1;
        String drugName = "Paracetamol";
        String code = "BSU463";
        float unitPrice = 5.0f;
        String companyName = "Zydus Cadila Healthcare Ltd";
        Date productionDate = Date.valueOf("2021-05-25");
        Date expirationDate = Date.valueOf("2023-01-26");
        //boolean prescription = true;
        String description = "Painkiller";

        // Ensure getters and setters work as expected
        assertEquals(drugId, drugs.getDrugId());
        assertEquals(drugName, drugs.getDrug_name());
        assertEquals(code, drugs.getCode());
        assertEquals(unitPrice, drugs.getUnit_price());
        assertEquals(companyName, drugs.getCompany_name());
        assertEquals(productionDate, drugs.getProduction_date());
        assertEquals(expirationDate, drugs.getExpiration_date());
        assertTrue(drugs.getPrescription());
        assertEquals(description, drugs.getDescription());
        assertEquals(description, drugs.getDescription());

        // Test setters
        drugs.setDrugId(2);
        assertEquals(2, drugs.getDrugId());

    }

}
