# 🚀 HireCraft AI

<div align="center">

### Transform Your Resume. Master Your Interview. Land Your Dream Job.

An AI-powered career preparation platform that analyzes resumes, evaluates job compatibility, generates personalized interview preparation reports, identifies skill gaps, and creates ATS-optimized resumes tailored to your target role.

![License](https://img.shields.io/badge/License-MIT-blue.svg)
![React](https://img.shields.io/badge/React-19-blue)
![Node.js](https://img.shields.io/badge/Node.js-Backend-green)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-success)
![Gemini AI](https://img.shields.io/badge/Google-Gemini_AI-orange)

</div>

---

## 📖 Overview

Finding a job is no longer just about having a resume.

Candidates often struggle to understand:

* How well their profile matches a job description.
* Which technical skills they are missing.
* What interview questions they should prepare for.
* How to optimize their resume for ATS systems.
* How to create a structured preparation plan before applying.

**HireCraft AI** solves these challenges by combining Artificial Intelligence with modern web technologies to deliver personalized career insights and interview preparation.

---

## ✨ Key Features

### 🎯 AI Job Match Analysis

Evaluate how closely a candidate's profile aligns with a target job description.

### 🧠 Technical Interview Preparation

Generate role-specific technical questions with suggested answers.

### 🤝 Behavioral Interview Preparation

Prepare candidates for HR and behavioral interviews with AI-generated questions and responses.

### 📊 Skill Gap Detection

Identify missing skills and highlight improvement opportunities.

### 🗺 Personalized Preparation Roadmap

Receive a structured learning and interview preparation plan.

### 📄 ATS Resume Optimization

Generate professional ATS-friendly resumes tailored to specific job descriptions.

### 📥 PDF Resume Export

Download optimized resumes in a professional PDF format.

### 🔐 Secure Authentication

JWT-based authentication and protected user workflows.

---

## 🏗 Architecture

```text
Resume Upload
      │
      ▼
Job Description
      │
      ▼
Self Description
      │
      ▼
Google Gemini AI
      │
      ├── Match Score Analysis
      ├── Technical Questions
      ├── Behavioral Questions
      ├── Skill Gap Analysis
      ├── Preparation Roadmap
      │
      ▼
Interview Report
      │
      ▼
ATS Resume Generator
      │
      ▼
Professional PDF Resume
```

---

## 🛠 Technology Stack

### Frontend

* React.js
* React Router DOM
* SCSS
* Axios
* Context API

### Backend

* Node.js
* Express.js
* REST APIs
* JWT Authentication
* Multer

### Database

* MongoDB Atlas
* Mongoose ODM

### Artificial Intelligence

* Google Gemini AI
* Prompt Engineering
* Structured JSON Generation

### PDF Processing

* PDF.js
* Puppeteer

### Development Tools

* Git & GitHub
* Postman
* VS Code
* npm

---

## 🚀 Core Modules

### Interview Report Engine

Generates detailed interview preparation reports using:

* Resume Analysis
* Job Description Analysis
* Self Assessment Analysis

### Resume Optimization Engine

Creates ATS-optimized resumes that:

* Match target job requirements
* Improve keyword alignment
* Increase recruiter visibility

### Career Readiness Engine

Provides:

* Skill Gap Analysis
* Preparation Strategies
* Interview Readiness Assessment

---

## 🔒 Security

* JWT Authentication
* Protected API Routes
* Secure User Sessions
* Input Validation
* File Upload Restrictions

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/your-username/HireCraft-AI.git
cd HireCraft-AI
```

### Install Dependencies

```bash
# Frontend
cd client
npm install

# Backend
cd ../server
npm install
```

### Environment Variables

Create `.env` inside the server directory:

```env
PORT=8000

MONGODB_URI=your_mongodb_uri

ACCESS_TOKEN_SECRET=your_secret

ACCESS_TOKEN_EXPIRY=1d

GOOGLE_API_KEY=your_gemini_api_key
```

### Run Project

```bash
# Backend
npm run server

# Frontend
npm run dev
```

---

## 🎯 Future Roadmap

* AI Mock Interviews
* Voice-Based Interview Practice
* LinkedIn Profile Optimization
* Cover Letter Generation
* Resume Version Tracking
* Interview Analytics Dashboard
* AI Career Recommendations

---

## 👨‍💻 Developer

### Muhammad Ahmad Naveed

Software Engineering Student | MERN Stack Developer | AI Enthusiast

Passionate about building intelligent software solutions that solve real-world problems through Full-Stack Development and Artificial Intelligence.

---

## ⭐ Show Your Support

If you like this project, please consider giving it a ⭐ on GitHub.

It helps others discover the project and motivates future development.

### Built with ❤️ using MERN Stack + Gemini AI
