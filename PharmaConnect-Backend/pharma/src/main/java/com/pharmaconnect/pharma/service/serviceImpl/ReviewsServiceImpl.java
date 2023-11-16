package com.pharmaconnect.pharma.service.serviceImpl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.pharmaconnect.pharma.dao.ReviewsDao;
import com.pharmaconnect.pharma.entity.Reviews;
import com.pharmaconnect.pharma.service.ReviewsService;

@Service
public class ReviewsServiceImpl implements ReviewsService{

    @Autowired
    ReviewsDao reviewsDao;

    @Override
    public List<Reviews> getStoreReviews(int storeId) {
       
        try {
            
          //  return reviewsDao.findByStore(storeId);   
          return reviewsDao.findByStore(storeId);

        } catch (Exception e) {

            e.printStackTrace();

        }

        return null;

    }

    @Override
    public Reviews addStoReviews(Reviews reviews) {
        
        try {
            return reviewsDao.save(reviews);

        } catch (Exception e) {
            e.printStackTrace();
        }

        return null;
    }
    
}
