export interface ResumeAnalysis {
  summary: string;

  contact: {
    name: string;
    email: string;
    phone: string;
    location: string;
    linkedin: string;
    github: string;
  };

  atsScore: number;

  atsBreakdown: {
    keywords: number;
    skills: number;
    experience: number;
    projects: number;
    formatting: number;
  };

  missingKeywords: string[];

  atsRecommendations: string[];

  skills: {
    technical: string[];
    tools: string[];
    soft: string[];
  };

  experience: {
    company: string;
    role: string;
    duration: string;
    description: string;
  }[];

  education: {
    institution: string;
    degree: string;
    field: string;
    duration: string;
  }[];

  projects: {
    name: string;
    description: string;
    technologies: string[];
  }[];

  certifications: string[];

  strengths: string[];

  improvements: string[];

  recommendedRoles: string[];
}