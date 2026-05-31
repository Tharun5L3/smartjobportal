package com.jobportal.smartjobportal.service;

import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import org.springframework.stereotype.Service;
import com.jobportal.smartjobportal.dto.SkillAnalysisResponseDTO;

import java.io.File;
import java.util.ArrayList;
import java.util.List;

@Service
public class SkillAnalyzerService {

    private final List<String> predefinedSkills = List.of(
            "Java",
            "Spring Boot",
            "MySQL"
    );

    // METHOD 1
    public List<String> extractSkillsFromResume(String resumePath)
            throws Exception {

        if (resumePath == null || resumePath.isEmpty()) {
            throw new RuntimeException("Resume path not found");
        }

        File file = new File(resumePath);

        PDDocument document = PDDocument.load(file);

        PDFTextStripper pdfStripper = new PDFTextStripper();

        String text = pdfStripper.getText(document);

        document.close();

        List<String> foundSkills = new ArrayList<>();

        for (String skill : predefinedSkills) {

            if (text.toLowerCase().contains(skill.toLowerCase())) {
                foundSkills.add(skill);
            }
        }

        return foundSkills;
    }

    // METHOD 2
    public List<String> findMissingSkills(
            List<String> resumeSkills,
            String requiredSkills
    ) {

        List<String> missingSkills = new ArrayList<>();

        String[] jobSkills = requiredSkills.split(",");

        for (String skill : jobSkills) {

            boolean found = false;

            for (String resumeSkill : resumeSkills) {

                if (resumeSkill.trim()
                        .equalsIgnoreCase(skill.trim())) {

                    found = true;
                    break;
                }
            }

            if (!found) {
                missingSkills.add(skill.trim());
            }
        }

        return missingSkills;
    }

    // METHOD 3
    public double calculateMatchPercentage(
            List<String> resumeSkills,
            String requiredSkills
    ) {

        String[] jobSkills = requiredSkills.split(",");

        int matched = 0;

        for (String jobSkill : jobSkills) {

            for (String resumeSkill : resumeSkills) {

                if (resumeSkill.trim()
                        .equalsIgnoreCase(jobSkill.trim())) {

                    matched++;
                    break;
                }
            }
        }

        return ((double) matched / jobSkills.length) * 100;
    }
    public SkillAnalysisResponseDTO analyzeSkills(
            String resumePath,
            String requiredSkills
    ) throws Exception {

        List<String> resumeSkills =
                extractSkillsFromResume(resumePath);

        List<String> missingSkills =
                findMissingSkills(resumeSkills, requiredSkills);

        double matchPercentage =
                calculateMatchPercentage(
                        resumeSkills,
                        requiredSkills
                );

        SkillAnalysisResponseDTO response =
                new SkillAnalysisResponseDTO();

        response.setResumeSkills(resumeSkills);

        response.setMissingSkills(missingSkills);

        response.setMatchPercentage(matchPercentage);

        return response;
    }
}