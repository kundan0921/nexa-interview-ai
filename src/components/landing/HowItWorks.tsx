"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

import Container from "@/components/shared/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import { howItWorksSteps } from "@/data/how-it-works";

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden py-28"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-[140px]" />

      <Container>
        <SectionHeading
          badge="How It Works"
          title="From Preparation to Interview-Ready"
          description="A simple five-step process that turns your resume and goals into personalized interview preparation."
        />

        {/* Desktop Timeline */}
        <div className="relative hidden lg:block">
          {/* Connecting line */}
          <div className="absolute left-[10%] right-[10%] top-8 h-px bg-border" />

          {/* Animated progress line */}
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute left-[10%] top-8 h-px bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-500"
          />

          <div className="relative grid grid-cols-5 gap-6">
            {howItWorksSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.12,
                  }}
                  className="relative text-center"
                >
                  {/* Step icon */}
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-blue-500/30 bg-background shadow-lg shadow-blue-500/10">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-500/10 text-blue-500">
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>

                  <div className="mt-8">
                    <span className="text-sm font-semibold text-blue-500">
                      STEP {step.number}
                    </span>

                    <h3 className="mt-2 text-lg font-bold">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Mobile / Tablet Timeline */}
        <div className="relative lg:hidden">
          {/* Vertical line */}
          <div className="absolute bottom-8 left-7 top-8 w-px bg-border" />

          <div className="space-y-10">
            {howItWorksSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  className="relative flex gap-6"
                >
                  {/* Icon */}
                  <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-blue-500/30 bg-background shadow-lg">
                    <Icon className="h-5 w-5 text-blue-500" />
                  </div>

                  {/* Content */}
                  <div className="pb-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-blue-500" />

                      <span className="text-xs font-semibold text-blue-500">
                        STEP {step.number}
                      </span>
                    </div>

                    <h3 className="mt-2 text-lg font-bold">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}