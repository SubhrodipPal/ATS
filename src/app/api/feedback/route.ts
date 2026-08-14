import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";

export async function GET(req: NextRequest) {
  return NextResponse.json({ feedback: [] });
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await req.json();
    return NextResponse.json(
      { message: "Feedback submitted successfully", data: body },
      { status: 201 },
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to submit feedback" },
      { status: 500 },
    );
  }
}
