"use client";

import {
  Award,
  BriefcaseBusiness,
  CheckCircle2,
  Code2,
  FileCheck2,
  GraduationCap,
  Lightbulb,
  Target,
  TrendingUp,
  Wrench,
  XCircle,
} from "lucide-react";

import type { ResumeAnalysis as ResumeAnalysisType } from "@/types/resume";

interface ResumeAnalysisProps {
  analysis: ResumeAnalysisType;
  fileName?: string;
}

function getScoreLabel(score: number) {
  if (score >= 85) return "Excellent";
  if (score >= 70) return "Good";
  if (score >= 55) return "Needs Improvement";
  return "Needs Major Improvement";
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
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium">{label}</span>

        <span className="font-semibold">
          {score}/100
        </span>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-primary transition-all"
          style={{
            width: `${Math.min(Math.max(score, 0), 100)}%`,
          }}
        />
      </div>
    </div>
  );
}

function SectionTitle({
  icon: Icon,
  title,
}: {
  icon: React.ElementType;
  title: string;
}) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <Icon className="h-5 w-5" />
      </div>

      <h2 className="text-lg font-semibold tracking-tight">
        {title}
      </h2>
    </div>
  );
}

function SkillBadge({ value }: { value: string }) {
  return (
    <span className="rounded-lg border bg-muted/40 px-3 py-2 text-sm font-medium">
      {value}
    </span>
  );
}

export default function ResumeAnalysis({
  analysis,
  fileName,
}: ResumeAnalysisProps) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="rounded-2xl border bg-card p-6 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
              <CheckCircle2 className="h-4 w-4 text-green-500" />
              Analysis completed
            </div>

            <h1 className="text-2xl font-bold tracking-tight">
              AI Resume Analysis
            </h1>

            {fileName && (
              <p className="mt-1 text-sm text-muted-foreground">
                {fileName}
              </p>
            )}
          </div>

          <div className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-primary/20 bg-primary/5">
            <span className="text-sm font-bold text-primary">
              AI
            </span>
          </div>
        </div>
      </section>

      {/* ATS Score */}
<section className="rounded-2xl border bg-card p-6 shadow-sm">
  <div className="mb-6 flex items-center gap-3">
    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
      <FileCheck2 className="h-5 w-5" />
    </div>

    <div>
      <h2 className="text-lg font-semibold">
        ATS Resume Score
      </h2>

      <p className="text-sm text-muted-foreground">
        Estimated compatibility with Applicant Tracking Systems
      </p>
    </div>
  </div>

{analysis.missingKeywords?.length > 0 && (
  <section className="rounded-2xl border bg-card p-6 shadow-sm">
    <div className="mb-5 flex items-center gap-3">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600">
        <Target className="h-5 w-5" />
      </div>

      <div>
        <h2 className="text-lg font-semibold">
          Missing Keywords
        </h2>

        <p className="text-sm text-muted-foreground">
          Relevant keywords that could strengthen your resume.
        </p>
      </div>
    </div>

    <div className="flex flex-wrap gap-2">
      {analysis.missingKeywords.map((keyword, index) => (
        <span
          key={`${keyword}-${index}`}
          className="rounded-full border border-amber-500/20 bg-amber-500/5 px-3 py-1.5 text-sm font-medium"
        >
          {keyword}
        </span>
      ))}
    </div>
  </section>
)}

