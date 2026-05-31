package com.jobportal.smartjobportal.dto;

import lombok.Data;

import java.util.List;

@Data
public class SkillAnalysisResponseDTO {

    private List<String> resumeSkills;

    private List<String> missingSkills;

    private double matchPercentage;
}