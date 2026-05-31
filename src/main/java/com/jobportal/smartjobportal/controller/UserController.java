package com.jobportal.smartjobportal.controller;

import com.jobportal.smartjobportal.dto.LoginRequestDTO;
import com.jobportal.smartjobportal.dto.LoginResponse;
import com.jobportal.smartjobportal.entity.User;
import com.jobportal.smartjobportal.service.UserService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:3000")

public class UserController {

    @Autowired
    private UserService userService;

    @PostMapping("/register")
    public User register(
            @RequestBody User user
    ) {

        return userService.registerUser(
                user
        );
    }

    @PostMapping("/login")
    public LoginResponse login(
            @RequestBody LoginRequestDTO request
    ) {

        String token =
                userService.loginUser(
                        request.getEmail(),
                        request.getPassword()
                );

        User user =
                userService
                        .getUserByEmail(
                                request.getEmail()
                        );

        return new LoginResponse(
                token,
                user.getRole()
        );
    }
}