{analysis.atsRecommendations?.length > 0 && (
  <section className="rounded-2xl border bg-card p-6 shadow-sm">
    <div className="mb-5 flex items-center gap-3">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600">
        <TrendingUp className="h-5 w-5" />
      </div>

      <div>
        <h2 className="text-lg font-semibold">
          ATS Recommendations
        </h2>

        <p className="text-sm text-muted-foreground">
          Practical changes to improve your ATS compatibility.
        </p>
      </div>
    </div>

    <div className="space-y-3">
      {analysis.atsRecommendations.map(
        (recommendation, index) => (
          <div
            key={index}
            className="flex gap-3 rounded-lg bg-muted/40 p-3"
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />

            <p className="text-sm leading-6">
              {recommendation}
            </p>
          </div>
        )
      )}
    </div>
  </section>
)}


  <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
    {/* Score */}
    <div className="flex flex-col items-center justify-center rounded-2xl border bg-muted/20 p-6">
      <div className="flex h-36 w-36 flex-col items-center justify-center rounded-full border-8 border-primary/20">
        <span className="text-4xl font-bold">
          {analysis.atsScore}
        </span>

        <span className="text-sm text-muted-foreground">
          / 100
        </span>
      </div>

      <p className="mt-4 font-semibold">
        {getScoreLabel(analysis.atsScore)}
      </p>
    </div>

    {/* Breakdown */}
    <div className="space-y-5">
      <ScoreBar
  label="Keyword Match"
  score={analysis.atsBreakdown?.keywords ?? 0}
/>

<ScoreBar
  label="Skills"
  score={analysis.atsBreakdown?.skills ?? 0}
/>

<ScoreBar
  label="Experience"
  score={analysis.atsBreakdown?.experience ?? 0}
/>

<ScoreBar
  label="Projects"
  score={analysis.atsBreakdown?.projects ?? 0}
/>

<ScoreBar
  label="Formatting"
  score={analysis.atsBreakdown?.formatting ?? 0}
/>
    </div>
  </div>
