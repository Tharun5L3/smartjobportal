package com.jobportal.smartjobportal.controller;

import com.jobportal.smartjobportal.entity.Application;
import com.jobportal.smartjobportal.service.ApplicationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import com.jobportal.smartjobportal.repository.ApplicationRepository;
import java.util.List;

@RestController
@RequestMapping("/api/applications")
@CrossOrigin(origins = "http://localhost:3000")
public class ApplicationController {

    @Autowired
    private ApplicationRepository applicationRepository;
    @Autowired
    private ApplicationService applicationService;

    @PostMapping
    public Application applyJob(@RequestBody Application application) {

        return applicationService.applyJob(application);
    }



    @GetMapping("/job/{jobId}")
    public List<Application> getApplicationsByJob(@PathVariable Long jobId) {

        return applicationService.getApplicationsByJob(jobId);
    }
    @PreAuthorize("hasRole('RECRUITER')")
    @PutMapping("/{id}/status")
    public Application updateStatus(@PathVariable Long id,
                                    @RequestParam String status) {

        return applicationService.updateApplicationStatus(id, status);
    }
    @PostMapping("/upload")
    public Object applyWithResume(
            @RequestParam Long userId,
            @RequestParam Long jobId,
            @RequestParam("file") MultipartFile file
    ) {

        try {

            return applicationService
                    .applyJobWithResume(
                            userId,
                            jobId,
                            file
                    );

        } catch (Exception e) {

            return e.getMessage();
        }
    }
    @GetMapping
    public List<Application> getAllApplications() {

        return applicationRepository.findAll();
    }
    @GetMapping("/user/{userId}")
    public List<Application>
    getApplicationsByUser(
            @PathVariable Long userId
    ) {

        return applicationService
                .getApplicationsByUser(
                        userId
                );
    }
    @GetMapping("/analyze/{jobId}")
    public String analyzeSkills(
            @PathVariable Long jobId
    ) throws Exception {

        return applicationService
                .analyzeSkills(
                        jobId
                );
    }


}