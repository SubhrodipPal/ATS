import mongoose, { Document, Schema, Model } from "mongoose";

export enum CompanySize {
  S_1_10 = "1-10",
  S_11_50 = "11-50",
  S_51_200 = "51-200",
  S_201_500 = "201-500",
  S_501_1000 = "501-1000",
  S_1000_PLUS = "1000+",
}

export interface ICompany extends Document {
  name: string;
  logo?: string;
  website?: string;
  industry?: string;
  size?: CompanySize;
  description?: string;
  socialLinks?: {
    linkedin?: string;
    twitter?: string;
    facebook?: string;
  };
  locations: string[];
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const CompanySchema = new Schema<ICompany>(
  {
    name: { type: String, required: true, index: true },
    logo: { type: String },
    website: { type: String },
    industry: { type: String },
    size: { type: String, enum: Object.values(CompanySize) },
    description: { type: String },
    socialLinks: {
      linkedin: { type: String },
      twitter: { type: String },
      facebook: { type: String },
    },
    locations: [{ type: String }],
    createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true },
);

export const Company: Model<ICompany> =
  mongoose.models.Company || mongoose.model<ICompany>("Company", CompanySchema);
