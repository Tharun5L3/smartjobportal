package com.jobportal.smartjobportal.controller;

import com.jobportal.smartjobportal.dto.SkillAnalysisResponseDTO;
import com.jobportal.smartjobportal.entity.Application;
import com.jobportal.smartjobportal.repository.ApplicationRepository;
import com.jobportal.smartjobportal.repository.JobRepository;
import com.jobportal.smartjobportal.service.SkillAnalyzerService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/skills")
public class SkillAnalyzerController {

    @Autowired
    private SkillAnalyzerService skillAnalyzerService;

    @Autowired
    private ApplicationRepository applicationRepository;

    @Autowired
    private JobRepository jobRepository;

    @GetMapping("/analyze/{applicationId}")
    public SkillAnalysisResponseDTO analyzeSkills(
            @PathVariable Long applicationId
    ) throws Exception {

        Application application =
                applicationRepository.findById(applicationId)
                        .orElseThrow(() ->
                                new RuntimeException("Application not found"));

        String resumePath = application.getResumePath();

        String requiredSkills =
                jobRepository.findById(application.getJobId())
                        .orElseThrow(() ->
                                new RuntimeException("Job not found"))
                        .getSkillsRequired();

        return skillAnalyzerService.analyzeSkills(
                resumePath,
                requiredSkills
        );
    }
}