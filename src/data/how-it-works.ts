import {
  FileUp,
  Brain,
  MessageSquareText,
  BarChart3,
  Target,
} from "lucide-react";

export const howItWorksSteps = [
  {
    number: "01",
    title: "Upload Your Resume",
    description:
      "Upload your resume and tell NexaInterview what role you're preparing for.",
    icon: FileUp,
  },
  {
    number: "02",
    title: "AI Analyzes Your Profile",
    description:
      "Our AI analyzes your experience, skills, projects, and target role to personalize your preparation.",
    icon: Brain,
  },
  {
    number: "03",
    title: "Practice Your Interview",
    description:
      "Practice realistic HR, behavioral, technical, and coding questions with an AI interviewer.",
    icon: MessageSquareText,
  },
  {
    number: "04",
    title: "Get Instant Feedback",
    description:
      "Receive detailed feedback on your answers, communication, confidence, and technical accuracy.",
    icon: BarChart3,
  },
  {
    number: "05",
    title: "Track Your Progress",
    description:
      "Monitor your scores, identify weak areas, and follow your personalized improvement roadmap.",
    icon: Target,
  },
] as const;