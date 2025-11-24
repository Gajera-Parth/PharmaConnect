package com.pharmaconnect.pharma.entity;

import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

public class StoreDrugPriceTest {

    private StoreDrugPrice storeDrugPrice;

    @BeforeEach
    void setUp() {
        StoreDrug storeDrug = StoreDrug.builder()
                .drugId(5)
                .storeId(15)
                .build();

        storeDrugPrice = StoreDrugPrice.builder()
                .storeDrugPriceId(storeDrug)
                .code("AEV340")
                .unit_price(15.75f)
                .quantity(3)
                .build();
    }

    @Test
    void testGettersAndSetters() {
        StoreDrug storeDrug = StoreDrug.builder()
                .drugId(5)
                .storeId(15)
                .build();
        String code = "AEV340";
        float unit_price = 15.75f;
        int quantity = 3;

        // Ensure getters and setters work as expected
        assertEquals(storeDrug, storeDrugPrice.getStoreDrugPriceId());
        assertEquals(code, storeDrugPrice.getCode());
        assertEquals(unit_price, storeDrugPrice.getUnit_price());
        assertEquals(quantity, storeDrugPrice.getQuantity());

        // Test setters
        storeDrugPrice.setStoreDrugPriceId(storeDrug);
        assertEquals(storeDrug, storeDrugPrice.getStoreDrugPriceId());

        storeDrugPrice.setCode("VBN390");
        assertEquals("VBN390", storeDrugPrice.getCode());

        storeDrugPrice.setUnit_price(15.75f);
        assertEquals(15.75f, storeDrugPrice.getUnit_price());

        storeDrugPrice.setQuantity(3);
        assertEquals(3, storeDrugPrice.getQuantity());
    }

}

