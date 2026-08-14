import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Application } from "@/models/Application";
import { Job } from "@/models/Job";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 },
      );
    }

    await connectDB();
    const application = await Application.findById(id)
      .populate("job")
      .populate("candidate", "name email avatar")
      .populate("resume")
      .lean();

    if (!application) {
      return NextResponse.json(
        { success: false, error: "Application not found" },
        { status: 404 },
      );
    }

    // Auth check logic can be added here if needed

    return NextResponse.json({ success: true, data: application });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Internal Server Error" },
      { status: 500 },
    );
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "candidate") {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 403 },
      );
    }

    await connectDB();
    const application = await Application.findOne({
      _id: id,
      candidate: session.user.id,
    });

    if (!application) {
      return NextResponse.json(
        { success: false, error: "Application not found or unauthorized" },
        { status: 404 },
      );
    }

    await Application.findByIdAndDelete(id);

    // Decrement applicant count
    await Job.findByIdAndUpdate(application.job, {
      $inc: { applicantCount: -1 },
    });

    return NextResponse.json({
      success: true,
      message: "Application withdrawn successfully",
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Internal Server Error" },
      { status: 500 },
    );
  }
}
