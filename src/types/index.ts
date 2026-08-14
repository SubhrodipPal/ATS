// User types
export type UserRole =
  "candidate" | "recruiter" | "hiring_manager" | "interviewer" | "admin";

export interface IUser {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  emailVerified: boolean;
  twoFactorEnabled: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Job types
export type EmploymentType =
  "full-time" | "part-time" | "contract" | "internship";
export type WorkMode = "remote" | "hybrid" | "onsite";
export type JobStatus = "draft" | "active" | "closed" | "paused";

export interface IJob {
  _id: string;
  title: string;
  department: string;
  location: string;
  salaryMin: number;
  salaryMax: number;
  currency: string;
  experienceMin: number;
  experienceMax: number;
  skills: string[];
  employmentType: EmploymentType;
  workMode: WorkMode;
  deadline: Date;
  description: string;
  requirements: string[];
  benefits: string[];
  status: JobStatus;
  company: ICompany | string;
  postedBy: IUser | string;
  applicantCount: number;
  createdAt: Date;
  updatedAt: Date;
}

// Application types
export type ApplicationStatus =
  | "applied"
  | "screening"
  | "shortlisted"
  | "technical_interview"
  | "hr_interview"
  | "offer"
  | "hired"
  | "rejected";

export interface IApplication {
  _id: string;
  candidate: IUser | string;
  job: IJob | string;
  resume?: IResume | string;
  coverLetter?: string;
  status: ApplicationStatus;
  appliedAt: Date;
  statusHistory: Array<{
    status: ApplicationStatus;
    changedAt: Date;
    changedBy: string;
  }>;
  notes?: string;
  source: "direct" | "referral" | "linkedin" | "other";
}

// Company types
export interface ICompany {
  _id: string;
  name: string;
  logo?: string;
  website?: string;
  industry: string;
  size: string;
  description: string;
  socialLinks?: {
    linkedin?: string;
    twitter?: string;
    facebook?: string;
  };
  locations: string[];
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

// Resume types
export interface ParsedResumeData {
  name?: string;
  email?: string;
  phone?: string;
  skills: string[];
  education: Array<{
    degree: string;
    institution: string;
    year: string;
    gpa?: string;
  }>;
  experience: Array<{
    title: string;
    company: string;
    duration: string;
    description: string;
  }>;
  projects: Array<{
    name: string;
    description: string;
    technologies: string[];
  }>;
  certifications: string[];
  languages: string[];
  totalExperience?: string;
}

export interface MatchResult {
  jobId: string;
  jobTitle?: string;
  matchPercentage: number;
  missingSkills: string[];
  strengths: string[];
  weakAreas: string[];
  recommendation: string;
}

export interface IResume {
  _id: string;
  candidate: string;
  fileUrl: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  parsedData?: ParsedResumeData;
  aiScore?: number;
  matchResults: MatchResult[];
  createdAt: Date;
  updatedAt: Date;
}

// Interview types
export type InterviewStatus =
  "scheduled" | "completed" | "cancelled" | "rescheduled";
export type MeetingType = "zoom" | "google_meet" | "teams" | "in_person";

export interface IInterview {
  _id: string;
  application: IApplication | string;
  interviewer: IUser | string;
  scheduledAt: Date;
  duration: number;
  meetingLink?: string;
  meetingType: MeetingType;
  status: InterviewStatus;
  notes?: string;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

// Assessment types
export type QuestionType = "mcq" | "coding" | "sql" | "debugging";
export type Difficulty = "easy" | "medium" | "hard";

export interface IQuestion {
  type: QuestionType;
  question: string;
  options?: string[];
  correctAnswer?: string;
  testCases?: Array<{ input: string; expectedOutput: string }>;
  points: number;
  difficulty: Difficulty;
}

export interface IAssessment {
  _id: string;
  title: string;
  description?: string;
  duration: number;
  questions: IQuestion[];
  createdBy: string;
  job?: string;
  status: "draft" | "active" | "archived";
  totalPoints: number;
  passingScore: number;
  createdAt: Date;
  updatedAt: Date;
}

// Feedback types
export type HireRecommendation =
  "strong_hire" | "hire" | "no_hire" | "strong_no_hire";

export interface IFeedback {
  _id: string;
  interview: string;
  interviewer: IUser | string;
  candidate: IUser | string;
  technicalSkills: number;
  communication: number;
  problemSolving: number;
  teamwork: number;
  leadership: number;
  overallRating: number;
  strengths?: string;
  weaknesses?: string;
  comments?: string;
  recommendation: HireRecommendation;
  createdAt: Date;
}

// Offer types
export type OfferStatus =
  "draft" | "sent" | "accepted" | "rejected" | "expired";

export interface IOfferLetter {
  _id: string;
  application: string;
  candidate: IUser | string;
  candidateName: string;
  role: string;
  department?: string;
  salary: number;
  currency: string;
  joiningDate: Date;
  location: string;
  benefits: string[];
  templateContent?: string;
  status: OfferStatus;
  sentAt?: Date;
  respondedAt?: Date;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

// Notification types
export type NotificationType =
  | "application_received"
  | "shortlisted"
  | "interview_scheduled"
  | "assessment_assigned"
  | "offer_sent"
  | "offer_accepted"
  | "offer_rejected"
  | "profile_update"
  | "general";

export interface INotification {
  _id: string;
  user: string;
  type: NotificationType;
  title: string;
  message: string;
  link?: string;
  read: boolean;
  createdAt: Date;
}

// Dashboard types
export interface DashboardStats {
  totalJobs: number;
  activeCandidates: number;
  todaysInterviews: number;
  pendingReviews: number;
  offerAcceptanceRate: number;
  hiringFunnel: {
    applied: number;
    screening: number;
    shortlisted: number;
    interview: number;
    offer: number;
    hired: number;
    rejected: number;
  };
}

// API Response types
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

// Pagination
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
