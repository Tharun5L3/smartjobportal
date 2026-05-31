package com.jobportal.smartjobportal.controller;

import com.jobportal.smartjobportal.entity.Job;
import com.jobportal.smartjobportal.service.JobService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/jobs")
public class JobController {

    @Autowired
    private JobService jobService;

    @PostMapping@PreAuthorize("hasAuthority('RECRUITER')")

    public Job createJob(@RequestBody Job job) {

        return jobService.createJob(job);
    }

    @GetMapping
    public List<Job> getAllJobs() {

        return jobService.getAllJobs();
    }

    @GetMapping("/search")
    public List<Job> searchJobs(@RequestParam String title) {

        return jobService.searchJobs(title);
    }
    @PreAuthorize("hasRole('RECRUITER')")
    @PutMapping("/{id}")
    public Job updateJob(@PathVariable Long id,
                         @RequestBody Job job) {

        return jobService.updateJob(id, job);
    }
    @PreAuthorize("hasRole('RECRUITER')")
    @DeleteMapping("/{id}")
    public String deleteJob(@PathVariable Long id) {

        return jobService.deleteJob(id);
    }
}