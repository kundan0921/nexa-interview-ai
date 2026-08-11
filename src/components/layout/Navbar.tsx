"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import {
  Show,
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/nextjs";

const navLinks = [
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
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMobileMenu = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5"
          onClick={closeMobileMenu}
        >
          <div className="relative h-10 w-10">
            <Image
              src="/Nexora.png"
              alt="Nexora logo"
              fill
              priority
              sizes="40px"
              className="object-contain"
            />
          </div>

          <div className="flex flex-col leading-none">
            <span className="text-base font-bold tracking-tight sm:text-lg">
              NexaInterview
            </span>

            <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.18em] text-muted-foreground sm:text-[10px]">
              AI Interview Platform
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Desktop Authentication */}
        <div className="hidden items-center gap-3 lg:flex">

          {/* Logged Out */}
          <Show when="signed-out">
            <SignInButton mode="redirect">
              <button
                type="button"
                className="rounded-xl px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                Sign In
              </button>
            </SignInButton>

            <SignUpButton mode="redirect">
              <button
                type="button"
                className="rounded-xl bg-foreground px-4 py-2 text-sm font-semibold text-background transition-all hover:-translate-y-0.5 hover:opacity-90"
              >
                Get Started
              </button>
            </SignUpButton>
          </Show>

          {/* Logged In */}
          <Show when="signed-in">
            <Link
              href="/dashboard"
              className="rounded-xl px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              Dashboard
            </Link>

           <UserButton
  appearance={{
    elements: {
      avatarBox: "h-9 w-9",
    },
  }}
/>
          </Show>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((open) => !open)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div className="border-t bg-background lg:hidden">
          <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6">

            <nav className="flex flex-col">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={closeMobileMenu}
                  className="border-b py-4 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Mobile Authentication */}
            <div className="mt-5">

              {/* Logged Out */}
              <Show when="signed-out">
                <div className="flex flex-col gap-3">

                  <SignInButton mode="redirect">
                    <button
                      type="button"
                      onClick={closeMobileMenu}
                      className="w-full rounded-xl border px-4 py-3 text-sm font-semibold transition-colors hover:bg-muted"
                    >
                      Sign In
                    </button>
                  </SignInButton>

                  <SignUpButton mode="redirect">
                    <button
                      type="button"
                      onClick={closeMobileMenu}
                      className="w-full rounded-xl bg-foreground px-4 py-3 text-sm font-semibold text-background transition-all hover:opacity-90"
                    >
                      Get Started
                    </button>
                  </SignUpButton>

                </div>
              </Show>

              {/* Logged In */}
              <Show when="signed-in">
                <div className="flex items-center justify-between rounded-xl border p-3">

                  <Link
                    href="/dashboard"
                    onClick={closeMobileMenu}
                    className="text-sm font-semibold"
                  >
                    Dashboard
                  </Link>

                  <UserButton
  appearance={{
    elements: {
      avatarBox: "h-9 w-9",
    },
  }}
/>

                </div>
              </Show>

            </div>
          </div>
        </div>
      )}
    </header>
  );
}