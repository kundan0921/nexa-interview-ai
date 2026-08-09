"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

import Container from "@/components/shared/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden py-28"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/4 top-1/2 -z-10 h-[400px] w-[400px] -translate-y-1/2 rounded-full bg-blue-500/10 blur-[140px]" />

      <Container>
        <SectionHeading
          badge="Testimonials"
          title="Built for Better Interview Preparation"
          description="See how a structured, AI-powered preparation experience can help candidates practice with more confidence."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.article
              key={testimonial.name}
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
                margin: "-80px",
              }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
              whileHover={{
                y: -6,
              }}
              className="group relative rounded-3xl border bg-background/70 p-7 shadow-sm backdrop-blur-xl transition-shadow hover:shadow-xl"
            >
              {/* Quote icon */}
              <div className="absolute right-6 top-6 opacity-10 transition-opacity group-hover:opacity-20">
                <Quote className="h-12 w-12" />
              </div>

              {/* Rating */}
              <div className="flex gap-1">
                {Array.from({
                  length: testimonial.rating,
                }).map((_, starIndex) => (
                  <Star
                    key={starIndex}
                    className="h-4 w-4 fill-current text-yellow-500"
                  />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="mt-6 text-[15px] leading-7 text-muted-foreground">
                “{testimonial.quote}”
              </blockquote>

              {/* User */}
              <div className="mt-7 flex items-center gap-4 border-t pt-6">
                <Avatar className="h-11 w-11">
                  <AvatarFallback className="bg-blue-500/10 font-semibold text-blue-500">
                    {testimonial.avatar}
                  </AvatarFallback>
                </Avatar>

                <div>
                  <p className="font-semibold">
                    {testimonial.name}
                  </p>

                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </p>

                  <p className="text-xs text-muted-foreground/70">
                    {testimonial.company}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}