package com.pharmaconnect.pharma.service;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.Date;
import java.text.SimpleDateFormat;
import java.time.Duration;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.hibernate.Cache;
import org.hibernate.Session;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.core.io.ClassPathResource;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.FileCopyUtils;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;
import com.pharmaconnect.pharma.dao.DrugsDao;
import com.pharmaconnect.pharma.dao.ReservationDao;
import com.pharmaconnect.pharma.dao.StoreDao;
import com.pharmaconnect.pharma.dao.StoreDrugPriceDao;
import com.pharmaconnect.pharma.dao.UserDao;
import com.pharmaconnect.pharma.entity.Drugs;
import com.pharmaconnect.pharma.entity.Reservation;
import com.pharmaconnect.pharma.entity.Store;
import com.pharmaconnect.pharma.entity.StoreDrug;
import com.pharmaconnect.pharma.entity.StoreDrugPrice;
import com.pharmaconnect.pharma.entity.User;
import com.pharmaconnect.pharma.model.ReservationEmailDetails;
import com.pharmaconnect.pharma.model.StoreReservationDetails;
import com.pharmaconnect.pharma.model.UserReservationDetails;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import jakarta.persistence.EntityManager;
import jakarta.persistence.EntityManagerFactory;
import jakarta.persistence.Persistence;


@Service
@Component
public class ReservationService {

    @Autowired
    private ReservationDao reservationRepository;

    @Autowired
    StoreDrugPriceDao storeDrugPriceDao;

    @Autowired
    private JavaMailSender javaMailSender;

    @Autowired
    private UserDao userRepository;

    @Autowired
    private DrugsDao drugsDao;

    @Autowired
    private StoreDao storeDao;

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private EntityManager entityManager;

    @Value("${mail.username}")
    private String sender;

    public ResponseEntity<String> reserveMedicine(Map<String, String> requestMap) {
        // Initialize reservation and email details
        Reservation reservation = new Reservation();
        ReservationEmailDetails reservationEmailDetails = new ReservationEmailDetails();
    
        // Retrieve drug details from the store
        Optional<StoreDrugPrice> optional = storeDrugPriceDao.findByStoreDrugPriceId(new StoreDrug(
                Integer.parseInt(requestMap.get("drug_id")), Integer.parseInt(requestMap.get("store_id"))));
    
        // Check if drug details are present
        if (optional.isPresent()) {
            StoreDrugPrice storeDrugPrice = optional.get();
    
            // Check if the store has enough quantity of the drug
            if (storeDrugPrice.getQuantity() >= Integer.parseInt(requestMap.get("quantity"))) {
                // Set reservation details
                setReservationDetails(reservation, requestMap, storeDrugPrice);

                // Save reservation
                reservationRepository.save(reservation);
    
                // Update store quantity
                int neededQuantity = Integer.parseInt(requestMap.get("quantity"));
                int remainingQuantity = storeDrugPrice.getQuantity() - neededQuantity;
                storeDrugPrice.setQuantity(Math.max(0, remainingQuantity));
                storeDrugPriceDao.save(storeDrugPrice);
    
                // Set user details for email
                Optional<User> userDetails = userRepository.findByEmail(requestMap.get("user_email"));
                userDetails.ifPresent(user -> {
                    reservationEmailDetails.setCustomerName(user.getName());
                    reservationEmailDetails.setUserEmail(user.getEmail());
                });
    
                // Set drug and store details for email    
                setReservationEmailDetails(reservationEmailDetails, requestMap, storeDrugPrice);

                // Send confirmation email
                sendHtmlMail(reservationEmailDetails);
    
                // Check locks and release
                checkLocksAndRelease();
    
                return new ResponseEntity<String>("{\"message\":\"" + "Medicine is Reserved Successfully" + "\"}",
                        HttpStatus.OK);
            } else {
                return new ResponseEntity<String>(
                        "{\"message\":\"" + "Number of quantity does not match the quantity available in store." + "\"}",
                        HttpStatus.OK);
            }
        } else {
            return new ResponseEntity<String>(
                    "{\"message\":\"" + "Not able to found the drug for the given store in the database." + "\"}",
                    HttpStatus.OK);
        }
    }

