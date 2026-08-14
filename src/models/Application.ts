import mongoose, { Document, Schema, Model } from "mongoose";

export enum ApplicationStatus {
  APPLIED = "applied",
  SCREENING = "screening",
  SHORTLISTED = "shortlisted",
  TECHNICAL_INTERVIEW = "technical_interview",
  HR_INTERVIEW = "hr_interview",
  OFFER = "offer",
  HIRED = "hired",
  REJECTED = "rejected",
}

export enum ApplicationSource {
  DIRECT = "direct",
  REFERRAL = "referral",
  LINKEDIN = "linkedin",
  OTHER = "other",
}

export interface IStatusHistory {
  status: ApplicationStatus;
  notes?: string;
  changedAt: Date;
  changedBy: mongoose.Types.ObjectId;
}

export interface IApplication extends Document {
  candidate: mongoose.Types.ObjectId;
  job: mongoose.Types.ObjectId;
  resume: mongoose.Types.ObjectId;
  coverLetter?: string;
  status: ApplicationStatus;
  appliedAt: Date;
  statusHistory: IStatusHistory[];
  notes?: string;
  source?: ApplicationSource;
  createdAt: Date;
  updatedAt: Date;
}

const ApplicationSchema = new Schema<IApplication>(
  {
    candidate: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    job: {
      type: Schema.Types.ObjectId,
      ref: "Job",
      required: true,
      index: true,
    },
    resume: { type: Schema.Types.ObjectId, ref: "Resume", required: true },
    coverLetter: { type: String },
    status: {
      type: String,
      enum: Object.values(ApplicationStatus),
      default: ApplicationStatus.APPLIED,
      index: true,
    },
    appliedAt: { type: Date, default: Date.now },
    statusHistory: [
      {
        status: {
          type: String,
          enum: Object.values(ApplicationStatus),
          required: true,
        },
        notes: { type: String },
        changedAt: { type: Date, default: Date.now },
        changedBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
      },
    ],
    notes: { type: String },
    source: {
      type: String,
      enum: Object.values(ApplicationSource),
      default: ApplicationSource.DIRECT,
    },
  },
  { timestamps: true },
);

ApplicationSchema.index({ candidate: 1, job: 1 }, { unique: true });

export const Application: Model<IApplication> =
  mongoose.models.Application ||
  mongoose.model<IApplication>("Application", ApplicationSchema);
