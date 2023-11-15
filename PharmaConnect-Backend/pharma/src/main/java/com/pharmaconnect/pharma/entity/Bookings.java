package com.pharmaconnect.pharma.entity;
import java.io.Serializable;
import java.sql.Date;

import javax.xml.bind.annotation.XmlRootElement;
import org.hibernate.annotations.DynamicInsert;
import org.hibernate.annotations.DynamicUpdate;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import lombok.Builder;
import lombok.Data;
import jakarta.persistence.Column;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;

@Entity
@DynamicInsert
@DynamicUpdate
@Table(name="BOOKINGS")
@XmlRootElement(name="BOOKINGS")
@JsonIgnoreProperties(value={"hibernateLazyInitializer","handler"})
@AllArgsConstructor
@NoArgsConstructor
@Data
@Builder
public class Bookings implements Serializable{

    private static final long serialVersionUID = 1L;
 
    @Id
    @GeneratedValue(strategy=GenerationType.IDENTITY)
    @Column(name="user_id")
    private Integer user_id;

    @Column(name="booking_id")
    private Integer booking_id;

    @Column(name="booking_date")
    private Date booking_date;

    @Column(name="code")
    private String drug_code;

    @Column(name="price")
    private Float price;

    @Column(name="quantity")
    private Integer quantity;

    @Column(name="store_id")
    private Integer store_id;

    // @Column(name="user_id")
    // private Integer user_id;

    @Column(name="store_name")
    private String store_name;

    @Column(name="drug_name")
    private String drug_name;
    
    @Column(name="status")
    private String satus;

    @Column(name="reservation_date")
    private Date reservation_date;
}