    private void setReservationDetails(Reservation reservation, Map<String, String> requestMap, StoreDrugPrice storeDrugPrice) {
        reservation.setStoreId(Long.parseLong(requestMap.get("store_id")));
        reservation.setDrugId(Integer.parseInt(requestMap.get("drug_id")));
        reservation.setUserEmail(requestMap.get("user_email"));
        reservation.setStatus("Waiting");
        reservation.setLockAcquiredTime(LocalDateTime.now());
        reservation.setQuantityNeeded(Integer.parseInt(requestMap.get("quantity")));
        reservation.setReleaseTime(LocalDateTime.now().plusMinutes(Integer.parseInt(requestMap.get("lockAcquiredTime"))));
        reservation.setUnitPrice(storeDrugPrice.getUnit_price());
    }

    private void setReservationEmailDetails(ReservationEmailDetails reservationEmailDetails, Map<String, String> requestMap, StoreDrugPrice storeDrugPrice) {
        Drugs drugs = drugsDao.findByDrugId(Integer.parseInt(requestMap.get("drug_id")));
        Store storeDetails = storeDao.findByStoreId(Long.parseLong(requestMap.get("store_id")));
        Float totalPrice = storeDrugPrice.getUnit_price() * Integer.parseInt(requestMap.get("quantity"));
        
        reservationEmailDetails.setMedicineName(drugs.getDrug_name());
        reservationEmailDetails.setQuantity(requestMap.get("quantity"));
        reservationEmailDetails.setReservationTime(requestMap.get("lockAcquiredTime"));
        reservationEmailDetails.setStoreName(storeDetails.getStore_name());
        reservationEmailDetails.setStoreAddress(storeDetails.getAddress());
        reservationEmailDetails.setTotalPrice(totalPrice);
        reservationEmailDetails.setDate(LocalDateTime.now());
        reservationEmailDetails.setReservationId(reservationEmailDetails.getReservationId());
    }
    
    @Transactional(propagation = Propagation.REQUIRED)
    @Scheduled(fixedDelay = 60000) // Run every minute, adjust as needed
    public void checkLocksAndRelease() {
        // Clear the cache
        sessionFactory.getCache().evictAllRegions();
    
        // Retrieve reservations to release
        List<Reservation> reservationsToRelease = reservationRepository.findReservationsToRelease();
    
        // Log retrieved reservations
        logReservationsToRelease(reservationsToRelease);
    
        // Process each reservation
        for (Reservation reservation : reservationsToRelease) {
            processReservation(reservation);
        }
    }
    
    // Helper method to log reservations
    private void logReservationsToRelease(List<Reservation> reservations) {
        System.out.println("________________________________\nReservationsToRelease::::" + reservations
                + "\n_____________________________________________________________________");
    }
    
    // Helper method to process each reservation
    private void processReservation(Reservation reservation) {
        LocalDateTime releaseTime = reservation.getReleaseTime();
        int comparisonResult = LocalDateTime.now().compareTo(releaseTime);
    
        // Log reservation details
        logReservationDetails(reservation, releaseTime, comparisonResult);
    
        // Check if the reservation can be released
        if (shouldReleaseReservationLock(comparisonResult, reservation.getStatus())) {
            releaseReservationLock(reservation);
        }
    }
    
    private boolean shouldReleaseReservationLock(int comparisonResult, String status) {
        return comparisonResult > 0 && !("Purchase".equals(status) || "Release".equals(status));
    }
    
    // Helper method to log reservation details
    private void logReservationDetails(Reservation reservation, LocalDateTime releaseTime, int comparisonResult) {
        System.out.println("_____________________________\ncurrentTime::::" + LocalDateTime.now()
                + "  releaseTime::::: " + releaseTime + "\n______________________________");
        System.out.println("________________________________\ncomparisonResult::::" + comparisonResult);
        System.out.println("_____________________________\nReservation Status::::" + reservation.getStatus()
                + "\n_________________________________________________________");
    }
    
    // Helper method to release reservation lock
    private void releaseReservationLock(Reservation reservation) {
        // Update reservation status to "Release"
        reservation.setStatus("Release");
        reservationRepository.save(reservation);
    
        // Retrieve drug details
        Integer storeId = reservation.getStoreId().intValue();
        Integer drugId = reservation.getDrugId();
    
        Optional<StoreDrugPrice> optional = storeDrugPriceDao.findByStoreDrugPriceId(new StoreDrug(drugId, storeId));
        if (optional.isPresent()) {
            // Update store quantity
            StoreDrugPrice updatedValues = optional.get();
            updatedValues.setQuantity(updatedValues.getQuantity() + reservation.getQuantityNeeded());
            storeDrugPriceDao.save(updatedValues);
        }
    }


