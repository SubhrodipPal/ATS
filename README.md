# HireSmart ATS — Modern Applicant Tracking & Recruitment System

A production-ready, full-stack **Applicant Tracking System** built with **Next.js 14**, **TypeScript**, **MongoDB**, and **Tailwind CSS**. Designed for organizations to manage the complete hiring lifecycle — from job posting and candidate sourcing to interview scheduling, technical assessments, and digital offer letter generation.

![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green?logo=mongodb)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwind-css)

---

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Database Schema](#database-schema)
- [API Documentation](#api-documentation)
- [User Roles](#user-roles)
- [Sample Credentials](#sample-credentials)

---

## ✨ Features

### Core Functionality
- **Job Management** — Create, edit, close, duplicate, and delete structured job postings.
- **Candidate Portal** — Profile setup, job search with filters, resume upload, and live application tracking.
- **Resume Upload & Parsing** — PDF and DOCX document parsing with structured data extraction (skills, experience, contact details).
- **Candidate Match Scoring** — Algorithmic relevance scoring against job requirements with skill gap breakdowns.
- **Kanban Pipeline** — Drag-and-drop workflow board (`Applied` → `Screening` → `Interview` → `Offer` → `Hired`).
- **Interview Scheduler** — Schedule technical/hr interviews with calendar integration and custom meeting links.
- **Coding Assessments** — Technical skill evaluation (MCQs, coding challenges, SQL queries) with automated timer and tab-switch detection.
- **Offer Letter Generator** — Customizable offer letter templates with automated PDF rendering.
- **Email Notifications** — Event-triggered email notifications for application status updates.
- **Analytics Dashboard** — Visual metrics for hiring funnels, time-to-hire, offer acceptance rates, and candidate sources.
- **Admin Panel** — Platform management interface for user role access, company settings, and audit logs.

### Authentication & Security
- NextAuth.js session management (Email/Password & Google OAuth).
- Role-Based Access Control (RBAC) supporting 5 user roles.
- Password hashing with `bcryptjs` (12 salt rounds).
- Schema validation with Zod.
- File upload constraints (file type checking and size limits).
- MongoDB connection connection-pooling and caching.

### UI/UX Design System
- Modern dark-theme glassmorphism interface built with Tailwind CSS.
- Fluid mobile-responsive navigation and interactive sidebars.
- Framer Motion page transitions and list entry micro-animations.
- Interactive charts rendered via Recharts.

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS v4, Framer Motion |
| Backend | Next.js API Routes (Node.js) |
| Database | MongoDB with Mongoose ODM |
| Auth | NextAuth.js v4 (Credentials + Google OAuth) |
| Email | Nodemailer SMTP |
| Charts | Recharts |
| Drag and Drop | @hello-pangea/dnd |
| Schema Validation | Zod |
| Document Parsing | pdf-parse, mammoth |

---

## 🏗 Architecture

```
src/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Authentication pages (login, register, forgot-password)
│   ├── api/                      # REST API route handlers
│   ├── dashboard/                # Role-based dashboard interfaces
│   │   ├── admin/                # Super-admin management panel
│   │   ├── candidate/            # Candidate portal & profile
│   │   └── recruiter/            # Recruiter workspace & Kanban board
│   ├── jobs/                     # Public job listings & detail pages
│   ├── interviews/               # Interview schedule & feedback scorecards
│   ├── assessments/              # Technical assessment creator & test player
│   ├── offers/                   # Offer letter builder & candidate review
│   └── analytics/                # Recruitment analytics dashboard
├── components/                   # Reusable UI components & layouts
├── context/                      # React context providers
├── lib/                          # Core utilities (DB, Auth, Parser, Email)
├── models/                       # Mongoose schemas (User, Job, Application, etc.)
└── types/                        # TypeScript type definitions
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ or 20+
- npm or yarn
- MongoDB Atlas database or local MongoDB instance

### Installation Steps

1. Clone the repository:
   ```bash
   git clone https://github.com/SubhrodipPal/ATS.git
   cd ATS
   ```

2. Install dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```

3. Environment Setup:
   Create a `.env.local` file in the root directory (see template below).

4. Seed initial database data:
   ```bash
   npx tsx --env-file=.env.local src/scripts/seed.ts
   ```

5. Run development server:
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔑 Sample Credentials

After running the seed script, log in with any of these pre-configured user roles:

| Role | Email | Password |
|------|-------|----------|
| **Admin** | `admin@hiresmart.com` | `Admin@123` |
| **Recruiter** | `recruiter@hiresmart.com` | `Recruiter@123` |
| **Hiring Manager** | `manager@hiresmart.com` | `Manager@123` |
| **Interviewer** | `interviewer@hiresmart.com` | `Interviewer@123` |
| **Candidate** | `candidate@hiresmart.com` | `Candidate@123` |
