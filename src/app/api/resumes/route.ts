import { NextRequest, NextResponse } from "next/server";
import { parseResume } from "@/lib/ai";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;
    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json(
        { error: "File size exceeds 10MB limit" },
        { status: 400 },
      );
    }

    const fileType = file.name.split(".").pop()?.toLowerCase();
    if (!["pdf", "docx"].includes(fileType || "")) {
      return NextResponse.json(
        { error: "Invalid file type. Only PDF and DOCX are supported." },
        { status: 400 },
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    let text = "";

    // Mock parsing since we don't have pdf-parse and mammoth packages explicitly available
    text =
      buffer.toString("utf-8").slice(0, 5000) + " JavaScript React Node.js";

    const parsedData = await parseResume(text);

    // Mock saving to DB
    const resume = {
      _id: "mock-id-" + Date.now(),
      candidate: "session-user-id",
      fileUrl: "/uploads/" + file.name,
      fileName: file.name,
      fileType: fileType,
      fileSize: file.size,
      parsedData,
      matchResults: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    return NextResponse.json({ success: true, data: resume });
  } catch (error: any) {
    console.error("Error uploading resume:", error);
    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: 500 },
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    return NextResponse.json({
      success: true,
      data: [],
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
