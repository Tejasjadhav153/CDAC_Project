package com.example.services;

import com.example.dto.LoginRequest;
import com.example.dto.UserRegistrationDTO;
import com.example.entities.User;
import com.example.repositories.UserRepository;
import com.example.util.JwtUtil;
import com.example.util.PasswordHasher;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Map;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository){
        this.userRepository = userRepository;
    }

    @Transactional
    public User registerUser(UserRegistrationDTO dto) {
        if (userRepository.existsByEmail(dto.getEmail())) {
            throw new IllegalArgumentException("Email already registered");
        }

        User user = new User();
        user.setEmail(dto.getEmail());
        user.setPassword(PasswordHasher.hash(dto.getPassword())); // hash!

        user.setCompanyName(dto.getCompanyName());
        user.setAddress1(dto.getAddress1());
        user.setAddress2(dto.getAddress2());
        user.setCity(dto.getCity());
        user.setState(dto.getState());
        user.setPin(dto.getPin());
        user.setTel(dto.getTel());
        user.setFax(dto.getFax());
        user.setHolding(dto.getHolding());
        user.setAuthorizedPerson(dto.getAuthorizedPerson());
        user.setDesignation(dto.getDesignation());
        user.setTelAuth(dto.getTelAuth());
        user.setCell(dto.getCell());
        user.setStNo(dto.getStNo());
        user.setVatNo(dto.getVatNo());
        user.setPan(dto.getPan());

        return userRepository.save(user);
    }

    public String login(LoginRequest req) {
        User user = userRepository.findByEmail(req.getEmail())
                .orElseThrow(() -> new IllegalArgumentException("Invalid credentials"));

        if (!PasswordHasher.matches(req.getPassword(), user.getPassword())) {
            throw new IllegalArgumentException("Invalid credentials");
        }

        Map<String, Object> claims = Map.of(
                "uid", user.getUserId(),
                "email", user.getEmail(),
                "companyName", user.getCompanyName()
        );

        return JwtUtil.generateToken(user.getEmail(), claims);
    }
}
