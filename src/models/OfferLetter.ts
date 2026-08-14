import mongoose, { Document, Schema, Model } from "mongoose";

export enum OfferStatus {
  DRAFT = "draft",
  SENT = "sent",
  ACCEPTED = "accepted",
  REJECTED = "rejected",
  EXPIRED = "expired",
}

export interface IOfferLetter extends Document {
  application: mongoose.Types.ObjectId;
  candidate: mongoose.Types.ObjectId;
  candidateName: string;
  role: string;
  department?: string;
  salary: number;
  currency: string;
  joiningDate: Date;
  location: string;
  benefits: string[];
  templateContent: string;
  status: OfferStatus;
  sentAt?: Date;
  respondedAt?: Date;
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const OfferLetterSchema = new Schema<IOfferLetter>(
  {
    application: {
      type: Schema.Types.ObjectId,
      ref: "Application",
      required: true,
      index: true,
    },
    candidate: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    candidateName: { type: String, required: true },
    role: { type: String, required: true },
    department: { type: String },
    salary: { type: Number, required: true },
    currency: { type: String, required: true },
    joiningDate: { type: Date, required: true },
    location: { type: String, required: true },
    benefits: [{ type: String }],
    templateContent: { type: String, required: true },
    status: {
      type: String,
      enum: Object.values(OfferStatus),
      default: OfferStatus.DRAFT,
      index: true,
    },
    sentAt: { type: Date },
    respondedAt: { type: Date },
    createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true },
);

export const OfferLetter: Model<IOfferLetter> =
  mongoose.models.OfferLetter ||
  mongoose.model<IOfferLetter>("OfferLetter", OfferLetterSchema);
