package com.pharmaconnect.pharma.service;

import java.util.List;
import com.pharmaconnect.pharma.entity.Reviews;

public interface ReviewsService {
    
    public Reviews addStoReviews(Reviews reviews);

    public List<Reviews> getStoreReviews(int storeId);

}