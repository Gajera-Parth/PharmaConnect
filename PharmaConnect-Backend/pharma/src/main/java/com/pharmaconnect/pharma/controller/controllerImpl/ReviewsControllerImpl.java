package com.pharmaconnect.pharma.controller.controllerImpl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RestController;

import com.pharmaconnect.pharma.controller.ReviewsController;
import com.pharmaconnect.pharma.entity.Reviews;
import com.pharmaconnect.pharma.service.ReviewsService;

@RestController
public class ReviewsControllerImpl implements ReviewsController{

    @Autowired
    ReviewsService reviewsservice;

    @Override
    public List<Reviews> getStoreReviews(int storeId) {

        try {
           return reviewsservice.getStoreReviews(storeId);

        } catch (Exception e) {
            e.printStackTrace();
        }

        return null;
        
    }


    @Override
    public Reviews addStoreReviews(Reviews reviews) {

         try {
           return reviewsservice.addStoReviews(reviews);

        } catch (Exception e) {
            e.printStackTrace();
        }

       return null;
    }
    
}