    public ResponseEntity<String> purchaseMedicine(Map<String, String> requestMap) {
        int reservationId = Integer.parseInt(requestMap.get("reservationId"));
        Optional<Reservation> reservationOptional = reservationRepository.findById(reservationId);
    
        try {
            reservationOptional.ifPresent(this::updateReservationStatusToPurchase);
        } catch (Exception e) {
            return handleException("Error in saving Data.");
        }
    
        return new ResponseEntity<String>("{\"message\":\"" + "Medicine is purchased Successfully." + "\"}",
                HttpStatus.OK);
    }
    
    private void updateReservationStatusToPurchase(Reservation reservation) {
        reservation.setStatus("Purchase");
        reservationRepository.save(reservation);
    }
    
    private ResponseEntity<String> handleException(String message) {
        return new ResponseEntity<String>("{\"message\":\"" + message + "\"}", HttpStatus.OK);
    }    

    public String sendHtmlMail(ReservationEmailDetails reservationEmailDetails) {
        try {
            String template = readHtmlTemplate("medicine-reservation-template.html");
            DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");

            // Format the LocalDateTime using the formatter
            String formattedDateTime = reservationEmailDetails.getDate().format(formatter);

            String emailBody = createEmailBody(template, reservationEmailDetails, formattedDateTime);
    
            MimeMessage mimeMessage = createMimeMessage(reservationEmailDetails, emailBody);
    
            javaMailSender.send(mimeMessage);    
            
            return "Mail Sent Successfully...";
        } catch (MessagingException | IOException e) {
            return "Error while Sending Mail";
        }
    }

    private String createEmailBody(String template, ReservationEmailDetails details, String formattedDateTime) {
        return template.replace("[CustomerName]", details.getCustomerName())
                .replace("[MedicineName]", details.getMedicineName())
                .replace("[Quantity]", details.getQuantity())
                .replace("[ReservationTime]", details.getReservationTime())
                .replace("[StoreName]", details.getStoreName())
                .replace("[StoreAddress]", details.getStoreAddress())
                .replace("[TotalPrice]", details.getTotalPrice().toString())
                .replace("[Date]", formattedDateTime)
                .replace("[ReservationID]", details.getReservationId().toString());
    }
    
    private MimeMessage createMimeMessage(ReservationEmailDetails details, String emailBody) throws MessagingException {
        MimeMessage mimeMessage = javaMailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(mimeMessage, true, "UTF-8");
        helper.setFrom(sender);
        helper.setTo("unnatikapadia97@gmail.com");
        helper.setSubject("Medicine Reservation Confirmation");
        helper.setText(emailBody, true); // true indicates HTML content
        return mimeMessage;
    }

    private String readHtmlTemplate(String templatePath) throws IOException {
        ClassPathResource resource = new ClassPathResource(templatePath);
        byte[] templateBytes = FileCopyUtils.copyToByteArray(resource.getInputStream());
        return new String(templateBytes, StandardCharsets.UTF_8);
    }

    public ResponseEntity<String> findUserReservations(String userEmail) {
        String userName = getUserName(userEmail);
        List<UserReservationDetails> userReservationDetails = getUserReservationDetails(userEmail);
    
        if (!userReservationDetails.isEmpty()) {
            String userReservationsJson = convertToJson(userReservationDetails);
    
            return new ResponseEntity<>(
                    "[{\"userReservationDetails\":" + userReservationsJson
                            + ",\"userName\":" + "\"" + userName + "\"}" + "]",
                    HttpStatus.OK);
        } else {
            return new ResponseEntity<>(
                    "{\"message\":\"" + "No reservations found."
                            + "\"}",
                    HttpStatus.OK);
        }
    }
    
    public ResponseEntity<String> findStoreReservations(Long storeId) {
        Store store = storeDao.findByStoreId(storeId);
        String storeName = store.getStore_name();
        List<StoreReservationDetails> storeReservationsDetails = getStoreReservationDetails(storeId);
    
        if (!storeReservationsDetails.isEmpty()) {
            String storeReservationsJson = convertToJson(storeReservationsDetails);
    
            return new ResponseEntity<>(
                    "[{\"storeReservationDetails\":" + storeReservationsJson
                            + ",\"storeName\":" + "\"" + storeName + "\"}" + "]",
                    HttpStatus.OK);
        } else {
            return new ResponseEntity<>(
                    "{\"message\":\"" + "No reservations found."
                            + "\"}",
                    HttpStatus.OK);
        }
    }
    
