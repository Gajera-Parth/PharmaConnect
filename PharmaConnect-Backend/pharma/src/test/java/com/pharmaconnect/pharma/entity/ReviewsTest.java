package com.pharmaconnect.pharma.entity;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;

import java.sql.Date;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

public class ReviewsTest {

    private Reviews review;

    @BeforeEach
    void setUp() {
        review = new Reviews();
        review.setReviewId(1);
        review.setStoreName("Healthcare Pharmacy");
        review.setStoreId(9);
        review.setRating(5);
        review.setMessage("Excellent service and friendly staff!");
        review.setReviewDate(Date.valueOf("2023-07-16"));
        review.setUserName("CharlesLee");
    }

    @Test
    void testGettersAndSetters() {
        int reviewId = 1;
        String storeName = "Healthcare Pharmacy";
        int storeId = 9;
        int rating = 5;
        String message = "Excellent service and friendly staff!";
        Date reviewDate = Date.valueOf("2023-07-16");
        String userName = "CharlesLee";

        // Ensure getters and setters work as expected
        assertEquals(reviewId, review.getReviewId());
        assertEquals(storeName, review.getStoreName());
        assertEquals(storeId, review.getStoreId());
        assertEquals(rating, review.getRating());
        assertEquals(message, review.getMessage());
        assertEquals(reviewDate, review.getReviewDate());
        assertEquals(userName, review.getUserName());

        // Test setters
        review.setReviewId(2);
        assertEquals(2, review.getReviewId());
    }

}
