package com.jobportal.smartjobportal.dto;

import lombok.Data;

@Data
public class LoginRequestDTO {

    private String email;
    private String password;
}