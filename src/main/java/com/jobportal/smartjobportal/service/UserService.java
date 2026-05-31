package com.jobportal.smartjobportal.service;

import com.jobportal.smartjobportal.entity.User;
import com.jobportal.smartjobportal.repository.UserRepository;
import com.jobportal.smartjobportal.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;
    @Autowired
    private JwtUtil jwtUtil;

    public User registerUser(User user) {

        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
            throw new RuntimeException("Email already exists");
        }

        user.setPassword(passwordEncoder.encode(user.getPassword()));

        return userRepository.save(user);
    }
    public String loginUser(String email, String password) {

        User user = userRepository.findByEmail(email).orElse(null);

        if (user == null) {
            return "User not found";
        }

        if (passwordEncoder.matches(password, user.getPassword())) {

            return jwtUtil.generateToken(user.getEmail());

        } else {
            return "Invalid Password";
        }

    }
    public User getUserByEmail(
            String email
    ) {

        return userRepository
                .findByEmail(email)
                .orElse(null);
    }
}