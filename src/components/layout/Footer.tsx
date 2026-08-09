"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";

import Container from "@/components/shared/Container";

const footerLinks = {
  product: [
    {
      name: "Features",
      href: "#features",
    },
    {
      name: "How It Works",
      href: "#how-it-works",
    },
    {
      name: "Pricing",
      href: "#pricing",
    },
    {
      name: "FAQ",
      href: "#faq",
    },
  ],

  resources: [
    {
      name: "Interview Practice",
      href: "#features",
    },
    {
      name: "Resume Analyzer",
      href: "#features",
    },
    {
      name: "AI Mock Interview",
      href: "#features",
    },
    {
      name: "Career Coach",
      href: "#features",
    },
  ],

  company: [
    {
      name: "About",
      href: "#",
    },
    {
      name: "Contact",
      href: "mailto:hello@nexainterview.ai",
    },
    {
      name: "Careers",
      href: "#",
    },
  ],
};

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com",
    symbol: "GH",
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com",
    symbol: "in",
  },
  {
    name: "X",
    href: "https://x.com",
    symbol: "𝕏",
  },
];

export default function Footer() {
  return (
    <footer className="border-t bg-background">
      <Container>
        <div className="grid gap-12 py-16 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div className="max-w-sm">
            <Link
              href="/"
              className="inline-flex items-center gap-3"
            >
              {/* Nexora Logo */}
              <div className="relative h-12 w-12 overflow-hidden rounded-xl">
                <Image
                  src="/Nexora.png"
                  alt="Nexora logo"
                  fill
                  priority
                  className="object-contain"
                />
              </div>

              <span className="text-xl font-bold tracking-tight">
                NexaInterview
              </span>
            </Link>

            <p className="mt-5 text-sm leading-7 text-muted-foreground">
              AI-powered interview preparation designed to help you
              practice smarter, improve faster, and approach your next
              interview with confidence.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-2">
              {socialLinks.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border text-sm font-semibold text-muted-foreground transition-all hover:-translate-y-1 hover:bg-muted hover:text-foreground"
                >
                  {social.symbol}
                </Link>
              ))}

              {/* Email */}
              <Link
                href="mailto:hello@nexainterview.ai"
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-xl border text-muted-foreground transition-all hover:-translate-y-1 hover:bg-muted hover:text-foreground"
              >
                <Mail className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-sm font-semibold">
              Product
            </h3>

            <ul className="mt-5 space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-sm font-semibold">
              Resources
            </h3>

            <ul className="mt-5 space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold">
              Company
            </h3>

            <ul className="mt-5 space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.name}

                    {link.name === "Careers" && (
                      <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col gap-4 border-t py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} NexaInterview. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <Link
              href="#"
              className="transition-colors hover:text-foreground"
            >
              Privacy Policy
            </Link>

            <Link
              href="#"
              className="transition-colors hover:text-foreground"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}