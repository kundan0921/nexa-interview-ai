"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

import Container from "@/components/shared/Container";
import { Button } from "@/components/ui/button";

export default function CTA() {
  return (
    <section className="relative overflow-hidden py-28">
      {/* Background glows */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/20 blur-[140px]" />

      <div className="pointer-events-none absolute left-0 top-1/2 -z-10 h-[250px] w-[250px] -translate-y-1/2 rounded-full bg-violet-500/20 blur-[100px]" />

      <Container>
        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            margin: "-100px",
          }}
          transition={{
            duration: 0.7,
          }}
          className="relative overflow-hidden rounded-[2rem] border bg-background/70 px-6 py-16 text-center shadow-2xl backdrop-blur-xl sm:px-12 lg:px-20 lg:py-20"
        >
          {/* Decorative elements */}
          <div className="pointer-events-none absolute -left-20 -top-20 h-40 w-40 rounded-full bg-blue-500/10 blur-3xl" />

          <div className="pointer-events-none absolute -bottom-20 -right-20 h-40 w-40 rounded-full bg-violet-500/10 blur-3xl" />

          {/* Badge */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.9,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              delay: 0.15,
            }}
            className="relative mx-auto mb-6 flex w-fit items-center gap-2 rounded-full border bg-background/80 px-4 py-2 text-sm font-medium shadow-sm"
          >
            <Sparkles className="h-4 w-4 text-blue-500" />

            Start Your Preparation
          </motion.div>

          {/* Heading */}
          <h2 className="relative mx-auto max-w-4xl text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Ready to Ace Your{" "}
            <span className="bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-500 bg-clip-text text-transparent">
              Next Interview?
            </span>
          </h2>

          {/* Description */}
          <p className="relative mx-auto mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            Practice smarter, improve your answers, and build the confidence
            you need to walk into your next interview prepared.
          </p>

          {/* CTA */}
          <div className="relative mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              className="group min-w-[200px]"
            >
              Start Preparing Free

              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>

          {/* Trust text */}
          <p className="relative mt-5 text-sm text-muted-foreground">
            No credit card required · Start practicing in minutes
          </p>
        </motion.div>
      </Container>
    </section>
  );
}