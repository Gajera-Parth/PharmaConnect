package com.pharmaconnect.pharma.service;


import com.pharmaconnect.pharma.dao.ReviewsDao;
import com.pharmaconnect.pharma.entity.Reviews;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.sql.Date;
import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

public class ReviewServiceTest {

    @InjectMocks
    private ReviewsService reviewsService;

    @Mock
    private ReviewsDao reviewsDao;

    @BeforeEach
    public void setUp() {

        MockitoAnnotations.openMocks(this);
    }

    @Test
    public void testGetStoreReviews() {
       
       // Arrange
       int storeId = 1;
       int reviewId = 1;
       String storeName = "Test Review Store";
       int rating = 5;
       Date reviewDate = Date.valueOf("2023-11-11");
       String message = "Test reviews";
       String userName = "Test User";
       
       Reviews mockReview = new Reviews();
       mockReview.setReviewId(reviewId);
       mockReview.setStoreId(storeId);
       mockReview.setStoreName(storeName);
       mockReview.setRating(rating);
       mockReview.setReviewDate(reviewDate);
       mockReview.setMessage(message);
       mockReview.setUserName(userName);

        List<Reviews> mockReviewsList = new ArrayList<>();
        mockReviewsList.add(mockReview);

        when(reviewsDao.findByStore(storeId)).thenReturn(mockReviewsList);

        // Act
        List<Reviews> result = reviewsService.getStoreReviews(storeId);

        //Assert
        verify(reviewsDao).findByStore(storeId);
        assertEquals(mockReviewsList, result);
        assertEquals(mockReview.getReviewId(), result.get(0).getReviewId());
        assertEquals(mockReview.getStoreId(), result.get(0).getStoreId());
        assertEquals(mockReview.getStoreName(), result.get(0).getStoreName());
        assertEquals(mockReview.getRating(), result.get(0).getRating());
        assertEquals(mockReview.getReviewDate(), result.get(0).getReviewDate());
        assertEquals(mockReview.getMessage(), result.get(0).getMessage());
        assertEquals(mockReview.getUserName(), result.get(0).getUserName());

    }

    @Test
    public void testAddStoreReviews() {
        
        // Assert
        int storeId = 1;
        int reviewId = 1;
        String storeName = "Test Review Store";
        int rating = 5;
        Date reviewDate = Date.valueOf("2023-11-11");
        String message = "Test reviews";
        String userName = "Test User";

        Reviews mockReview = new Reviews();
        mockReview.setReviewId(reviewId);
        mockReview.setStoreId(storeId);
        mockReview.setStoreName(storeName);
        mockReview.setRating(rating);
        mockReview.setReviewDate(reviewDate);
        mockReview.setMessage(message);
        mockReview.setUserName(userName);

        
        when(reviewsDao.save(mockReview)).thenReturn(mockReview);

        // Act
        Reviews result = reviewsService.addStoReviews(mockReview);

        // Assert
        verify(reviewsDao).save(mockReview);
        assertEquals(mockReview, result);
    }

    @Test
    public void testAddStoreReviewsWithException() {
        // Create a mock review
        int storeId=1;
        Reviews mockReview = new Reviews();

        // Mock the behavior of the reviewsDao.save method to throw an exception
        when(reviewsDao.save(mockReview)).thenThrow(new RuntimeException("Add Exception Check"));
        when(reviewsDao.findByStore(storeId)).thenThrow(new RuntimeException("Get Store Exception Check"));

        // Call the service method
        Reviews addResult = reviewsService.addStoReviews(mockReview);
        List<Reviews> getResult = reviewsService.getStoreReviews(storeId);

        // Verify that the method was called with the correct parameters
        verify(reviewsDao).save(mockReview);

        // Verify that the result is null when an exception is caught
        assertNull(addResult);
        assertNull(getResult);
    }


}
