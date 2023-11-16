package com.pharmaconnect.pharma.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.pharmaconnect.pharma.entity.Reviews;

@RestController
@RequestMapping(path = "/reviews")
@CrossOrigin(origins = "*")
public interface ReviewsController {

    @GetMapping(path="/getStoreReviews/{storeId}")
    public List<Reviews> getStoreReviews(@PathVariable int storeId);

    @PostMapping(path="/addStoreReviews")
    public Reviews addStoreReviews(@RequestBody(required = true) Reviews reviews);

} 