package com.pharmaconnect.pharma.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.pharmaconnect.pharma.dao.ReviewsDao;
import com.pharmaconnect.pharma.entity.Reviews;

@Service
public class ReviewsService {

    @Autowired
    ReviewsDao reviewsDao;


    public List<Reviews> getStoreReviews(int storeId) {
       
        try {
            
          //  return reviewsDao.findByStore(storeId);   
          return reviewsDao.findByStore(storeId);

        } catch (Exception e) {

            e.printStackTrace();

        }

        return null;

    }

    public Reviews addStoReviews(Reviews reviews) {
        
        try {
            return reviewsDao.save(reviews);

        } catch (Exception e) {
            e.printStackTrace();
        }

        return null;
    }
    
}
