package com.jobportal.smartjobportal.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender
            mailSender;

    public void sendStatusEmail(
            String to,
            String jobTitle,
            String status
    ) {

        SimpleMailMessage message =
                new SimpleMailMessage();

        message.setTo(to);

        message.setSubject(
                "Application Update"
        );

        message.setText(
                "Hello,\n\n"
                        + "Your application for "
                        + jobTitle
                        + " is now "
                        + status
                        + ".\n\n"
                        + "Thank you for using Smart Job Portal."
        );
        System.out.println("Sending email...");
        mailSender.send(
                message
        );
    }
}