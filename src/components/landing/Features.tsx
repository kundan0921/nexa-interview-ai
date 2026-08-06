"use client";

import { motion } from "framer-motion";

import Container from "@/components/shared/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import FeatureCard from "./FeatureCard";

import { features } from "@/constants/features";

export default function Features() {
  return (
    <section
      id="features"
      className="py-28"
    >
      <Container>
        <SectionHeading
          badge="Features"
          title="Everything You Need To Ace Your Interview"
          description="Powerful AI tools designed to help you prepare, practice, and succeed."
        />

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            show: {
              transition: {
                staggerChildren: 0.1,
              },
            },
          }}
          className="grid gap-6 md:grid-cols-2 xl:grid-cols-4"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={{
                hidden: {
                  opacity: 0,
                  y: 40,
                },
                show: {
                  opacity: 1,
                  y: 0,
                },
              }}
            >
              <FeatureCard {...feature} />
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}