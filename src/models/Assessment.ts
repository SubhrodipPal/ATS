import mongoose, { Document, Schema, Model } from "mongoose";

export enum QuestionType {
  MCQ = "mcq",
  CODING = "coding",
  SQL = "sql",
  DEBUGGING = "debugging",
}

export enum Difficulty {
  EASY = "easy",
  MEDIUM = "medium",
  HARD = "hard",
}

export enum AssessmentStatus {
  DRAFT = "draft",
  ACTIVE = "active",
  ARCHIVED = "archived",
}

export interface IQuestion {
  type: QuestionType;
  question: string;
  options?: string[];
  correctAnswer: string;
  testCases?: any[]; // specify structure as needed
  points: number;
  difficulty: Difficulty;
}

export interface IAssessment extends Document {
  title: string;
  description: string;
  duration: number; // minutes
  questions: IQuestion[];
  createdBy: mongoose.Types.ObjectId;
  job?: mongoose.Types.ObjectId;
  status: AssessmentStatus;
  totalPoints: number;
  passingScore: number;
  createdAt: Date;
  updatedAt: Date;
}

const AssessmentSchema = new Schema<IAssessment>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    duration: { type: Number, required: true },
    questions: [
      {
        type: {
          type: String,
          enum: Object.values(QuestionType),
          required: true,
        },
        question: { type: String, required: true },
        options: [{ type: String }],
        correctAnswer: { type: String, required: true },
        testCases: [{ type: Schema.Types.Mixed }],
        points: { type: Number, required: true },
        difficulty: {
          type: String,
          enum: Object.values(Difficulty),
          required: true,
        },
      },
    ],
    createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
    job: { type: Schema.Types.ObjectId, ref: "Job" },
    status: {
      type: String,
      enum: Object.values(AssessmentStatus),
      default: AssessmentStatus.DRAFT,
      index: true,
    },
    totalPoints: { type: Number, required: true },
    passingScore: { type: Number, required: true },
  },
  { timestamps: true },
);

export const Assessment: Model<IAssessment> =
  mongoose.models.Assessment ||
  mongoose.model<IAssessment>("Assessment", AssessmentSchema);
