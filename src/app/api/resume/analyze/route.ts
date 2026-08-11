import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";

import { gemini } from "@/lib/gemini";
import { extractResumeText } from "@/lib/resume-parser";
import type { ResumeAnalysis } from "@/types/resume";

export const runtime = "nodejs";

/**
 * Gemini structured output schema.
 *
 * IMPORTANT:
 * - `required` must always be an array of strings.
 * - Nested objects also need their own `required` arrays.
 * - Do not put example values inside `required`.
 */
const resumeSchema = {
  type: "object",

  properties: {
    summary: {
      type: "string",
    },

    contact: {
      type: "object",

      properties: {
        name: {
          type: "string",
        },

        email: {
          type: "string",
        },

        phone: {
          type: "string",
        },

        location: {
          type: "string",
        },

        linkedin: {
          type: "string",
        },

        github: {
          type: "string",
        },
      },

      required: [
        "name",
        "email",
        "phone",
        "location",
        "linkedin",
        "github",
      ],
    },

    /**
     * ATS SCORE
     */
    atsScore: {
      type: "number",
    },

    /**
     * ATS BREAKDOWN
     */
    atsBreakdown: {
      type: "object",

      properties: {
        keywords: {
          type: "number",
        },

        skills: {
          type: "number",
        },

        experience: {
          type: "number",
        },

        projects: {
          type: "number",
        },

        formatting: {
          type: "number",
        },
      },

      required: [
        "keywords",
        "skills",
        "experience",
        "projects",
        "formatting",
      ],
    },

    /**
     * Missing ATS keywords
     */
    missingKeywords: {
      type: "array",

      items: {
        type: "string",
      },
    },

    /**
     * ATS recommendations
     */
    atsRecommendations: {
      type: "array",

      items: {
        type: "string",
      },
    },

    /**
     * SKILLS
     */
    skills: {
      type: "object",

      properties: {
        technical: {
          type: "array",

          items: {
            type: "string",
          },
        },

        tools: {
          type: "array",

          items: {
            type: "string",
          },
        },

        soft: {
          type: "array",

          items: {
            type: "string",
          },
        },
      },

      required: [
        "technical",
        "tools",
        "soft",
      ],
    },

    /**
     * EXPERIENCE
     */
    experience: {
      type: "array",

      items: {
        type: "object",

        properties: {
          company: {
            type: "string",
          },

          role: {
            type: "string",
          },

          duration: {
            type: "string",
          },

          description: {
            type: "string",
          },
        },

        required: [
          "company",
          "role",
          "duration",
          "description",
        ],
      },
    },

    /**
     * EDUCATION
     */
    education: {
      type: "array",

      items: {
        type: "object",

        properties: {
          institution: {
            type: "string",
          },

          degree: {
            type: "string",
          },

          field: {
            type: "string",
          },

          duration: {
            type: "string",
          },
        },

        required: [
          "institution",
          "degree",
          "field",
          "duration",
        ],
      },
    },

    /**
     * PROJECTS
     */
    projects: {
      type: "array",

      items: {
        type: "object",

        properties: {
          name: {
            type: "string",
          },

          description: {
            type: "string",
          },

          technologies: {
            type: "array",

            items: {
              type: "string",
            },
          },
        },

        required: [
          "name",
          "description",
          "technologies",
        ],
      },
    },

    /**
     * CERTIFICATIONS
     */
    certifications: {
      type: "array",

      items: {
        type: "string",
      },
    },

    /**
     * STRENGTHS
     */
    strengths: {
      type: "array",

      items: {
        type: "string",
      },
    },

    /**
     * IMPROVEMENTS
     */
    improvements: {
      type: "array",

      items: {
        type: "string",
      },
    },

    /**
     * RECOMMENDED ROLES
     */
    recommendedRoles: {
      type: "array",

      items: {
        type: "string",
      },
    },
  },

  /**
   * IMPORTANT:
   * Every required field is a STRING.
   */
  required: [
    "summary",
    "contact",
    "atsScore",
    "atsBreakdown",
    "missingKeywords",
    "atsRecommendations",
    "skills",
    "experience",
    "education",
    "projects",
    "certifications",
    "strengths",
    "improvements",
    "recommendedRoles",
  ],
};

