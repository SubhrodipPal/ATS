# 🚀 HireSmart ATS — AI-Powered Recruitment & Applicant Tracking System

A production-ready, full-stack **Applicant Tracking System** built with **Next.js 14**, **TypeScript**, **MongoDB**, and **AI-powered resume analysis**. Designed for companies to manage the entire hiring lifecycle — from posting jobs to onboarding selected candidates.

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
- [Deployment](#deployment)

---

## ✨ Features

### Core Functionality
- **Job Management** — Create, edit, close, duplicate, delete job postings
- **Candidate Portal** — Profile management, job search with advanced filters, application tracking
- **Resume Upload & AI Parsing** — PDF/DOCX upload with automated data extraction
- **AI Resume Matching** — Score candidates against job descriptions with skill gap analysis
- **Kanban Pipeline** — Drag-and-drop application workflow (Applied → Screening → Interview → Offer → Hired)
- **Interview Scheduler** — Schedule interviews with meeting link generation
- **Coding Assessments** — MCQ, coding problems, SQL queries, debugging tasks with timer and tab detection
- **Offer Letter Generator** — Template-based offer letters with PDF download
- **Email Notifications** — Automated emails for all workflow stages
- **Analytics Dashboard** — Hiring funnel, time-to-hire, offer acceptance rate, recruiter performance
- **Admin Panel** — User management, company management, audit logs, platform settings

### Authentication & Security
- Google OAuth + Email/Password authentication
- JWT with refresh tokens and secure cookies
- Role-Based Access Control (RBAC) for 5 user roles
- Password hashing with bcrypt (12 salt rounds)
- Input validation with Zod
- Rate limiting, XSS/CSRF protection
- File upload validation (type + size)
- API authorization middleware
- Audit logging

### UI/UX
- Premium dark theme with glassmorphism effects
- Responsive design (mobile-first)
- Dark/Light mode toggle
- Framer Motion scroll animations
- Skeleton loaders and empty states
- Toast notifications (react-hot-toast)
- Keyboard accessible

### Payments
- Razorpay Test Mode integration for premium plans
- Order creation and payment verification

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS v4, Framer Motion |
| Backend | Next.js API Routes (Node.js) |
| Database | MongoDB with Mongoose ODM |
| Auth | NextAuth.js v4 (Google OAuth + Credentials) |
| AI | Google Gemini API (with algorithmic fallback) |
| Payments | Razorpay Test Mode |
| Email | Nodemailer |
| Charts | Recharts |
| DnD | @hello-pangea/dnd |
| Validation | Zod |
| File Parse | pdf-parse, mammoth |

---

## 🏗 Architecture

```
src/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Auth pages (login, register, forgot-password)
│   ├── api/                      # 15+ REST API route groups
│   ├── dashboard/                # Role-based dashboards
│   ├── jobs/                     # Public job listings
│   ├── interviews/               # Interview pages
│   ├── assessments/              # Assessment pages
│   ├── offers/                   # Offer management
│   ├── analytics/                # Analytics & reports
│   └── page.tsx                  # Landing page
├── components/                   # Reusable components
├── lib/                          # Utilities (AI, auth, DB, email)
├── models/                       # 14 Mongoose schemas
├── types/                        # TypeScript definitions
├── context/                      # React context providers
└── middleware.ts                 # Auth + RBAC middleware
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (free tier) or local MongoDB
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/hiresmart-ats.git
cd hiresmart-ats

# Install dependencies
npm install --legacy-peer-deps

# Copy environment template
cp .env.example .env.local

# Edit .env.local with your values

# Seed the database (optional)
npx tsx src/scripts/seed.ts

# Start development server
npm run dev
```

Visit `http://localhost:3000`

---

## 🔐 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `MONGODB_URI` | MongoDB connection string | ✅ |
| `NEXTAUTH_SECRET` | Random secret for JWT | ✅ |
| `NEXTAUTH_URL` | App URL | ✅ |
| `GOOGLE_CLIENT_ID` | Google OAuth Client ID | Optional |
| `GOOGLE_CLIENT_SECRET` | Google OAuth Secret | Optional |
| `GEMINI_API_KEY` | Gemini API key for AI | Optional |
| `RAZORPAY_KEY_ID` | Razorpay test key | Optional |
| `RAZORPAY_KEY_SECRET` | Razorpay test secret | Optional |

> The app works without optional variables using fallbacks.

---

## 📊 Database Schema (15 Collections)

| Collection | Key Fields |
|-----------|-----------|
| Users | name, email, password, role, emailVerified |
| Companies | name, logo, industry, size, locations |
| Jobs | title, salary, skills, type, mode, deadline, status |
| Applications | candidate, job, resume, status, statusHistory |
| Resumes | fileUrl, parsedData, aiScore, matchResults |
| Interviews | application, interviewer, scheduledAt, meetingLink |
| Assessments | title, questions[], duration, passingScore |
| AssessmentAttempts | answers[], totalScore, tabSwitchCount |
| Feedback | ratings (6 categories), recommendation |
| OfferLetters | salary, joiningDate, benefits, status |
| Notifications | type, title, message, read |
| ActivityLogs | action, entityType, details |
| Settings | key, value, category |

---

## 📡 API Documentation

### Authentication
- `POST /api/auth/register` — Register new user
- `POST /api/auth/[...nextauth]` — Login (credentials/Google)
- `POST /api/auth/forgot-password` — Request password reset
- `POST /api/auth/reset-password` — Reset password

### Jobs
- `GET /api/jobs` — List (public, paginated, filterable)
- `POST /api/jobs` — Create (recruiter/admin)
- `GET/PUT/DELETE /api/jobs/:id` — CRUD single job

### Applications
- `GET/POST /api/applications` — List/Apply
- `PATCH /api/applications/:id/status` — Update status
- `DELETE /api/applications/:id` — Withdraw

### Other Endpoints
- `POST /api/resumes` — Upload & parse resume
- `POST /api/resumes/:id/match` — Match resume to job
- `GET/POST /api/interviews` — Interview management
- `GET/POST /api/assessments` — Assessment management
- `GET/POST /api/offers` — Offer letter management
- `GET/POST /api/feedback` — Interview feedback
- `GET/PUT /api/notifications` — Notifications
- `GET /api/search?q=query` — Global search
- `POST /api/payments/create-order` — Razorpay order
- `GET /api/admin/users` — Admin: user management

---

## 👥 User Roles

| Role | Capabilities |
|------|-------------|
| **Candidate** | Profile, resume, apply, track, assessments, offers |
| **Recruiter** | Post jobs, manage pipeline, interviews, emails, offers |
| **Hiring Manager** | Review candidates, approve hiring, feedback, analytics |
| **Interviewer** | View interviews, submit feedback, score candidates |
| **Admin** | Full control: users, companies, settings, audit logs |

---

## 🔑 Sample Credentials

After running `npx tsx src/scripts/seed.ts`:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@hiresmart.com | Admin@123 |
| Recruiter | recruiter@hiresmart.com | Recruiter@123 |
| Hiring Manager | manager@hiresmart.com | Manager@123 |
| Interviewer | interviewer@hiresmart.com | Interviewer@123 |
| Candidate | candidate@hiresmart.com | Candidate@123 |

---

## 🌐 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect to [Vercel](https://vercel.com)
3. Add environment variables
4. Deploy

---

Built with ❤️ for DevFusion 4.O Hackathon | Next.js • TypeScript • MongoDB • AI
