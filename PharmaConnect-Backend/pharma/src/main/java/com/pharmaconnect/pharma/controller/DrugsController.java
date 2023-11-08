package com.pharmaconnect.pharma.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.pharmaconnect.pharma.entity.Drugs;
import com.pharmaconnect.pharma.entity.Store;
import com.pharmaconnect.pharma.entity.User;

import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@RestController
@RequestMapping(path = "/store/drug")
@CrossOrigin(origins = "*")
public interface DrugsController {

    @PostMapping(path="/addNewStoreDrugPrice")
    public ResponseEntity<String> addNewDrug(@RequestBody(required = true) Map<String, String> requestMap);

    @GetMapping(path="/getAllDrugs")
    public List<Drugs> getAllDrugs();

    @PostMapping(path="/updateStoreDrugPrice")
    public ResponseEntity<String> updateStoreDrugPrice(@RequestBody(required = true) Map<String, String> requestMap);

    @DeleteMapping(path= "/deleteDrug/{drugId}/{storeId}")
    public ResponseEntity<String> deleteStoreDrugPriceId(@PathVariable int drugId, @PathVariable int storeId );


}
