package com.example.entities;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "user_master")
@Getter
@Setter
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int userId;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(nullable = false)
    private String password;

    private String companyName;
    private String address1;
    private String address2;
    private String city;
    private String state;
    private String pin;
    private String tel;
    private String fax;
    private String holding;
    private String authorizedPerson;
    private String designation;
    private String telAuth;
    private String cell;
    private String stNo;
    private String vatNo;
    private String pan;
}
