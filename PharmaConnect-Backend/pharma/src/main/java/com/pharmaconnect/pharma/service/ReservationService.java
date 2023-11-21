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

        Reservation reservation = new Reservation();
        ReservationEmailDetails reservationEmailDetails = new ReservationEmailDetails();

        LocalDateTime lockReleaseTime;
        Optional<StoreDrugPrice> optional = storeDrugPriceDao.findByStoreDrugPriceId(new StoreDrug(
                Integer.parseInt(requestMap.get("drug_id")), Integer.parseInt(requestMap.get("store_id"))));
        if (!optional.isEmpty()) {
            StoreDrugPrice storeDrugPrice = optional.get();
            if (storeDrugPrice.getQuantity() >= Integer.parseInt(requestMap.get("quantity"))) {
                reservation.setStoreId(Long.parseLong(requestMap.get("store_id")));
                reservation.setDrugId(Integer.parseInt(requestMap.get("drug_id")));
                reservation.setUserEmail(requestMap.get("user_email"));
                reservation.setStatus("Waiting");
                reservation.setLockAcquiredTime(LocalDateTime.now());
                reservation.setQuantityNeeded(Integer.parseInt(requestMap.get("quantity")));
                lockReleaseTime = LocalDateTime.now().plusMinutes(Integer.parseInt(requestMap.get("lockAcquiredTime")));
                reservation.setReleaseTime(lockReleaseTime);
                reservation.setUnitPrice(storeDrugPrice.getUnit_price());
                reservationRepository.save(reservation);
                int neededQuantity = Integer.parseInt(requestMap.get("quantity"));
                int remainingQuantity = storeDrugPrice.getQuantity() - neededQuantity;
                storeDrugPrice.setQuantity(Math.max(0, remainingQuantity));
                storeDrugPriceDao.save(storeDrugPrice);

                Optional<User> userDetails = userRepository.findByEmail(requestMap.get("user_email"));
                if (userDetails.isPresent()) {
                    reservationEmailDetails.setCustomerName(userDetails.get().getName());
                    reservationEmailDetails.setUserEmail(userDetails.get().getEmail());
                }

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
                reservationEmailDetails.setReservationId(reservation.getReservationId());

                sendHtmlMail(reservationEmailDetails);
                checkLocksAndRelease();

                return new ResponseEntity<String>("{\"message\":\"" + "Medicine is Reserved Successfully" + "\"}",
                        HttpStatus.OK);

            } else {
                return new ResponseEntity<String>(
                        "{\"message\":\"" + "Number of quantity does not match the quantity available in store."
                                + "\"}",
                        HttpStatus.OK);
            }

        } else {
            return new ResponseEntity<String>(
                    "{\"message\":\"" + "Not able to found the drug for the given store in the database." + "\"}",
                    HttpStatus.OK);
        }

    }

    @Transactional(propagation = Propagation.REQUIRED)
    @Scheduled(fixedDelay = 60000) // Run every minute, adjust as needed
    public void checkLocksAndRelease() {

        
        // Session session = sessionFactory.openSession();
        sessionFactory.getCache().evictAllRegions();
        // if (session != null) {
        //     session.clear();
        //      System.out.println("________________________________session cleared::::" 
        //         + "\n_____________________________________________________________________");
        // }

        // // Evict data from all query regions in the second-level cache
        // Cache cache = sessionFactory.getCache();
        // if (cache != null) {
        //     cache.evictAllRegions();
        //      System.out.println("________________________________cache cleared::::" 
        //         + "\n_____________________________________________________________________");

        // }
    
       
        List<Reservation> reservationsToRelease = reservationRepository.findReservationsToRelease();

        System.out.println("________________________________\nReservationsToRelease::::" + reservationsToRelease
                + "\n_____________________________________________________________________");

        for (Reservation reservation : reservationsToRelease) {
            LocalDateTime releaseTime = reservation.getReleaseTime();
            int comparisonResult = LocalDateTime.now().compareTo(releaseTime);
            System.out.println("_____________________________\ncurrentTime::::" + LocalDateTime.now()
                    + "  releaseTime::::: " + reservation.getReleaseTime() + "\n______________________________");
            System.out.println("________________________________\ncomparisonResult::::" + comparisonResult);

            if (comparisonResult > 0) {
                System.out.println("_____________________________\nReservation Status::::" + reservation.getStatus()
                        + "\n_________________________________________________________");

                // Check if the status is not "purchase" before releasing the lock
                if (!"Purchase".equals(reservation.getStatus()) && !"Release".equals(reservation.getStatus())) {

                    System.out.println("Inside if loop ,Reservation Status::::" + reservation.getStatus());
                    // Release the lock by updating the status to "Release"
                   reservation.setStatus("Release");
                   reservationRepository.save(reservation);

                    Integer store_id = reservation.getStoreId().intValue();
                    Integer drug_id = reservation.getDrugId();

                    Optional<StoreDrugPrice> optional = storeDrugPriceDao
                            .findByStoreDrugPriceId(new StoreDrug(drug_id, store_id));
                    if (optional.isPresent()) {
                        StoreDrugPrice updatedValues = optional.get();
                        updatedValues.setQuantity(updatedValues.getQuantity() + reservation.getQuantityNeeded());
                        storeDrugPriceDao.save(updatedValues);
                    }
                }

            }

        }
    }


    public ResponseEntity<String> purchaseMedicine(Map<String, String> requestMap) {
        Optional<Reservation> reservationOptional = reservationRepository
                .findById(Integer.parseInt(requestMap.get("reservationId")));

        try {
            reservationOptional.ifPresent(reservation -> {
                reservation.setStatus("Purchase");
                reservationRepository.save(reservation);

            });

        } catch (Exception e) {
            return new ResponseEntity<String>(
                    "{\"message\":\"" + "Error in saving Data." + "\"}", HttpStatus.OK);
        }
        return new ResponseEntity<String>(
                "{\"message\":\"" + "Medicine is purchased Successfully." + "\"}", HttpStatus.OK);

    }

    public String sendHtmlMail(ReservationEmailDetails reservationEmailDetails) {
        try {
            // Read HTML template
            String template = readHtmlTemplate("medicine-reservation-template.html");
            ;
            DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");

            // Format the LocalDateTime using the formatter
            String formattedDateTime = reservationEmailDetails.getDate().format(formatter);
            // Replace placeholders with actual data
            String emailBody = template.replace("[CustomerName]", reservationEmailDetails.getCustomerName())
                    .replace("[MedicineName]", reservationEmailDetails.getMedicineName())
                    .replace("[Quantity]", reservationEmailDetails.getQuantity())
                    .replace("[ReservationTime]", reservationEmailDetails.getReservationTime())
                    .replace("[StoreName]", reservationEmailDetails.getStoreName())
                    .replace("[StoreAddress]", reservationEmailDetails.getStoreAddress())
                    .replace("[TotalPrice]", reservationEmailDetails.getTotalPrice().toString())
                    .replace("[Date]", formattedDateTime)
                    .replace("[ReservationID]", reservationEmailDetails.getReservationId().toString());

            // Create a MIME message
            MimeMessage mimeMessage = javaMailSender.createMimeMessage();

            // Using MimeMessageHelper to set the content and details
            MimeMessageHelper helper = new MimeMessageHelper(mimeMessage, true, "UTF-8");
            helper.setFrom(sender);
            // helper.setTo(reservationEmailDetails.getUserEmail());
            helper.setTo("unnatikapadia97@gmail.com");
            helper.setSubject("Medicine Reservation Confirmation");
            helper.setText(emailBody, true); // true indicates HTML content

            // Sending the mail
            javaMailSender.send(mimeMessage);

            return "Mail Sent Successfully...";
        } catch (MessagingException | IOException e) {
            return "Error while Sending Mail";
        }
    }

    private String readHtmlTemplate(String templatePath) throws IOException {
        ClassPathResource resource = new ClassPathResource(templatePath);
        byte[] templateBytes = FileCopyUtils.copyToByteArray(resource.getInputStream());
        return new String(templateBytes, StandardCharsets.UTF_8);
    }

    public ResponseEntity<String> findUserReservations(String userEmail) {

        String userName = null;
        Optional<User> userDetails = userRepository.findByEmail(userEmail);
        if (userDetails.isPresent()) {
            userName = userDetails.get().getName();
        }
        List<UserReservationDetails> userReservationDetails = new ArrayList<UserReservationDetails>();
        List<Reservation> userReservations = new ArrayList<Reservation>();
        userReservations = reservationRepository.findByUserEmail(userEmail);
        if (!userReservations.isEmpty()) {

            for (Reservation userReservation : userReservations) {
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
                userReservationDetails.add(userObject);

            }

            ObjectMapper objectMapper = new ObjectMapper();
            objectMapper.registerModule(new JavaTimeModule());
            objectMapper.setDateFormat(new SimpleDateFormat("yyyy-MM-dd HH:mm:ss"));
            String userReservationsJson;
            try {
                userReservationsJson = objectMapper.writeValueAsString(userReservationDetails);

            } catch (JsonProcessingException e) {
                return new ResponseEntity<String>(
                        "{\"Success\":\"" + "Error in parsing JSON."
                                + "\"}",
                        HttpStatus.OK);
            }

            return new ResponseEntity<String>(
                    "[{\"userReservationDetails\":" + userReservationsJson
                            + ",\"userName\":" + "\"" + userName + "\"}" + "]",
                    HttpStatus.OK);

        } else {
            return new ResponseEntity<String>(
                    "{\"message\":\"" + "No reservations found."
                            + "\"}",
                    HttpStatus.OK);
        }
    }

    public ResponseEntity<String> findStoreReservations(Long storeId) {

        Store store = storeDao.findByStoreId(storeId);
        String storeName = store.getStore_name();
        List<StoreReservationDetails> storeReservationsDetails = new ArrayList<StoreReservationDetails>();
        List<Reservation> storeReservations = new ArrayList<Reservation>();
        storeReservations = reservationRepository.findByStoreId(storeId);
        if (!storeReservations.isEmpty()) {
            for (Reservation storeReservation : storeReservations) {
                StoreReservationDetails storeObject = new StoreReservationDetails();
                Drugs drugDetails = drugsDao.findByDrugId(storeReservation.getDrugId());
                String userName = null;
                Optional<User> userDetails = userRepository.findByEmail(storeReservation.getUserEmail());
                if (userDetails.isPresent()) {
                    userName = userDetails.get().getName();
                }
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
                storeReservationsDetails.add(storeObject);

            }

            ObjectMapper objectMapper = new ObjectMapper();
            objectMapper.registerModule(new JavaTimeModule());
            objectMapper.setDateFormat(new SimpleDateFormat("yyyy-MM-dd HH:mm:ss"));
            String storeReservationsJson;
            try {
                storeReservationsJson = objectMapper.writeValueAsString(storeReservationsDetails);

            } catch (JsonProcessingException e) {
                return new ResponseEntity<String>(
                        "{\"message\":\"" + "Error in parsing JSON."
                                + "\"}",
                        HttpStatus.OK);
            }

            return new ResponseEntity<String>(
                    "[{\"storeReservationDetails\":" + storeReservationsJson
                            + ",\"storeName\":" + "\"" + storeName + "\"}" + "]",
                    HttpStatus.OK);

        } else {
            return new ResponseEntity<String>(
                    "{\"message\":\"" + "No reservations found."
                            + "\"}",
                    HttpStatus.OK);
        }
    }

}
