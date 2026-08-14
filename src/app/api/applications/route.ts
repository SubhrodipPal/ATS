import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Application } from "@/models/Application";
import { Job } from "@/models/Job";
import { z } from "zod";

const applicationSchema = z.object({
  jobId: z.string().min(1, "Job ID is required"),
  resumeId: z.string().optional(),
  coverLetter: z.string().optional(),
});

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 },
      );
    }

    await connectDB();
    const url = new URL(req.url);
    const page = parseInt(url.searchParams.get("page") || "1");
    const limit = parseInt(url.searchParams.get("limit") || "10");
    const status = url.searchParams.get("status");
    const jobId = url.searchParams.get("jobId");

    const query: any = {};
    if (status) query.status = status;

    // Role based filtering
    if (session.user.role === "candidate") {
      query.candidate = session.user.id;
    } else if (session.user.role === "recruiter") {
      // Get all jobs by this recruiter to filter applications
      const recruiterJobs = await Job.find({ postedBy: session.user.id })
        .select("_id")
        .lean();
      const jobIds = recruiterJobs.map((j) => j._id);
      query.job = { $in: jobIds };
      if (jobId) query.job = jobId; // Override if specific job requested
    }

    const skip = (page - 1) * limit;

    const [applications, total] = await Promise.all([
      Application.find(query)
        .populate("job", "title company location employmentType")
        .populate("candidate", "name email avatar")
        .populate("resume")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Application.countDocuments(query),
    ]);

    return NextResponse.json({
      success: true,
      data: applications,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error: any) {
    console.error("Fetch Applications Error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Internal Server Error" },
      { status: 500 },
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "candidate") {
      return NextResponse.json(
        { success: false, error: "Unauthorized, only candidates can apply" },
        { status: 403 },
      );
    }

    await connectDB();
    const body = await req.json();
    const validatedData = applicationSchema.parse(body);

    // Check if already applied
    const existing = await Application.findOne({
      job: validatedData.jobId,
      candidate: session.user.id,
    });

    if (existing) {
      return NextResponse.json(
        { success: false, error: "Already applied for this job" },
        { status: 400 },
      );
    }

    const application = await Application.create({
      job: validatedData.jobId,
      candidate: session.user.id,
      resume: validatedData.resumeId,
      coverLetter: validatedData.coverLetter,
      status: "applied",
    });

    // Increment applicant count on Job
    await Job.findByIdAndUpdate(validatedData.jobId, {
      $inc: { applicantCount: 1 },
    });

    // TODO: Create notification for job poster

    return NextResponse.json(
      { success: true, data: application },
      { status: 201 },
    );
  } catch (error: any) {
    console.error("Create Application Error:", error);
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
