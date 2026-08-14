import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Job } from "@/models/Job";
import { z } from "zod";

const jobSchema = z.object({
  title: z.string().min(1, "Title is required"),
  department: z.string().optional(),
  location: z.string().min(1, "Location is required"),
  salaryMin: z.number().optional(),
  salaryMax: z.number().optional(),
  salaryCurrency: z.string().default("USD"),
  experienceMin: z.number().optional(),
  experienceMax: z.number().optional(),
  skills: z.array(z.string()).default([]),
  employmentType: z.enum(["Full-time", "Part-time", "Contract", "Internship"]),
  workMode: z.enum(["Remote", "Hybrid", "Onsite"]),
  deadline: z.string().optional(),
  description: z.string().min(10, "Description must be at least 10 characters"),
  requirements: z.array(z.string()).default([]),
  benefits: z.array(z.string()).default([]),
  company: z.string().min(1, "Company ID is required"),
  status: z.enum(["Draft", "Active", "Closed"]).default("Active"),
});

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const url = new URL(req.url);
    const page = parseInt(url.searchParams.get("page") || "1");
    const limit = parseInt(url.searchParams.get("limit") || "10");
    const search = url.searchParams.get("search");
    const status = url.searchParams.get("status") || "Active";
    const employmentType = url.searchParams.get("employmentType");
    const workMode = url.searchParams.get("workMode");
    const skills = url.searchParams.get("skills");
    const location = url.searchParams.get("location");
    const salaryMin = url.searchParams.get("salaryMin");
    const salaryMax = url.searchParams.get("salaryMax");
    const company = url.searchParams.get("company");

    const query: any = {};
    if (status) query.status = status;
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }
    if (employmentType)
      query.employmentType = { $in: employmentType.split(",") };
    if (workMode) query.workMode = { $in: workMode.split(",") };
    if (skills) query.skills = { $in: skills.split(",") };
    if (location) query.location = { $regex: location, $options: "i" };
    if (company) query.company = company;
    if (salaryMin) query.salaryMin = { $gte: parseInt(salaryMin) };
    if (salaryMax) query.salaryMax = { $lte: parseInt(salaryMax) };

    const skip = (page - 1) * limit;

    const [jobs, total] = await Promise.all([
      Job.find(query)
        .populate("company", "name logo website")
        .populate("postedBy", "name email avatar")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Job.countDocuments(query),
    ]);

    return NextResponse.json({
      success: true,
      data: jobs,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error: any) {
    console.error("Fetch Jobs Error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Internal Server Error" },
      { status: 500 },
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (
      !session ||
      (session.user.role !== "recruiter" && session.user.role !== "admin")
    ) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 403 },
      );
    }

    await connectDB();
    const body = await req.json();
    const validatedData = jobSchema.parse(body);

    const job = await Job.create({
      ...validatedData,
      postedBy: session.user.id,
    });

    return NextResponse.json({ success: true, data: job }, { status: 201 });
  } catch (error: any) {
    console.error("Create Job Error:", error);
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: error.errors },
        { status: 400 },
      );
    }
    return NextResponse.json(
      { success: false, error: error.message || "Internal Server Error" },
      { status: 500 },
    );
  }
}
