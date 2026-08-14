import mongoose, { Document, Schema, Model } from "mongoose";

export enum AttemptStatus {
  IN_PROGRESS = "in_progress",
  SUBMITTED = "submitted",
  EVALUATED = "evaluated",
  TIMED_OUT = "timed_out",
}

export interface IAnswer {
  questionIndex: number;
  answer: string;
  isCorrect: boolean;
  points: number;
}

export interface IAssessmentAttempt extends Document {
  assessment: mongoose.Types.ObjectId;
  candidate: mongoose.Types.ObjectId;
  answers: IAnswer[];
  totalScore: number;
  percentage: number;
  tabSwitchCount: number;
  startedAt: Date;
  submittedAt?: Date;
  status: AttemptStatus;
  timeSpent: number; // in seconds
}

const AssessmentAttemptSchema = new Schema<IAssessmentAttempt>(
  {
    assessment: {
      type: Schema.Types.ObjectId,
      ref: "Assessment",
      required: true,
      index: true,
    },
    candidate: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    answers: [
      {
        questionIndex: { type: Number, required: true },
        answer: { type: String, required: true },
        isCorrect: { type: Boolean, required: true },
        points: { type: Number, required: true },
      },
    ],
    totalScore: { type: Number, default: 0 },
    percentage: { type: Number, default: 0 },
    tabSwitchCount: { type: Number, default: 0 },
    startedAt: { type: Date, required: true, default: Date.now },
    submittedAt: { type: Date },
    status: {
      type: String,
      enum: Object.values(AttemptStatus),
      default: AttemptStatus.IN_PROGRESS,
      index: true,
    },
    timeSpent: { type: Number, default: 0 },
  },
  { timestamps: true },
);

export const AssessmentAttempt: Model<IAssessmentAttempt> =
  mongoose.models.AssessmentAttempt ||
  mongoose.model<IAssessmentAttempt>(
    "AssessmentAttempt",
    AssessmentAttemptSchema,
  );
