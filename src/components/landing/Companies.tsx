"use client";

import { motion } from "framer-motion";
import Container from "@/components/shared/Container";
import { companies } from "@/constants/companies";

export default function Companies() {
  return (
    <section className="border-y border-border/50 bg-muted/30 py-14">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="mb-10 text-center text-sm font-medium uppercase tracking-[0.25em] text-muted-foreground">
            Trusted by developers preparing for interviews at
          </p>

          <div className="relative overflow-hidden">
            <motion.div
              className="flex gap-6"
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                repeat: Infinity,
                duration: 20,
                ease: "linear",
              }}
            >
              {[...companies, ...companies].map((company, index) => (
                <div
                  key={`${company}-${index}`}
                  className="flex h-16 min-w-[180px] items-center justify-center rounded-xl border bg-background px-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <span className="text-lg font-semibold text-muted-foreground transition-colors hover:text-foreground">
                    {company}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}