</section>

      {/* Resume Overview */}
      {analysis.summary && (
        <section className="rounded-2xl border bg-card p-6 shadow-sm">
          <SectionTitle
            icon={BriefcaseBusiness}
            title="Resume Overview"
          />

          <p className="leading-7 text-muted-foreground">
            {analysis.summary}
          </p>
        </section>
      )}

      {/* Recommended Roles */}
      {analysis.recommendedRoles?.length > 0 && (
        <section className="rounded-2xl border bg-card p-6 shadow-sm">
          <SectionTitle
            icon={Target}
            title="Recommended Roles"
          />

          <div className="flex flex-wrap gap-3">
            {analysis.recommendedRoles.map((role, index) => (
              <span
                key={`${role}-${index}`}
                className="rounded-full border bg-primary/5 px-4 py-2 text-sm font-medium"
              >
                {role}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Technical Skills */}
        {analysis.skills?.technical?.length > 0 && (
          <section className="rounded-2xl border bg-card p-6 shadow-sm">
            <SectionTitle
              icon={Code2}
              title="Technical Skills"
            />

            <div className="flex flex-wrap gap-2">
              {analysis.skills.technical.map((skill, index) => (
                <SkillBadge
                  key={`${skill}-${index}`}
                  value={skill}
                />
              ))}
            </div>
          </section>
        )}

        {/* Tools */}
        {analysis.skills?.tools?.length > 0 && (
          <section className="rounded-2xl border bg-card p-6 shadow-sm">
            <SectionTitle
              icon={Wrench}
              title="Tools & Technologies"
            />

            <div className="flex flex-wrap gap-2">
              {analysis.skills.tools.map((tool, index) => (
                <SkillBadge
                  key={`${tool}-${index}`}
                  value={tool}
                />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Soft Skills */}
      {analysis.skills?.soft?.length > 0 && (
        <section className="rounded-2xl border bg-card p-6 shadow-sm">
          <SectionTitle
            icon={Lightbulb}
            title="Soft Skills"
          />

          <div className="flex flex-wrap gap-2">
            {analysis.skills.soft.map((skill, index) => (
              <SkillBadge
                key={`${skill}-${index}`}
                value={skill}
              />
            ))}
          </div>
        </section>
      )}

      {/* Experience */}
      <section className="rounded-2xl border bg-card p-6 shadow-sm">
        <SectionTitle
          icon={BriefcaseBusiness}
          title="Experience"
        />

        {analysis.experience?.length > 0 ? (
          <div className="space-y-5">
            {analysis.experience.map((experience, index) => (
              <div
                key={`${experience.company}-${index}`}
                className="rounded-xl border p-5"
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="font-semibold">
                      {experience.role}
                    </h3>

                    <p className="text-sm text-muted-foreground">
                      {experience.company}
                    </p>
                  </div>

                  {experience.duration && (
                    <span className="text-sm text-muted-foreground">
                      {experience.duration}
                    </span>
                  )}
                </div>

                {experience.description && (
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {experience.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            No professional experience was found in the resume.
          </p>
        )}
      </section>

      {/* Education */}
      {analysis.education?.length > 0 && (
        <section className="rounded-2xl border bg-card p-6 shadow-sm">
          <SectionTitle
            icon={GraduationCap}
            title="Education"
          />

          <div className="space-y-4">
            {analysis.education.map((education, index) => (
              <div
                key={`${education.institution}-${index}`}
                className="rounded-xl border p-5"
              >
                <h3 className="font-semibold">
                  {education.degree}
                  {education.field
                    ? ` — ${education.field}`
                    : ""}
                </h3>

                <p className="mt-1 text-sm text-muted-foreground">
                  {education.institution}
                </p>

                {education.duration && (
                  <p className="mt-1 text-xs text-muted-foreground">
                    {education.duration}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {analysis.projects?.length > 0 && (
        <section className="rounded-2xl border bg-card p-6 shadow-sm">
          <SectionTitle
            icon={Code2}
            title="Projects"
          />

          <div className="grid gap-4 md:grid-cols-2">
            {analysis.projects.map((project, index) => (
              <div
                key={`${project.name}-${index}`}
                className="rounded-xl border p-5 transition-colors hover:bg-muted/40"
              >
                <div className="mb-3 flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Code2 className="h-5 w-5" />
                  </div>

                  <h3 className="pt-2 font-semibold">
                    {project.name}
                  </h3>
                </div>

                <p className="text-sm leading-6 text-muted-foreground">
                  {project.description}
                </p>

                {project.technologies?.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map(
                      (technology, techIndex) => (
                        <span
                          key={`${technology}-${techIndex}`}
                          className="rounded-md bg-muted px-2 py-1 text-xs"
                        >
                          {technology}
                        </span>
                      )
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Certifications */}
      {analysis.certifications?.length > 0 && (
        <section className="rounded-2xl border bg-card p-6 shadow-sm">
          <SectionTitle
            icon={Award}
            title="Certifications"
          />

          <div className="space-y-3">
            {analysis.certifications.map((certification, index) => (
              <div
                key={index}
                className="flex gap-3 rounded-lg bg-muted/40 p-3"
              >
                <Award className="mt-0.5 h-5 w-5 shrink-0 text-primary" />

                <p className="text-sm">
                  {certification}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Strengths */}
      {analysis.strengths?.length > 0 && (
        <section className="rounded-2xl border bg-card p-6 shadow-sm">
          <SectionTitle
            icon={CheckCircle2}
            title="Strengths"
          />

          <div className="space-y-3">
            {analysis.strengths.map((strength, index) => (
              <div
                key={index}
                className="flex gap-3 rounded-lg bg-green-500/5 p-3"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-500" />

                <p className="text-sm leading-6">
                  {strength}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Improvements */}
      {analysis.improvements?.length > 0 && (
        <section className="rounded-2xl border bg-card p-6 shadow-sm">
          <SectionTitle
            icon={TrendingUp}
            title="Areas to Improve"
          />

          <div className="space-y-3">
            {analysis.improvements.map(
              (improvement, index) => (
                <div
                  key={index}
                  className="flex gap-3 rounded-lg bg-amber-500/5 p-3"
                >
                  <TrendingUp className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />

                  <p className="text-sm leading-6">
                    {improvement}
                  </p>
                </div>
              )
            )}
          </div>
        </section>
      )}
    </div>
  );
}