import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";

export async function GET(req: NextRequest) {
  try {
    return NextResponse.json({
      assessments: [
        {
          _id: "1",
          title: "Frontend Skills",
          duration: 60,
          status: "published",
          questionsCount: 10,
        },
      ],
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch assessments" },
      { status: 500 },
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await req.json();
    return NextResponse.json(
      { message: "Assessment created", data: body },
      { status: 201 },
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create assessment" },
      { status: 500 },
    );
  }
}
