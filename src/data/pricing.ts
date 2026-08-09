import { Check } from "lucide-react";

export const pricingPlans = [
  {
    name: "Free",
    description: "Start preparing for your next interview.",
    price: "$0",
    period: "/month",
    popular: false,
    cta: "Start Free",
    features: [
      "Basic resume analysis",
      "5 interview sessions per month",
      "Basic AI feedback",
      "Interview question practice",
    ],
  },
  {
    name: "Pro",
    description: "Everything you need for serious preparation.",
    price: "$19",
    period: "/month",
    popular: true,
    cta: "Start Pro",
    features: [
      "Unlimited interview sessions",
      "Advanced resume analysis",
      "AI mock interviews",
      "Voice interview practice",
      "Advanced performance analytics",
      "Personalized preparation roadmap",
    ],
  },
  {
    name: "Enterprise",
    description: "Powerful preparation tools for teams.",
    price: "Custom",
    period: "",
    popular: false,
    cta: "Contact Us",
    features: [
      "Everything in Pro",
      "Team management",
      "Advanced analytics",
      "Custom interview programs",
      "Dedicated support",
      "Custom integrations",
    ],
  },
] as const;