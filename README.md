# Smart Job Portal & Skill Gap Analyzer

A full-stack web application built using Spring Boot, React, and MySQL that helps candidates apply for jobs, upload resumes, analyze skill gaps, and receive real-time application updates. Recruiters can post jobs, review applicants, and manage hiring workflow efficiently.

---

## Features

### Candidate

- Register and login securely
- Browse available jobs
- Search jobs by title/company
- Upload resume in PDF format
- Apply for jobs
- View applied jobs in dashboard
- Skill gap analysis based on resume vs job requirements
- Email notifications when application status changes

### Recruiter

- Secure login
- Post new jobs
- Review applicants
- View uploaded resumes
- Update application status:
    - Submitted
    - Shortlisted
    - Rejected
- Automatic email notification to candidate

---

## Tech Stack

### Backend

- Java 17
- Spring Boot
- Spring Security
- JWT Authentication
- Spring Data JPA
- JavaMailSender
- Apache PDFBox

### Frontend

- React.js
- Axios
- React Router
- Bootstrap

### Database

- MySQL

---

## Project Structure

smartjobportal/
│
├── backend (Spring Boot)
│
├── smartjobportal-frontend (React)
│
├── uploads/
│
└── README.md

---

## Authentication

- JWT-based authentication
- Role-based access:
    - USER
    - RECRUITER

---

## Key Modules

### Job Management

Recruiters can:

- Publish jobs
- View applications
- Update status

### Resume Upload

Candidates can:

- Upload PDF resume
- Resume saved in uploads folder

### Skill Gap Analyzer

Extracts skills from resume and compares with:

- HTML
- CSS
- JavaScript
- React
- Java
- Spring Boot

Displays:

- Skill match percentage
- Missing skills

### Email Notifications

When recruiter updates application status:

Candidate receives email:

Example:

Subject:
Application Status Update

Message:

Your application for Frontend Developer has been shortlisted.

---

## How to Run

### Backend

```bash
mvn spring-boot:run
```

Runs on:

```text
http://localhost:8080
```

### Frontend

```bash
npm install
npm start
```

Runs on:

```text
http://localhost:3000
```

---

## Future Improvements

- Admin dashboard
- Save jobs
- Better recruiter analytics
- Deployment to cloud
- Advanced AI skill recommendations

---

## Author

Chinnam Tharun Kumar

GitHub:
(Add your GitHub profile link here)