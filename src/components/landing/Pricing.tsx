"use client";

import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";

import Container from "@/components/shared/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import { pricingPlans } from "@/data/pricing";

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="relative overflow-hidden py-28"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/10 blur-[150px]" />

      <Container>
        <SectionHeading
          badge="Pricing"
          title="Choose the Plan That Fits Your Preparation"
          description="Start for free and upgrade when you need more powerful interview preparation tools."
        />

        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-3">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{
                opacity: 0,
                y: 35,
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
                delay: index * 0.1,
              }}
              whileHover={{
                y: -8,
              }}
              className={`relative flex flex-col rounded-3xl border p-8 shadow-sm backdrop-blur-xl transition-shadow hover:shadow-2xl ${
                plan.popular
                  ? "border-blue-500/50 bg-blue-500/[0.04] shadow-blue-500/10"
                  : "bg-background/70"
              }`}
            >
              {/* Popular badge */}
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 gap-1 px-4 py-1">
                  <Sparkles className="h-3.5 w-3.5" />
                  Most Popular
                </Badge>
              )}

              <div>
                <h3 className="text-2xl font-bold">
                  {plan.name}
                </h3>

                <p className="mt-3 min-h-[48px] text-sm leading-6 text-muted-foreground">
                  {plan.description}
                </p>
              </div>

              {/* Price */}
              <div className="mt-8 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold tracking-tight">
                  {plan.price}
                </span>

                {plan.period && (
                  <span className="text-sm text-muted-foreground">
                    {plan.period}
                  </span>
                )}
              </div>

              {/* CTA */}
              <Button
                className="mt-8 w-full"
                variant={plan.popular ? "default" : "outline"}
              >
                {plan.cta}
              </Button>

              {/* Features */}
              <div className="mt-8 border-t pt-8">
                <p className="mb-5 text-sm font-semibold">
                  What's included
                </p>

                <ul className="space-y-4">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-muted-foreground"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-500/10 text-blue-500">
                        <Check className="h-3.5 w-3.5" />
                      </span>

                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-10 text-center text-sm text-muted-foreground"
        >
          No credit card required to start. Upgrade or cancel anytime.
        </motion.p>
      </Container>
    </section>
  );
}