import mongoose, { Document, Schema, Model } from "mongoose";

export enum Recommendation {
  STRONG_HIRE = "strong_hire",
  HIRE = "hire",
  NO_HIRE = "no_hire",
  STRONG_NO_HIRE = "strong_no_hire",
}

export interface IFeedback extends Document {
  interview: mongoose.Types.ObjectId;
  interviewer: mongoose.Types.ObjectId;
  candidate: mongoose.Types.ObjectId;
  technicalSkills: number; // 1-10
  communication: number; // 1-10
  problemSolving: number; // 1-10
  teamwork: number; // 1-10
  leadership: number; // 1-10
  overallRating: number; // 1-10
  strengths: string;
  weaknesses: string;
  comments: string;
  recommendation: Recommendation;
  createdAt: Date;
  updatedAt: Date;
}

const FeedbackSchema = new Schema<IFeedback>(
  {
    interview: {
      type: Schema.Types.ObjectId,
      ref: "Interview",
      required: true,
      index: true,
    },
    interviewer: { type: Schema.Types.ObjectId, ref: "User", required: true },
    candidate: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    technicalSkills: { type: Number, required: true, min: 1, max: 10 },
    communication: { type: Number, required: true, min: 1, max: 10 },
    problemSolving: { type: Number, required: true, min: 1, max: 10 },
    teamwork: { type: Number, required: true, min: 1, max: 10 },
    leadership: { type: Number, required: true, min: 1, max: 10 },
    overallRating: { type: Number, required: true, min: 1, max: 10 },
    strengths: { type: String, required: true },
    weaknesses: { type: String, required: true },
    comments: { type: String, required: true },
    recommendation: {
      type: String,
      enum: Object.values(Recommendation),
      required: true,
    },
  },
  { timestamps: true },
);

export const Feedback: Model<IFeedback> =
  mongoose.models.Feedback ||
  mongoose.model<IFeedback>("Feedback", FeedbackSchema);
