import mongoose, { Document, Schema, Model } from "mongoose";

export enum MeetingType {
  ZOOM = "zoom",
  GOOGLE_MEET = "google_meet",
  TEAMS = "teams",
  IN_PERSON = "in_person",
}

export enum InterviewStatus {
  SCHEDULED = "scheduled",
  COMPLETED = "completed",
  CANCELLED = "cancelled",
  RESCHEDULED = "rescheduled",
}

export interface IInterview extends Document {
  application: mongoose.Types.ObjectId;
  interviewer: mongoose.Types.ObjectId;
  scheduledAt: Date;
  duration: number; // in minutes
  meetingLink?: string;
  meetingType: MeetingType;
  status: InterviewStatus;
  notes?: string;
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const InterviewSchema = new Schema<IInterview>(
  {
    application: {
      type: Schema.Types.ObjectId,
      ref: "Application",
      required: true,
      index: true,
    },
    interviewer: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    scheduledAt: { type: Date, required: true },
    duration: { type: Number, required: true },
    meetingLink: { type: String },
    meetingType: {
      type: String,
      enum: Object.values(MeetingType),
      required: true,
    },
    status: {
      type: String,
      enum: Object.values(InterviewStatus),
      default: InterviewStatus.SCHEDULED,
      index: true,
    },
    notes: { type: String },
    createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true },
);

export const Interview: Model<IInterview> =
  mongoose.models.Interview ||
  mongoose.model<IInterview>("Interview", InterviewSchema);
