"use client";

import { motion } from "framer-motion";
import { HelpCircle } from "lucide-react";

import Container from "@/components/shared/Container";
import SectionHeading from "@/components/shared/SectionHeading";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { faqItems } from "@/data/faq";

export default function FAQ() {
  return (
    <section
      id="faq"
      className="relative overflow-hidden py-28"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute right-0 top-1/2 -z-10 h-[400px] w-[400px] -translate-y-1/2 rounded-full bg-blue-500/10 blur-[140px]" />

      <Container>
        <SectionHeading
          badge="FAQ"
          title="Frequently Asked Questions"
          description="Everything you need to know about preparing with NexaInterview AI."
        />

        <div className="mx-auto max-w-4xl">
          <Accordion className="w-full">
            {faqItems.map((item, index) => (
              <motion.div
                key={item.question}
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  margin: "-60px",
                }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.06,
                }}
              >
                <AccordionItem
                  value={`item-${index}`}
                  className="mb-4 rounded-2xl border bg-background/70 px-6 backdrop-blur-xl"
                >
                  <AccordionTrigger className="py-6 text-left text-base font-semibold hover:no-underline">
                    <span className="flex items-center gap-3">
                      <HelpCircle className="h-5 w-5 shrink-0 text-blue-500" />

                      {item.question}
                    </span>
                  </AccordionTrigger>

                  <AccordionContent className="pb-6 pl-8 pr-4 text-sm leading-7 text-muted-foreground">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </div>
      </Container>
    </section>
  );
}