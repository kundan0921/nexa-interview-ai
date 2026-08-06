"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles } from "lucide-react";

import Container from "@/components/shared/Container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-24 lg:py-36">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-blue-500/20 blur-[140px]" />
        <div className="absolute right-0 bottom-0 h-[300px] w-[300px] rounded-full bg-violet-500/20 blur-[120px]" />
      </div>

      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-6 gap-2 px-4 py-2">
              <Sparkles className="h-4 w-4" />
              AI Powered Interview Platform
            </Badge>

            <h1 className="text-5xl font-extrabold leading-tight lg:text-7xl">
              Ace Your
              <span className="block bg-gradient-to-r from-blue-500 to-violet-500 bg-clip-text text-transparent">
                Dream Interview
              </span>
              with AI
            </h1>

            <p className="mt-8 max-w-xl text-lg text-muted-foreground">
              Upload your resume, practice realistic mock interviews,
              receive AI-powered feedback, and improve your confidence
              before your next interview.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button size="lg">
                Start Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>

              <Button size="lg" variant="outline">
                <Play className="mr-2 h-4 w-4" />
                Watch Demo
              </Button>
            </div>

            <p className="mt-8 text-sm text-muted-foreground">
              ⭐ Trusted by 10,000+ developers preparing for interviews.
            </p>
          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="rounded-3xl border bg-background/60 p-8 shadow-2xl backdrop-blur">
              <h3 className="mb-8 text-xl font-bold">
                Dashboard Preview
              </h3>

              <div className="space-y-5">
                <div className="rounded-xl border p-4">
                  <div className="flex items-center justify-between">
                    <span>Resume Score</span>
                    <span className="font-bold text-green-500">91%</span>
                  </div>
                </div>

                <div className="rounded-xl border p-4">
                  <div className="flex items-center justify-between">
                    <span>Interview Score</span>
                    <span className="font-bold text-blue-500">87%</span>
                  </div>
                </div>

                <div className="rounded-xl border p-4">
                  <div className="flex items-center justify-between">
                    <span>Confidence</span>
                    <span className="font-bold text-violet-500">89%</span>
                  </div>
                </div>

                <div className="rounded-xl border p-4">
                  <div className="flex items-center justify-between">
                    <span>Practice Sessions</span>
                    <span className="font-bold">24</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}