export async function POST(request: Request) {
  try {
    /**
     * ---------------------------------------------------------
     * AUTHENTICATION
     * ---------------------------------------------------------
     */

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

    /**
     * ---------------------------------------------------------
     * FORM DATA
     * ---------------------------------------------------------
     */

    const formData = await request.formData();

    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        {
          error: "No resume file was provided.",
        },
        {
          status: 400,
        }
      );
    }

    /**
     * ---------------------------------------------------------
     * FILE VALIDATION
     * ---------------------------------------------------------
     */

    if (file.size === 0) {
      return NextResponse.json(
        {
          error: "The uploaded file is empty.",
        },
        {
          status: 400,
        }
      );
    }

    /**
     * Maximum 5 MB
     */
    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json(
        {
          error: "Resume must be smaller than 5 MB.",
        },
        {
          status: 400,
        }
      );
    }

    const fileName = file.name.toLowerCase();

    const supported =
      fileName.endsWith(".pdf") ||
      fileName.endsWith(".docx");

    if (!supported) {
      return NextResponse.json(
        {
          error: "Only PDF and DOCX files are supported.",
        },
        {
          status: 400,
        }
      );
    }

    /**
     * ---------------------------------------------------------
     * EXTRACT RESUME TEXT
     * ---------------------------------------------------------
     */

    const resumeText = await extractResumeText(file);

    if (!resumeText || resumeText.length < 50) {
      return NextResponse.json(
        {
          error:
            "We couldn't extract enough readable text from this resume.",
        },
        {
          status: 422,
        }
      );
    }

    /**
     * Prevent extremely large prompts.
     */
    const limitedResumeText = resumeText.slice(0, 30000);

    /**
     * ---------------------------------------------------------
     * GEMINI PROMPT
     * ---------------------------------------------------------
     */

    const prompt = `
You are an expert ATS resume analyzer and technical recruiter.

Analyze the resume below carefully.

Your task is to extract accurate information from the resume and evaluate its ATS compatibility.

IMPORTANT RULES:

1. Use ONLY information that can reasonably be supported by the resume.
2. Do not invent companies, jobs, technologies, certifications, education, achievements, or experience.
3. If information is missing, return an empty string or empty array.
4. Keep technical technologies separate from general tools where possible.
5. Keep the analysis realistic.
6. Do not give an artificially high ATS score.
7. Return valid JSON matching the provided response schema.

==================================================
ATS ANALYSIS
==================================================

Evaluate the resume for Applicant Tracking System compatibility.

Return an overall "atsScore" from 0 to 100.

The score should represent the overall quality of the resume for ATS-based screening.

Evaluate these five categories independently from 0 to 100:

KEYWORDS:
Evaluate how effectively the resume uses relevant technical and job-related keywords.

SKILLS:
Evaluate the quality, relevance, clarity, and coverage of the technical skills.

EXPERIENCE:
Evaluate how clearly professional/internship experience demonstrates responsibilities, technologies, achievements, and impact.

PROJECTS:
Evaluate project relevance, technical depth, technologies, responsibilities, and measurable outcomes.

FORMATTING:
Evaluate whether the resume content appears easy for an ATS to parse based on the extracted text.

Consider:
- clear section headings
- readable structure
- consistent information
- absence of problematic formatting
- logical ordering
- clean text extraction

Do not claim a formatting problem without evidence in the extracted resume.

==================================================
ATS SCORE GUIDELINES
==================================================

0-39:
Very weak ATS compatibility.

40-59:
Needs significant improvement.

60-74:
Moderate ATS compatibility.

75-84:
Good ATS compatibility.

85-94:
Very strong ATS compatibility.

95-100:
Exceptional ATS compatibility.

The overall score should be realistic.

Do not automatically give a score above 80 simply because the candidate has many technologies.

==================================================
MISSING KEYWORDS
==================================================

Identify relevant technical or job-related keywords that could strengthen the resume.

Only recommend keywords that are reasonably relevant to the candidate's education, projects, skills, and likely entry-level software roles.

Do not randomly add unrelated technologies.

Return them in:

"missingKeywords"

==================================================
ATS RECOMMENDATIONS
==================================================

Provide practical recommendations that can improve ATS compatibility.

Examples may include:

- Adding measurable project results
- Improving project descriptions
- Adding relevant technical keywords
- Improving consistency
- Adding testing technologies when genuinely relevant
- Adding CI/CD or cloud technologies when genuinely relevant
- Improving action verbs
- Clarifying internship responsibilities

Do not recommend technologies simply for the sake of increasing the keyword count.

Return recommendations in:

"atsRecommendations"

==================================================
RESUME INFORMATION
==================================================

Extract:

SUMMARY

Create a concise professional summary based on the candidate's actual resume.

CONTACT

Extract:
- name
- email
- phone
- location
- LinkedIn
- GitHub

SKILLS

Separate into:
- technical
- tools
- soft skills

EXPERIENCE

Extract:
- company
- role
- duration
- description

If there is no professional experience, return an empty array.

EDUCATION

Extract:
- institution
- degree
- field
- duration

PROJECTS

Extract:
- project name
- project description
- technologies

CERTIFICATIONS

Extract certification names and relevant dates if present.

STRENGTHS

List genuine strengths supported by the resume.

IMPROVEMENTS

List areas where the resume can be improved.

RECOMMENDED ROLES

Recommend realistic entry-level roles based on the actual resume.

==================================================
RESUME START
==================================================

${limitedResumeText}

==================================================
RESUME END
==================================================
`;

    /**
     * ---------------------------------------------------------
     * GEMINI REQUEST
     * ---------------------------------------------------------
     */

    const response = await gemini.models.generateContent({
      model: "gemini-3.6-flash",

      contents: prompt,

      config: {
        responseMimeType: "application/json",
        responseSchema: resumeSchema,
      },
    });

    /**
     * ---------------------------------------------------------
     * GEMINI RESPONSE
     * ---------------------------------------------------------
     */

    const output = response.text;

    if (!output) {
      throw new Error(
        "Gemini returned an empty analysis."
      );
    }

    /**
     * Parse Gemini JSON.
     */
    const analysis = JSON.parse(
      output
    ) as ResumeAnalysis;

    /**
     * ---------------------------------------------------------
     * SAFETY DEFAULTS
     * ---------------------------------------------------------
     *
     * These protect the UI if Gemini somehow returns
     * incomplete data.
     */

    const safeAnalysis: ResumeAnalysis = {
      ...analysis,

      atsScore:
        typeof analysis.atsScore === "number"
          ? Math.min(
              Math.max(analysis.atsScore, 0),
              100
            )
          : 0,

      atsBreakdown: {
        keywords:
          typeof analysis.atsBreakdown?.keywords ===
          "number"
            ? Math.min(
                Math.max(
                  analysis.atsBreakdown.keywords,
                  0
                ),
                100
              )
            : 0,

        skills:
          typeof analysis.atsBreakdown?.skills ===
          "number"
            ? Math.min(
                Math.max(
                  analysis.atsBreakdown.skills,
                  0
                ),
                100
              )
            : 0,

        experience:
          typeof analysis.atsBreakdown?.experience ===
          "number"
            ? Math.min(
                Math.max(
                  analysis.atsBreakdown.experience,
                  0
                ),
                100
              )
            : 0,

        projects:
          typeof analysis.atsBreakdown?.projects ===
          "number"
            ? Math.min(
                Math.max(
                  analysis.atsBreakdown.projects,
                  0
                ),
                100
              )
            : 0,

        formatting:
          typeof analysis.atsBreakdown?.formatting ===
          "number"
            ? Math.min(
                Math.max(
                  analysis.atsBreakdown.formatting,
                  0
                ),
                100
              )
            : 0,
      },

      missingKeywords:
        Array.isArray(analysis.missingKeywords)
          ? analysis.missingKeywords
          : [],

      atsRecommendations:
        Array.isArray(
          analysis.atsRecommendations
        )
          ? analysis.atsRecommendations
          : [],

      skills: {
        technical:
          analysis.skills?.technical ?? [],

        tools:
          analysis.skills?.tools ?? [],

        soft:
          analysis.skills?.soft ?? [],
      },

      experience:
        Array.isArray(analysis.experience)
          ? analysis.experience
          : [],

      education:
        Array.isArray(analysis.education)
          ? analysis.education
          : [],

      projects:
        Array.isArray(analysis.projects)
          ? analysis.projects
          : [],

      certifications:
        Array.isArray(analysis.certifications)
          ? analysis.certifications
          : [],

      strengths:
        Array.isArray(analysis.strengths)
          ? analysis.strengths
          : [],

      improvements:
        Array.isArray(analysis.improvements)
          ? analysis.improvements
          : [],

      recommendedRoles:
        Array.isArray(analysis.recommendedRoles)
          ? analysis.recommendedRoles
          : [],
    };

    /**
     * ---------------------------------------------------------
     * RETURN RESULT
     * ---------------------------------------------------------
     */

    return NextResponse.json({
      success: true,
      analysis: safeAnalysis,
    });
  } catch (error) {
    console.error(
      "Gemini resume analysis error:",
      error
    );

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to analyze resume.",
      },
      {
        status: 500,
      }
    );
  }
}