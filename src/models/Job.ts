import mongoose, { Document, Schema, Model } from "mongoose";

export enum EmploymentType {
  FULL_TIME = "full-time",
  PART_TIME = "part-time",
  CONTRACT = "contract",
  INTERNSHIP = "internship",
}

export enum WorkMode {
  REMOTE = "remote",
  HYBRID = "hybrid",
  ONSITE = "onsite",
}

export enum JobStatus {
  DRAFT = "draft",
  ACTIVE = "active",
  CLOSED = "closed",
  PAUSED = "paused",
}

export interface IJob extends Document {
  title: string;
  department?: string;
  location?: string;
  salaryMin?: number;
  salaryMax?: number;
  currency: string;
  experienceMin?: number;
  experienceMax?: number;
  skills: string[];
  employmentType?: EmploymentType;
  workMode?: WorkMode;
  deadline?: Date;
  description: string;
  requirements: string[];
  benefits: string[];
  status: JobStatus;
  company: mongoose.Types.ObjectId;
  postedBy: mongoose.Types.ObjectId;
  applicantCount: number;
  createdAt: Date;
  updatedAt: Date;
}

const JobSchema = new Schema<IJob>(
  {
    title: { type: String, required: true, index: true },
    department: { type: String },
    location: { type: String },
    salaryMin: { type: Number },
    salaryMax: { type: Number },
    currency: { type: String, default: "USD" },
    experienceMin: { type: Number },
    experienceMax: { type: Number },
    skills: [{ type: String, index: true }],
    employmentType: { type: String, enum: Object.values(EmploymentType) },
    workMode: { type: String, enum: Object.values(WorkMode) },
    deadline: { type: Date },
    description: { type: String, required: true },
    requirements: [{ type: String }],
    benefits: [{ type: String }],
    status: {
      type: String,
      enum: Object.values(JobStatus),
      default: JobStatus.DRAFT,
      index: true,
    },
    company: {
      type: Schema.Types.ObjectId,
      ref: "Company",
      required: true,
      index: true,
    },
    postedBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
    applicantCount: { type: Number, default: 0 },
  },
  { timestamps: true },
);

export const Job: Model<IJob> =
  mongoose.models.Job || mongoose.model<IJob>("Job", JobSchema);
