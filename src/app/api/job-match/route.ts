import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";

import { gemini } from "@/lib/gemini";

export const runtime = "nodejs";

const jobMatchSchema = {
  type: "object",

  properties: {
    matchScore: {
      type: "number",
    },

    matchLevel: {
      type: "string",
    },

    matchedSkills: {
      type: "array",
      items: {
        type: "string",
      },
    },

    missingSkills: {
      type: "array",
      items: {
        type: "string",
      },
    },

    matchingKeywords: {
      type: "array",
      items: {
        type: "string",
      },
    },

    missingKeywords: {
      type: "array",
      items: {
        type: "string",
      },
    },

    strengths: {
      type: "array",
      items: {
        type: "string",
      },
    },

    recommendations: {
      type: "array",
      items: {
        type: "string",
      },
    },

    summary: {
      type: "string",
    },
  },

  required: [
    "matchScore",
    "matchLevel",
    "matchedSkills",
    "missingSkills",
    "matchingKeywords",
    "missingKeywords",
    "strengths",
    "recommendations",
    "summary",
  ],
};

export async function POST(request: Request) {
  try {
    // -------------------------------------------------------
    // AUTH
    // -------------------------------------------------------

    const { isAuthenticated } = await auth();

    if (!isAuthenticated) {
      return NextResponse.json(
        {
          error: "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    // -------------------------------------------------------
    // REQUEST DATA
    // -------------------------------------------------------

    const body = await request.json();

    const resumeText =
      typeof body.resumeText === "string"
        ? body.resumeText.trim()
        : "";

    const jobDescription =
      typeof body.jobDescription === "string"
        ? body.jobDescription.trim()
        : "";

    // -------------------------------------------------------
    // VALIDATION
    // -------------------------------------------------------

    if (!resumeText) {
      return NextResponse.json(
        {
          error: "Resume text is required.",
        },
        {
          status: 400,
        }
      );
    }

    if (!jobDescription) {
      return NextResponse.json(
        {
          error: "Job description is required.",
        },
        {
          status: 400,
        }
      );
    }

    if (jobDescription.length < 50) {
      return NextResponse.json(
        {
          error:
            "Please provide a more detailed job description.",
        },
        {
          status: 400,
        }
      );
    }

    // Keep prompts reasonably sized.
    const limitedResumeText =
      resumeText.slice(0, 30000);

    const limitedJobDescription =
      jobDescription.slice(0, 20000);

    // -------------------------------------------------------
    // GEMINI PROMPT
    // -------------------------------------------------------

    const prompt = `
You are an expert technical recruiter and ATS specialist.

Compare the candidate's resume against the provided job description.

Your analysis must be based ONLY on the information provided.

Do not invent skills, experience, projects, certifications,
or qualifications that are not supported by the resume.

==================================================
CANDIDATE RESUME
==================================================

${limitedResumeText}

==================================================
JOB DESCRIPTION
==================================================

${limitedJobDescription}

==================================================
MATCH ANALYSIS
==================================================

Calculate a realistic matchScore from 0 to 100.

Consider:

1. Required technical skills
2. Programming languages
3. Frameworks
4. Databases
5. Tools
6. APIs
7. Experience requirements
8. Project relevance
9. Education requirements
10. Important job-specific keywords

Do NOT simply count the number of matching words.

Give more importance to required skills and core technologies.

==================================================
MATCH LEVEL
==================================================

Use one of these values:

Excellent Match
Good Match
Moderate Match
Low Match

Use:

90-100 = Excellent Match
75-89 = Good Match
55-74 = Moderate Match
0-54 = Low Match

==================================================
MATCHED SKILLS
==================================================

List technologies, programming languages,
frameworks, databases, tools, and other relevant
skills that are clearly supported by the resume
and relevant to the job description.

==================================================
MISSING SKILLS
==================================================

List important job requirements that are missing
from the resume.

Do not include a skill as missing if the resume
clearly demonstrates that skill under a different
reasonable name.

==================================================
MATCHING KEYWORDS
==================================================

List important keywords that appear in both
the resume and job description.

==================================================
MISSING KEYWORDS
==================================================

List important job-specific keywords that could
reasonably be added to the resume IF they are
genuinely relevant to the candidate.

Do not recommend unrelated technologies.

==================================================
STRENGTHS
==================================================

Explain why the candidate is a good fit based
on evidence in the resume.

==================================================
RECOMMENDATIONS
==================================================

Give practical recommendations to improve the
candidate's match for this specific job.

Examples:

- Add relevant technologies that the candidate
  genuinely knows.
- Improve project descriptions.
- Highlight relevant experience.
- Add measurable achievements.
- Reorganize skills around the job requirements.
- Prepare for missing technical requirements.

Never tell the candidate to falsely claim experience.

==================================================
SUMMARY
==================================================

Write a concise explanation of how well the
candidate matches this particular job.

Return ONLY valid JSON matching the provided schema.
`;

    // -------------------------------------------------------
    // GEMINI
    // -------------------------------------------------------

    const response =
      await gemini.models.generateContent({
        model: "gemini-3.6-flash",

        contents: prompt,

        config: {
          responseMimeType: "application/json",
          responseSchema: jobMatchSchema,
        },
      });

    const output = response.text;

    if (!output) {
      throw new Error(
        "Gemini returned an empty job match analysis."
      );
    }

    const result = JSON.parse(output);

    // -------------------------------------------------------
    // SAFE RESPONSE
    // -------------------------------------------------------

    const matchScore =
      typeof result.matchScore === "number"
        ? Math.min(
            Math.max(result.matchScore, 0),
            100
          )
        : 0;

    const safeResult = {
      matchScore,

      matchLevel:
        typeof result.matchLevel === "string"
          ? result.matchLevel
          : "Low Match",

      matchedSkills:
        Array.isArray(result.matchedSkills)
          ? result.matchedSkills
          : [],

      missingSkills:
        Array.isArray(result.missingSkills)
          ? result.missingSkills
          : [],

      matchingKeywords:
        Array.isArray(result.matchingKeywords)
          ? result.matchingKeywords
          : [],

      missingKeywords:
        Array.isArray(result.missingKeywords)
          ? result.missingKeywords
          : [],

      strengths:
        Array.isArray(result.strengths)
          ? result.strengths
          : [],

      recommendations:
        Array.isArray(result.recommendations)
          ? result.recommendations
          : [],

      summary:
        typeof result.summary === "string"
          ? result.summary
          : "",
    };

    return NextResponse.json({
      success: true,
      result: safeResult,
    });
  } catch (error) {
    console.error(
      "Gemini job match error:",
      error
    );

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to analyze job description.",
      },
      {
        status: 500,
      }
    );
  }
}