import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Application } from "@/models/Application";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const session = await getServerSession(authOptions);
    if (
      !session ||
      !["recruiter", "admin", "hiring_manager"].includes(session.user.role)
    ) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 403 },
      );
    }

    await connectDB();
    const { status, notes } = await req.json();

    if (!status) {
      return NextResponse.json(
        { success: false, error: "Status is required" },
        { status: 400 },
      );
    }

    const application = await Application.findById(id);
    if (!application) {
      return NextResponse.json(
        { success: false, error: "Application not found" },
        { status: 404 },
      );
    }

    // Add to status history
    application.statusHistory = application.statusHistory || [];
    application.statusHistory.push({
      status,
      notes,
      changedBy: session.user.id as any,
      changedAt: new Date(),
    });

    application.status = status;
    await application.save();

    // TODO: Create notification for candidate

    return NextResponse.json({ success: true, data: application });
  } catch (error: any) {
    console.error("Update Application Status Error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Internal Server Error" },
      { status: 500 },
    );
  }
}
