import mongoose, { Document, Schema, Model } from "mongoose";

export interface IEducation {
  institution: string;
  degree: string;
  field: string;
  startDate?: Date;
  endDate?: Date;
}

export interface IExperience {
  company: string;
  title: string;
  description?: string;
  startDate?: Date;
  endDate?: Date;
}

export interface IProject {
  name: string;
  description?: string;
  url?: string;
}

export interface IMatchResult {
  jobId: mongoose.Types.ObjectId;
  matchPercentage: number;
  missingSkills: string[];
  strengths: string[];
  weakAreas: string[];
  recommendation: string;
}

export interface IResume extends Document {
  candidate: mongoose.Types.ObjectId;
  fileUrl: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  parsedData: {
    name?: string;
    email?: string;
    phone?: string;
    skills: string[];
    education: IEducation[];
    experience: IExperience[];
    projects: IProject[];
    certifications: string[];
    languages: string[];
    totalExperience?: number;
  };
  aiScore?: number;
  matchResults: IMatchResult[];
  createdAt: Date;
  updatedAt: Date;
}

const ResumeSchema = new Schema<IResume>(
  {
    candidate: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    fileUrl: { type: String, required: true },
    fileName: { type: String, required: true },
    fileType: { type: String, required: true },
    fileSize: { type: Number, required: true },
    parsedData: {
      name: { type: String },
      email: { type: String },
      phone: { type: String },
      skills: [{ type: String }],
      education: [
        {
          institution: { type: String },
          degree: { type: String },
          field: { type: String },
          startDate: { type: Date },
          endDate: { type: Date },
        },
      ],
      experience: [
        {
          company: { type: String },
          title: { type: String },
          description: { type: String },
          startDate: { type: Date },
          endDate: { type: Date },
        },
      ],
      projects: [
        {
          name: { type: String },
          description: { type: String },
          url: { type: String },
        },
      ],
      certifications: [{ type: String }],
      languages: [{ type: String }],
      totalExperience: { type: Number },
    },
    aiScore: { type: Number, min: 0, max: 100 },
    matchResults: [
      {
        jobId: { type: Schema.Types.ObjectId, ref: "Job" },
        matchPercentage: { type: Number },
        missingSkills: [{ type: String }],
        strengths: [{ type: String }],
        weakAreas: [{ type: String }],
        recommendation: { type: String },
      },
    ],
  },
  { timestamps: true },
);

export const Resume: Model<IResume> =
  mongoose.models.Resume || mongoose.model<IResume>("Resume", ResumeSchema);
