"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface Props {
  title: string;
  description: string;
  icon: React.ElementType;
}

export default function FeatureCard({
  title,
  description,
  icon: Icon,
}: Props) {
  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.02,
      }}
      transition={{
        duration: 0.2,
      }}
      className="group rounded-3xl border bg-background/70 p-7 backdrop-blur-xl transition-all"
    >
      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-500">
        <Icon className="h-7 w-7" />
      </div>

      <h3 className="text-xl font-bold">{title}</h3>

      <p className="mt-3 text-muted-foreground">
        {description}
      </p>

      <div className="mt-6 flex items-center gap-2 text-blue-500 opacity-0 transition group-hover:opacity-100">
        Learn More

        <ArrowUpRight className="h-4 w-4" />
      </div>
    </motion.div>
  );
}