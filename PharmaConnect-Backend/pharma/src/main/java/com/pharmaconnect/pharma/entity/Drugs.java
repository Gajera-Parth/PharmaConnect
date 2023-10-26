package com.pharmaconnect.pharma.entity;

import java.io.Serializable;
import java.sql.Date;

import javax.xml.bind.annotation.XmlRootElement;
import org.hibernate.annotations.DynamicInsert;
import org.hibernate.annotations.DynamicUpdate;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.annotation.sql.DataSourceDefinition;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@DynamicInsert
@DynamicUpdate
@Table(name="drugs")
@XmlRootElement(name="drugs")
@JsonIgnoreProperties(value={"hibernateLazyInitializer","handler"})
@AllArgsConstructor
@NoArgsConstructor
@Data
@Builder
public class Drugs implements Serializable {
    

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy=GenerationType.IDENTITY)
    @Column(name="drug_id")
    private Integer drug_id;

    @Column(name="drug_name")
    private String drug_name;

    @Column(name="type")
    private String type;

    @Column(name="unit_price")
    private Float unit_price;

    @Column(name="description")
    private String description;

    @Column(name="company_name")
    private String company_name;

    @Column(name="production_date")
    private Date production_date;

    @Column(name="expiration_date")
    private Date expiration_date;

    @Column(name="quantity")
    private Integer quantity;

    @Column(name="prescription_needed")
    private Boolean prescription_needed;

}
