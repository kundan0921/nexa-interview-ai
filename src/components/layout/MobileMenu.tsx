"use client";

import Link from "next/link";
import { Menu } from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

import { Button } from "@/components/ui/button";

const links = [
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
    name: "Testimonials",
    href: "#testimonials",
  },
  {
    name: "FAQ",
    href: "#faq",
  },
];

export default function MobileMenu() {
  return (
    <Sheet>
      <SheetTrigger>
        <Menu className="h-5 w-5" />
        <span className="sr-only">Open menu</span>
      </SheetTrigger>

      <SheetContent side="right" className="w-[320px] sm:w-[380px]">
        <div className="mt-8 flex flex-col gap-6">
          <div>
            <p className="text-lg font-bold">
              NexaInterview AI
            </p>

            <p className="mt-1 text-sm text-muted-foreground">
              Prepare smarter. Interview better.
            </p>
          </div>

          <nav className="flex flex-col gap-2">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="rounded-lg px-3 py-3 text-base font-medium transition-colors hover:bg-muted hover:text-foreground"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="mt-auto flex flex-col gap-3 border-t pt-6">
            <Button variant="outline" className="w-full">
              Login
            </Button>

            <Button className="w-full">
              Start Free
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}