package com.jobportal.smartjobportal.service;

import com.jobportal.smartjobportal.entity.Application;
import com.jobportal.smartjobportal.repository.ApplicationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDateTime;
import java.util.List;
import com.jobportal.smartjobportal.entity.Job;
import com.jobportal.smartjobportal.repository.JobRepository;
import com.jobportal.smartjobportal.entity.Job;
import com.jobportal.smartjobportal.entity.User;
import com.jobportal.smartjobportal.repository.JobRepository;
import com.jobportal.smartjobportal.repository.UserRepository;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;

@Service
public class ApplicationService {

    @Autowired
    private ApplicationRepository applicationRepository;
    @Autowired
    private JobRepository jobRepository;
    @Autowired
    private EmailService emailService;

    @Autowired
    private UserRepository userRepository;



    public Application applyJob(Application application) {

        application.setAppliedDate(LocalDateTime.now());

        application.setStatus("Submitted");
        return applicationRepository.save(application);
    }

    public List<Application> getApplicationsByUser(Long userId) {

        return applicationRepository.findByUserId(userId);
    }

    public List<Application> getApplicationsByJob(Long jobId) {

        return applicationRepository.findByJobId(jobId);
    }
    public Application updateApplicationStatus(
            Long id,
            String status
    ) {

        System.out.println("STEP 1");

        Application application =
                applicationRepository
                        .findById(id)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Application not found"
                                )
                        );

        application.setStatus(status);

        applicationRepository.save(application);

        System.out.println("STEP 2");

        User user =
                userRepository
                        .findById(
                                application.getUserId()
                        )
                        .orElse(null);

        Job job =
                jobRepository
                        .findById(
                                application.getJobId()
                        )
                        .orElse(null);

        System.out.println(
                "USER = " + user
        );

        System.out.println(
                "JOB = " + job
        );

        if (
                user != null
                        &&
                        job != null
        ) {

            System.out.println(
                    "STEP 4"
            );

            emailService.sendStatusEmail(
                    user.getEmail(),
                    job.getTitle(),
                    status
            );
        }

        return application;
    }
    public Application applyJobWithResume(
            Long userId,
            Long jobId,
            MultipartFile file
    ) throws Exception {

        if (
                applicationRepository
                        .existsByUserIdAndJobId(
                                userId,
                                jobId
                        )
        ) {

            throw new RuntimeException(
                    "You already applied for this job"
            );
        }

        String originalFileName =
                file.getOriginalFilename();

        String safeFileName =
                originalFileName.replaceAll(
                        "[^a-zA-Z0-9\\.\\-_ ]",
                        ""
                );

        String fileName =
                System.currentTimeMillis()
                        + "_"
                        + safeFileName;

        String uploadDir =
                System.getProperty("user.dir")
                        + "/uploads/";

        java.io.File directory =
                new java.io.File(uploadDir);

        if (!directory.exists()) {

            directory.mkdirs();
        }

        file.transferTo(
                new java.io.File(
                        uploadDir + fileName
                )
        );

        Application application =
                new Application();

        application.setUserId(userId);

        application.setJobId(jobId);

        application.setStatus("Submitted");

        application.setResumePath(fileName);

        application.setAppliedDate(
                LocalDateTime.now()
        );

        return applicationRepository.save(
                application
        );
    }
    public String analyzeSkills(
            Long jobId
    ) throws Exception {

        Application application =
                applicationRepository
                        .findByJobId(jobId)
                        .stream()
                        .filter(app ->
                                app.getResumePath()
                                        != null
                        )
                        .findFirst()
                        .orElse(null);

        if (application == null) {

            return "No application found";
        }

        Job job =
                jobRepository
                        .findById(jobId)
                        .orElse(null);

        if (job == null) {

            return "Job not found";
        }

        String resumeText =
                extractSkillsFromResume(
                        application
                                .getResumePath()
                );

        String[] requiredSkills =
                job.getSkillsRequired()
                        .split(",");

        StringBuilder missing =
                new StringBuilder();

        int matched = 0;

        for (
                String skill
                : requiredSkills
        ) {

            if (
                    resumeText
                            .toLowerCase()
                            .contains(
                                    skill
                                            .trim()
                                            .toLowerCase()
                            )
            ) {

                matched++;

            } else {

                missing.append(
                        skill.trim()
                ).append("\n");
            }
        }

        int percentage =
                (
                        matched * 100
                ) / requiredSkills.length;

        return
                "Skill Match: "
                        + percentage
                        + "%\n\nMissing Skills:\n"
                        + missing;
    }
    private String extractSkillsFromResume(
            String filePath
    ) throws Exception {

        String fullPath =
                System.getProperty(
                        "user.dir"
                )
                        + "/uploads/"
                        + filePath;

        java.io.File file =
                new java.io.File(
                        fullPath
                );

        org.apache.pdfbox.pdmodel.PDDocument document =
                org.apache.pdfbox.pdmodel.PDDocument
                        .load(file);

        org.apache.pdfbox.text.PDFTextStripper stripper =
                new org.apache.pdfbox.text.PDFTextStripper();

        String text =
                stripper.getText(
                        document
                );

        document.close();

        return text;
    }
}