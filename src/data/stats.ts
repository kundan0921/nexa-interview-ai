import {
  Users,
  MessageSquare,
  Target,
  Star,
} from "lucide-react";

export const stats = [
  {
    value: 10000,
    suffix: "+",
    label: "Learners",
    description: "Preparing for their next opportunity",
    icon: Users,
  },
  {
    value: 50000,
    suffix: "+",
    label: "Practice Sessions",
    description: "Interview sessions powered by AI",
    icon: MessageSquare,
  },
  {
    value: 95,
    suffix: "%",
    label: "Preparation Focus",
    description: "Built around personalized practice",
    icon: Target,
  },
  {
    value: 4.9,
    suffix: "/5",
    label: "Experience Rating",
    description: "Designed for a better preparation experience",
    icon: Star,
  },
] as const;