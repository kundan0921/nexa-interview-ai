"use client";

import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Brain,
  BriefcaseBusiness,
  Clock3,
  Code2,
  FileText,
  MessageSquareText,
  Play,
  Sparkles,
  Target,
  Users,
} from "lucide-react";

const stats = [
  {
    label: "Interviews Completed",
    value: "0",
    description: "Start your first interview",
    icon: MessageSquareText,
  },
  {
    label: "Average Score",
    value: "--",
    description: "No scores yet",
    icon: Target,
  },
  {
    label: "Questions Answered",
    value: "0",
    description: "Keep practicing",
    icon: Brain,
  },
  {
    label: "Practice Time",
    value: "0h",
    description: "Total practice time",
    icon: Clock3,
  },
];

const recommendedPractice = [
  {
    title: "Technical Interview",
    description: "Test your technical knowledge",
    icon: Code2,
    href: "/dashboard/practice?type=technical",
  },
  {
    title: "Behavioral Interview",
    description: "Improve your communication",
    icon: Users,
    href: "/dashboard/practice?type=behavioral",
  },
  {
    title: "HR Interview",
    description: "Prepare for common HR questions",
    icon: BriefcaseBusiness,
    href: "/dashboard/practice?type=hr",
  },
  {
    title: "System Design",
    description: "Practice architecture questions",
    icon: BarChart3,
    href: "/dashboard/practice?type=system-design",
  },
];

export default function DashboardOverview() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      {/* ─────────────────────────────
          WELCOME
      ───────────────────────────── */}
      <section>
        <p className="text-sm font-medium text-muted-foreground">
          Your workspace
        </p>

        <div className="mt-1 flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Welcome back
          </h1>

          <span className="text-3xl" role="img" aria-label="waving hand">
            👋
          </span>
        </div>

        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
          Prepare for your next interview, practice with AI, and
          track your progress as you improve.
        </p>
      </section>

      {/* ─────────────────────────────
          STATS
      ───────────────────────────── */}
      <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="group rounded-2xl border bg-card p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    {stat.label}
                  </p>

                  <p className="mt-3 text-3xl font-bold tracking-tight">
                    {stat.value}
                  </p>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-muted">
                  <Icon className="h-5 w-5 text-muted-foreground" />
                </div>
              </div>

              <p className="mt-3 text-xs text-muted-foreground">
                {stat.description}
              </p>
            </div>
          );
        })}
      </section>

      {/* ─────────────────────────────
          MAIN CONTENT
      ───────────────────────────── */}
      <section className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(300px,0.8fr)]">
        {/* Start Interview */}
        <div className="relative overflow-hidden rounded-3xl border bg-card p-7 sm:p-9">
          {/* Decorative elements */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-muted/70 blur-3xl" />

          <div className="relative">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-foreground text-background">
              <Sparkles className="h-5 w-5" />
            </div>

            <p className="mt-6 text-sm font-medium text-muted-foreground">
              AI-powered practice
            </p>

            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              Ready to practice?
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
              Start a mock interview tailored to your role,
              experience, and goals. Get realistic questions and
              actionable feedback after every session.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/dashboard/practice"
                className="inline-flex items-center gap-2 rounded-xl bg-foreground px-5 py-3 text-sm font-semibold text-background transition-all hover:-translate-y-0.5 hover:opacity-90"
              >
                <Play className="h-4 w-4" />
                Start New Interview
              </Link>

              <Link
                href="/dashboard/resume"
                className="inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition-colors hover:bg-muted"
              >
                <FileText className="h-4 w-4" />
                Upload Resume
              </Link>
            </div>
          </div>
        </div>

        {/* Recommended Practice */}
        <div className="rounded-3xl border bg-card p-6 sm:p-7">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Practice
              </p>

              <h2 className="mt-1 text-lg font-bold">
                Recommended
              </h2>
            </div>

            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-muted">
              <Sparkles className="h-4 w-4" />
            </div>
          </div>

          <div className="mt-5 space-y-2">
            {recommendedPractice.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group flex items-center gap-3 rounded-2xl p-3 transition-colors hover:bg-muted"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border bg-background">
                    <Icon className="h-4 w-4 text-muted-foreground" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">
                      {item.title}
                    </p>

                    <p className="mt-0.5 truncate text-xs text-muted-foreground">
                      {item.description}
                    </p>
                  </div>

                  <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────
          RECENT INTERVIEWS
      ───────────────────────────── */}
      <section className="mt-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Activity
            </p>

            <h2 className="mt-1 text-xl font-bold tracking-tight">
              Recent Interviews
            </h2>
          </div>

          <Link
            href="/dashboard/history"
            className="hidden items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground sm:flex"
          >
            View history
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-4 rounded-3xl border bg-card">
          <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-muted">
              <MessageSquareText className="h-6 w-6 text-muted-foreground" />
            </div>

            <h3 className="mt-5 text-base font-semibold">
              No interviews yet
            </h3>

            <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
              Complete your first AI mock interview and your
              interview history will appear here.
            </p>

            <Link
              href="/dashboard/practice"
              className="mt-5 inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-muted"
            >
              Start practicing
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────
          PROGRESS TIP
      ───────────────────────────── */}
      <section className="mt-6">
        <div className="flex items-start gap-4 rounded-2xl border bg-muted/40 p-5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-background">
            <Target className="h-5 w-5" />
          </div>

          <div>
            <h3 className="text-sm font-semibold">
              Tip for your first interview
            </h3>

            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              Upload your resume first so your AI interviewer can
              generate questions based on your experience and
              target role.
            </p>

            <Link
              href="/dashboard/resume"
              className="mt-2 inline-flex items-center gap-1 text-sm font-semibold hover:underline"
            >
              Upload resume
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}