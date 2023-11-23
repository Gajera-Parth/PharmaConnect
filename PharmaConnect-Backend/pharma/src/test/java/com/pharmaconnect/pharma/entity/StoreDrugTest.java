package com.pharmaconnect.pharma.entity;

import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

public class StoreDrugTest {

    private StoreDrug storeDrug;

    @BeforeEach
    void setUp() {
        storeDrug = StoreDrug.builder()
                .drugId(5)
                .storeId(10)
                .build();
    }

    @Test
    void testGettersAndSetters() {
        int drugId = 5;
        int storeId = 10;

        // Ensure getters and setters work as expected
        assertEquals(drugId, storeDrug.getDrugId());
        assertEquals(storeId, storeDrug.getStoreId());

        // Test setters
        storeDrug.setDrugId(2);
        assertEquals(2, storeDrug.getDrugId());

        storeDrug.setStoreId(102);
        assertEquals(102, storeDrug.getStoreId());
    }

}

