import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const session = await getServerSession();
    if (!session)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    return NextResponse.json({
      interview: {
        _id: id,
        scheduledAt: new Date().toISOString(),
        status: "scheduled",
      },
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch interview" },
      { status: 500 },
    );
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const session = await getServerSession();
    if (!session)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await req.json();
    return NextResponse.json({
      message: "Interview updated",
      id,
      data: body,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update interview" },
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
    const session = await getServerSession();
    if (!session)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    return NextResponse.json({ message: "Interview cancelled", id });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to cancel interview" },
      { status: 500 },
    );
  }
}
