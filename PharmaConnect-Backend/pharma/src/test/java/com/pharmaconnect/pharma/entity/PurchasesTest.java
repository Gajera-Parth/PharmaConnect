package com.pharmaconnect.pharma.entity;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.sql.Date;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

public class PurchasesTest {

    private Purchases purchases;

    @BeforeEach
    void setUp() {
        purchases = Purchases.builder()
                .purchase_id(12)
                .drug_code("QDY089")
                .drug_name("PainAway")
                .company_name("Health Solutions Inc.")
                .quantity(3)
                .price(29.99f)
                .total_amount(89)
                .store_id(10)
                .user_id(2)
                .purchase_date(Date.valueOf("2023-10-28"))
                .build();
    }

    @Test
    void testGettersAndSetters() {
        int purchaseId = 12;
        String drugCode = "QDY089";
        String drugName = "PainAway";
        String companyName = "Health Solutions Inc.";
        int quantity = 3;
        float price = 29.99f;
        int totalAmount = 89;
        int storeId = 10;
        int userId = 2;
        Date purchaseDate = Date.valueOf("2023-10-28");

        // Ensure getters and setters work as expected
        assertEquals(purchaseId, purchases.getPurchase_id());
        assertEquals(drugCode, purchases.getDrug_code());
        assertEquals(drugName, purchases.getDrug_name());
        assertEquals(companyName, purchases.getCompany_name());
        assertEquals(quantity, purchases.getQuantity());
        assertEquals(price, purchases.getPrice());
        assertEquals(totalAmount, purchases.getTotal_amount());
        assertEquals(storeId, purchases.getStore_id());
        assertEquals(userId, purchases.getUser_id());
        assertEquals(purchaseDate, purchases.getPurchase_date());

        // Test setters
        purchases.setPurchase_id(2);
        assertEquals(2, purchases.getPurchase_id());

    }

}