    private String getUserName(String userEmail) {
        Optional<User> userDetails = userRepository.findByEmail(userEmail);
        return userDetails.map(User::getName).orElse(null);
    }
    
    private List<UserReservationDetails> getUserReservationDetails(String userEmail) {
        List<Reservation> userReservations = reservationRepository.findByUserEmail(userEmail);
        List<UserReservationDetails> userReservationDetails = new ArrayList<>();
    
        for (Reservation userReservation : userReservations) {
            UserReservationDetails userObject = createUserReservationDetails(userReservation);
            userReservationDetails.add(userObject);
        }
    
        return userReservationDetails;
    }
    
    private UserReservationDetails createUserReservationDetails(Reservation userReservation) {
        UserReservationDetails userObject = new UserReservationDetails();
        Drugs drugDetails = drugsDao.findByDrugId(userReservation.getDrugId());
        Store store = storeDao.findByStoreId(userReservation.getStoreId());
        String storeName = store.getStore_name();
        String drugName = drugDetails.getDrug_name();
        Float unitPrice = userReservation.getUnitPrice();
    
        userObject.setUnitPrice(unitPrice);
        userObject.setDrugName(drugName);
        userObject.setStoreName(storeName);
        userObject.setDrugId(userReservation.getDrugId());
        userObject.setLockAcquiredTime(userReservation.getLockAcquiredTime());
        userObject.setQuantityNeeded(userReservation.getQuantityNeeded());
        userObject.setReleaseTime(userReservation.getReleaseTime());
        userObject.setReservationId(userReservation.getReservationId());
        userObject.setStatus(userReservation.getStatus());
        userObject.setStoreId(userReservation.getStoreId());
        userObject.setUserEmail(userReservation.getUserEmail());
    
        return userObject;
    }
    
    private List<StoreReservationDetails> getStoreReservationDetails(Long storeId) {
        List<Reservation> storeReservations = reservationRepository.findByStoreId(storeId);
        List<StoreReservationDetails> storeReservationsDetails = new ArrayList<>();
    
        for (Reservation storeReservation : storeReservations) {
            StoreReservationDetails storeObject = createStoreReservationDetails(storeReservation);
            storeReservationsDetails.add(storeObject);
        }
    
        return storeReservationsDetails;
    }
    
    private StoreReservationDetails createStoreReservationDetails(Reservation storeReservation) {
        StoreReservationDetails storeObject = new StoreReservationDetails();
        Drugs drugDetails = drugsDao.findByDrugId(storeReservation.getDrugId());
        String userName = getUserName(storeReservation.getUserEmail());
        String drugName = drugDetails.getDrug_name();
        Float unitPrice = storeReservation.getUnitPrice();
    
        storeObject.setUnitPrice(unitPrice);
        storeObject.setDrugName(drugName);
        storeObject.setUserName(userName);
        storeObject.setDrugId(storeReservation.getDrugId());
        storeObject.setLockAcquiredTime(storeReservation.getLockAcquiredTime());
        storeObject.setQuantityNeeded(storeReservation.getQuantityNeeded());
        storeObject.setReleaseTime(storeReservation.getReleaseTime());
        storeObject.setReservationId(storeReservation.getReservationId());
        storeObject.setStatus(storeReservation.getStatus());
        storeObject.setStoreId(storeReservation.getStoreId());
        storeObject.setUserEmail(storeReservation.getUserEmail());
    
        return storeObject;
    }
    
    private String convertToJson(List<?> reservationDetailsList) {
        ObjectMapper objectMapper = new ObjectMapper();
        objectMapper.registerModule(new JavaTimeModule());
        objectMapper.setDateFormat(new SimpleDateFormat("yyyy-MM-dd HH:mm:ss"));
    
        try {
            return objectMapper.writeValueAsString(reservationDetailsList);
        } catch (JsonProcessingException e) {
            return "{\"Success\":\"" + "Error in parsing JSON." + "\"}";
        }
    }
}