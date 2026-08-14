import { NextRequest, NextResponse } from "next/server";
import { matchResumeToJob } from "@/lib/ai";
import { MatchResult, ParsedResumeData } from "@/types";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const { jobId } = await req.json();
    if (!jobId) {
      return NextResponse.json(
        { error: "Job ID is required" },
        { status: 400 },
      );
    }

    // Mock fetching resume and job from DB
    const mockResumeData: ParsedResumeData = {
      skills: ["React", "TypeScript", "Node.js"],
      education: [],
      experience: [],
      projects: [],
      certifications: [],
      languages: [],
    };
    const mockJobDescription =
      "Looking for a senior frontend developer with React and Next.js experience.";
    const mockRequiredSkills = ["React", "Next.js", "TypeScript"];

    const matchResult: MatchResult = await matchResumeToJob(
      mockResumeData,
      mockJobDescription,
      mockRequiredSkills,
    );
    matchResult.jobId = jobId;

    return NextResponse.json({ success: true, data: matchResult });
  } catch (error: any) {
    console.error("Error matching resume to job:", error);
    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: 500 },
    );
  }
}
