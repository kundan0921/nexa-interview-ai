"use client";

import { useState } from "react";
import {
  CheckCircle2,
  ClipboardCheck,
  Loader2,
  Target,
  TrendingUp,
  XCircle,
} from "lucide-react";

interface JobMatchResult {
  matchScore: number;
  matchLevel: string;
  matchedSkills: string[];
  missingSkills: string[];
  matchingKeywords: string[];
  missingKeywords: string[];
  strengths: string[];
  recommendations: string[];
  summary: string;
}

interface JobMatcherProps {
  resumeText: string;
}

function ScoreBar({
  label,
  score,
}: {
  label: string;
  score: number;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">
          {label}
        </span>

        <span className="text-sm font-semibold">
          {score}%
        </span>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-primary transition-all duration-700"
          style={{
            width: `${score}%`,
          }}
        />
      </div>
    </div>
  );
}

export default function JobMatcher({
  resumeText,
}: JobMatcherProps) {
  const [jobDescription, setJobDescription] =
    useState("");

  const [result, setResult] =
    useState<JobMatchResult | null>(null);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  async function handleAnalyze() {
    setError("");
    setResult(null);

    if (!jobDescription.trim()) {
      setError(
        "Please paste a job description first."
      );
      return;
    }

    if (!resumeText.trim()) {
      setError(
        "Please upload and analyze your resume first."
      );
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "/api/job-match",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            resumeText,
            jobDescription,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ||
            "Failed to analyze job description."
        );
      }

      setResult(data.result);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="mb-2 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Target className="h-5 w-5" />
          </div>

          <h1 className="text-2xl font-bold">
            Job Description Matcher
          </h1>
        </div>

        <p className="text-muted-foreground">
          Compare your resume with a specific job
          description and discover your match score.
        </p>
      </div>

      {/* Job Description Input */}
      <section className="rounded-2xl border bg-card p-6 shadow-sm">
        <div className="mb-4">
          <h2 className="text-lg font-semibold">
            Paste Job Description
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Paste the complete job description below.
          </p>
        </div>

        <textarea
          value={jobDescription}
          onChange={(event) =>
            setJobDescription(event.target.value)
          }
          placeholder="Paste the job description here..."
          className="min-h-[280px] w-full resize-y rounded-xl border bg-background p-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
        />

        <div className="mt-4 flex items-center justify-between gap-4">
          <span className="text-xs text-muted-foreground">
            {jobDescription.length} characters
          </span>

          <button
            type="button"
            onClick={handleAnalyze}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <ClipboardCheck className="h-4 w-4" />
                Analyze Job Match
              </>
            )}
          </button>
        </div>

        {error && (
          <div className="mt-4 rounded-xl border border-destructive/20 bg-destructive/5 p-4 text-sm text-destructive">
            {error}
          </div>
        )}
      </section>

      {/* Results */}
      {result && (
        <div className="space-y-6">
          {/* Score */}
          <section className="rounded-2xl border bg-card p-6 shadow-sm">
            <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
              <div className="flex flex-col items-center justify-center rounded-2xl border bg-muted/20 p-6">
                <div className="flex h-36 w-36 flex-col items-center justify-center rounded-full border-8 border-primary/20">
                  <span className="text-4xl font-bold">
                    {result.matchScore}
                  </span>

                  <span className="text-sm text-muted-foreground">
                    / 100
                  </span>
                </div>

                <p className="mt-4 font-semibold">
                  {result.matchLevel}
                </p>
              </div>

              <div className="flex flex-col justify-center">
                <div className="mb-5 flex items-center gap-3">
                  <TrendingUp className="h-5 w-5 text-primary" />

                  <h2 className="text-lg font-semibold">
                    Job Match Score
                  </h2>
                </div>

                <ScoreBar
                  label="Overall Match"
                  score={result.matchScore}
                />

                <p className="mt-5 text-sm leading-6 text-muted-foreground">
                  {result.summary}
                </p>
              </div>
            </div>
          </section>

          {/* Skills */}
          <div className="grid gap-6 lg:grid-cols-2">
            <section className="rounded-2xl border bg-card p-6 shadow-sm">
              <div className="mb-5 flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-green-600" />

                <h2 className="text-lg font-semibold">
                  Matching Skills
                </h2>
              </div>

              {result.matchedSkills.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {result.matchedSkills.map(
                    (skill, index) => (
                      <span
                        key={`${skill}-${index}`}
                        className="rounded-full border border-green-500/20 bg-green-500/5 px-3 py-1.5 text-sm font-medium"
                      >
                        {skill}
                      </span>
                    )
                  )}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  No strong matching skills were identified.
                </p>
              )}
            </section>

            <section className="rounded-2xl border bg-card p-6 shadow-sm">
              <div className="mb-5 flex items-center gap-3">
                <XCircle className="h-5 w-5 text-destructive" />

                <h2 className="text-lg font-semibold">
                  Missing Skills
                </h2>
              </div>

              {result.missingSkills.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {result.missingSkills.map(
                    (skill, index) => (
                      <span
                        key={`${skill}-${index}`}
                        className="rounded-full border border-destructive/20 bg-destructive/5 px-3 py-1.5 text-sm font-medium"
                      >
                        {skill}
                      </span>
                    )
                  )}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  No major missing skills were identified.
                </p>
              )}
            </section>
          </div>

          {/* Keywords */}
          <div className="grid gap-6 lg:grid-cols-2">
            <section className="rounded-2xl border bg-card p-6 shadow-sm">
              <h2 className="mb-5 text-lg font-semibold">
                Matching Keywords
              </h2>

              <div className="flex flex-wrap gap-2">
                {result.matchingKeywords.map(
                  (keyword, index) => (
                    <span
                      key={`${keyword}-${index}`}
                      className="rounded-full border bg-muted/40 px-3 py-1.5 text-sm"
                    >
                      {keyword}
                    </span>
                  )
                )}
              </div>
            </section>

            <section className="rounded-2xl border bg-card p-6 shadow-sm">
              <h2 className="mb-5 text-lg font-semibold">
                Missing Keywords
              </h2>

              <div className="flex flex-wrap gap-2">
                {result.missingKeywords.map(
                  (keyword, index) => (
                    <span
                      key={`${keyword}-${index}`}
                      className="rounded-full border border-amber-500/20 bg-amber-500/5 px-3 py-1.5 text-sm"
                    >
                      {keyword}
                    </span>
                  )
                )}
              </div>
            </section>
          </div>

          {/* Strengths */}
          <section className="rounded-2xl border bg-card p-6 shadow-sm">
            <h2 className="mb-5 text-lg font-semibold">
              Why You're a Good Match
            </h2>

            <div className="space-y-3">
              {result.strengths.map(
                (strength, index) => (
                  <div
                    key={index}
                    className="flex gap-3 rounded-lg bg-muted/40 p-3"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />

                    <p className="text-sm leading-6">
                      {strength}
                    </p>
                  </div>
                )
              )}
            </div>
          </section>

          {/* Recommendations */}
          <section className="rounded-2xl border bg-card p-6 shadow-sm">
            <h2 className="mb-5 text-lg font-semibold">
              Recommendations
            </h2>

            <div className="space-y-3">
              {result.recommendations.map(
                (recommendation, index) => (
                  <div
                    key={index}
                    className="flex gap-3 rounded-lg bg-muted/40 p-3"
                  >
                    <TrendingUp className="mt-0.5 h-5 w-5 shrink-0 text-primary" />

                    <p className="text-sm leading-6">
                      {recommendation}
                    </p>
                  </div>
                )
              )}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}