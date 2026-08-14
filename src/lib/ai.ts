import { ParsedResumeData, MatchResult } from "@/types";

const COMMON_SKILLS = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Python",
  "Java",
  "C++",
  "MongoDB",
  "PostgreSQL",
  "MySQL",
  "AWS",
  "Docker",
  "Git",
  "HTML",
  "CSS",
  "Tailwind",
  "Redux",
  "Express",
  "GraphQL",
  "REST API",
  "SQL",
  "Linux",
  "Kubernetes",
  "CI/CD",
  "Agile",
  "Scrum",
  "Machine Learning",
  "TensorFlow",
  "Angular",
  "Vue.js",
  "Spring Boot",
  "Django",
  "Flask",
  "Firebase",
  "Supabase",
  "Figma",
  "Photoshop",
];

export async function parseResume(text: string): Promise<ParsedResumeData> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (apiKey) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `Parse the following resume text and extract the information into a JSON object with this exact structure:
                {
                  "name": "string (optional)",
                  "email": "string (optional)",
                  "phone": "string (optional)",
                  "skills": ["string"],
                  "education": [{"degree": "string", "institution": "string", "year": "string"}],
                  "experience": [{"title": "string", "company": "string", "duration": "string", "description": "string"}],
                  "projects": [],
                  "certifications": [],
                  "languages": []
                }
                
                Resume Text:
                ${text}
                
                Return ONLY the raw JSON string.`,
                  },
                ],
              },
            ],
          }),
        },
      );

      const data = await response.json();
      if (data.candidates?.[0]?.content?.parts?.[0]?.text) {
        let jsonStr = data.candidates[0].content.parts[0].text;
        jsonStr = jsonStr
          .replace(/```json/g, "")
          .replace(/```/g, "")
          .trim();
        return JSON.parse(jsonStr) as ParsedResumeData;
      }
    } catch (error) {
      console.error("Error with Gemini API:", error);
      // Fallback to mock
    }
  }

  // Mock implementation
  const skills = COMMON_SKILLS.filter((skill) =>
    new RegExp(
      `\\b${skill.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`,
      "i",
    ).test(text),
  );

  const emailMatch = text.match(
    /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/,
  );
  const phoneMatch = text.match(
    /(?:\+\d{1,3}[- ]?)?\(?\d{3}\)?[- ]?\d{3}[- ]?\d{4}/,
  );

  return {
    name: "Parsed Candidate",
    email: emailMatch ? emailMatch[0] : undefined,
    phone: phoneMatch ? phoneMatch[0] : undefined,
    skills,
    education: [
      {
        degree: "B.S. Computer Science",
        institution: "University of Technology",
        year: "2020",
      },
    ],
    experience: [
      {
        title: "Software Engineer",
        company: "Tech Corp",
        duration: "2020 - Present",
        description: "Developed scalable web applications.",
      },
    ],
    projects: [],
    certifications: [],
    languages: [],
  };
}

export async function matchResumeToJob(
  resumeData: ParsedResumeData,
  jobDescription: string,
  requiredSkills: string[],
): Promise<MatchResult> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (apiKey) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `Match the following resume against the job description and required skills. Return a JSON object with this exact structure:
                {
                  "matchPercentage": number (0-100),
                  "missingSkills": ["string"],
                  "strengths": ["string"],
                  "weakAreas": ["string"],
                  "recommendation": "string"
                }
                
                Resume Data:
                ${JSON.stringify(resumeData)}
                
                Job Description:
                ${jobDescription}
                
                Required Skills:
                ${requiredSkills.join(", ")}
                
                Return ONLY the raw JSON string.`,
                  },
                ],
              },
            ],
          }),
        },
      );

      const data = await response.json();
      if (data.candidates?.[0]?.content?.parts?.[0]?.text) {
        let jsonStr = data.candidates[0].content.parts[0].text;
        jsonStr = jsonStr
          .replace(/```json/g, "")
          .replace(/```/g, "")
          .trim();
        const result = JSON.parse(jsonStr);
        return {
          ...result,
          jobId: "",
        } as MatchResult;
      }
    } catch (error) {
      console.error("Error with Gemini API:", error);
      // Fallback to mock
    }
  }

  // Mock implementation
  const resumeSkills = resumeData.skills.map((s) => s.toLowerCase());
  const missingSkills = requiredSkills.filter(
    (s) => !resumeSkills.includes(s.toLowerCase()),
  );
  const matchedSkills = requiredSkills.length - missingSkills.length;

  let matchPercentage =
    requiredSkills.length > 0
      ? Math.round((matchedSkills / requiredSkills.length) * 100)
      : 85;

  return {
    jobId: "", // To be filled by caller
    matchPercentage,
    missingSkills,
    strengths: [
      "Relevant educational background",
      "Strong foundation in required tech stack",
    ],
    weakAreas: missingSkills.length > 0 ? ["Missing some key skills"] : [],
    recommendation:
      matchPercentage >= 75
        ? "Strong candidate, proceed to interview"
        : "Consider for junior roles or reject",
  };
}
