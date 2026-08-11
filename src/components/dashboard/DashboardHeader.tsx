"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { UserButton } from "@clerk/nextjs";

export default function DashboardHeader() {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-background px-4 sm:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-lg border lg:hidden"
          aria-label="Open dashboard menu"
        >
          <Menu className="h-4 w-4" />
        </button>

        <Link
          href="/dashboard"
          className="text-sm font-semibold lg:hidden"
        >
          NexaInterview
        </Link>

        <div className="hidden lg:block">
          <p className="text-sm font-medium">Dashboard</p>
          <p className="text-xs text-muted-foreground">
            Your interview preparation
          </p>
        </div>
      </div>

      <UserButton
        appearance={{
          elements: {
            avatarBox: "h-9 w-9",
          },
        }}
      />
    </header>
  );
}