"use client";

import { ChangeEvent, DragEvent, useRef, useState } from "react";
import Link from "next/link";
import type { ResumeAnalysis } from "@/types/resume";
import ResumeAnalysisView from "@/components/dashboard/ResumeAnalysis";

import {
  ArrowLeft,
  CheckCircle2,
  FileText,
  Loader2,
  ShieldCheck,
  Sparkles,
  Upload,
  X,
} from "lucide-react";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

export default function ResumeUpload() {
  const inputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [uploaded, setUploaded] = useState(false);
  const [analysis, setAnalysis] =
  useState<ResumeAnalysis | null>(null);

  const validateFile = (selectedFile: File) => {
    setError("");

    const allowedTypes = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/msword",
    ];

    const isValidType =
      allowedTypes.includes(selectedFile.type) ||
      selectedFile.name.toLowerCase().endsWith(".pdf") ||
      selectedFile.name.toLowerCase().endsWith(".docx") ||
      selectedFile.name.toLowerCase().endsWith(".doc");

    if (!isValidType) {
      setError("Please upload a PDF, DOC, or DOCX file.");
      return false;
    }

    if (selectedFile.size > MAX_FILE_SIZE) {
      setError("Your resume must be smaller than 5 MB.");
      return false;
    }

    return true;
  };

  const handleFile = (selectedFile: File) => {
    if (!validateFile(selectedFile)) {
      return;
    }

    setFile(selectedFile);
    setUploaded(false);
    setError("");
  };

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];

    if (selectedFile) {
      handleFile(selectedFile);
    }
  };

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragActive(false);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragActive(false);

    const droppedFile = event.dataTransfer.files?.[0];

    if (droppedFile) {
      handleFile(droppedFile);
    }
  };

  const removeFile = () => {
  setFile(null);
  setUploaded(false);
  setAnalysis(null);
  setError("");

  if (inputRef.current) {
    inputRef.current.value = "";
  }
};

  const handleAnalyze = async () => {
  if (!file) {
    setError("Please select your resume first.");
    return;
  }

  setAnalyzing(true);
  setError("");
  setAnalysis(null);
  setUploaded(false);

  try {
    const formData = new FormData();

    formData.append("file", file);

    const response = await fetch(
      "/api/resume/analyze",
      {
        method: "POST",
        body: formData,
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.error || "Failed to analyze resume."
      );
    }

    setAnalysis(data.analysis);
    setUploaded(true);
  } catch (error) {
    setError(
      error instanceof Error
        ? error.message
        : "Something went wrong while analyzing your resume."
    );
  } finally {
    setAnalyzing(false);
  }
};

  const formatFileSize = (size: number) => {
    if (size < 1024) {
      return `${size} B`;
    }

    if (size < 1024 * 1024) {
      return `${(size / 1024).toFixed(1)} KB`;
    }

    return `${(size / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      {/* Header */}
      <div>
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to dashboard
        </Link>

        <div className="mt-7 flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-foreground text-background">
            <FileText className="h-5 w-5" />
          </div>

          <div>
            <p className="text-sm font-medium text-muted-foreground">
              Resume
            </p>

            <h1 className="mt-1 text-3xl font-bold tracking-tight">
              Upload your resume
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
              Upload your resume and we'll use it to personalize your
              interview questions and preparation experience.
            </p>
          </div>
        </div>
      </div>

      {/* Upload Card */}
      <div className="mt-8 rounded-3xl border bg-card p-5 sm:p-8">
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`relative rounded-2xl border-2 border-dashed p-8 text-center transition-all sm:p-12 ${
            dragActive
              ? "border-foreground bg-muted"
              : "border-border hover:bg-muted/40"
          }`}
        >
          <input
            ref={inputRef}
            type="file"
            accept=".pdf,.doc,.docx,application/pdf"
            onChange={handleInputChange}
            className="hidden"
          />

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-muted">
            <Upload className="h-7 w-7 text-muted-foreground" />
          </div>

          <h2 className="mt-6 text-lg font-semibold">
            {dragActive
              ? "Drop your resume here"
              : "Upload your resume"}
          </h2>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
            Drag and drop your resume here, or choose a file from your
            computer.
          </p>

          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-foreground px-5 py-3 text-sm font-semibold text-background transition-all hover:-translate-y-0.5 hover:opacity-90"
          >
            <Upload className="h-4 w-4" />
            Choose Resume
          </button>

          <p className="mt-4 text-xs text-muted-foreground">
            PDF, DOC, or DOCX · Maximum 5 MB
          </p>
        </div> 
        {analysis && (
  <div className="mt-8">
    <ResumeAnalysisView
      analysis={analysis}
      fileName={file?.name}
    />
  </div>
)}

        {/* Error */}
        {error && (
          <div className="mt-4 rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
            {error}
          </div>
        )}

        {/* Selected File */}
        {file && (
          <div className="mt-5 rounded-2xl border p-4">
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-muted">
                <FileText className="h-5 w-5" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">
                  {file.name}
                </p>

                <p className="mt-1 text-xs text-muted-foreground">
                  {formatFileSize(file.size)}
                </p>
              </div>

              {uploaded ? (
                <CheckCircle2 className="h-5 w-5 shrink-0" />
              ) : (
                <button
                  type="button"
                  onClick={removeFile}
                  className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  aria-label="Remove resume"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {!uploaded && (
              <button
                type="button"
                onClick={handleAnalyze}
                disabled={analyzing}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-foreground px-5 py-3 text-sm font-semibold text-background transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {analyzing ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Preparing resume...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    Analyze Resume
                  </>
                )}
              </button>
            )}

            {uploaded && (
              <div className="mt-4 flex items-center gap-2 rounded-xl bg-muted px-4 py-3 text-sm">
                <CheckCircle2 className="h-4 w-4" />
                Resume uploaded successfully.
              </div>
            )}
          </div>
        )}
      </div>

      {/* Benefits */}
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border bg-card p-5">
          <Sparkles className="h-5 w-5" />

          <h3 className="mt-4 text-sm font-semibold">
            Personalized Questions
          </h3>

          <p className="mt-2 text-xs leading-5 text-muted-foreground">
            Generate interview questions based on your actual
            experience and skills.
          </p>
        </div>

        <div className="rounded-2xl border bg-card p-5">
          <FileText className="h-5 w-5" />

          <h3 className="mt-4 text-sm font-semibold">
            Resume Analysis
          </h3>

          <p className="mt-2 text-xs leading-5 text-muted-foreground">
            Understand the strengths and important areas of your
            resume.
          </p>
        </div>

        <div className="rounded-2xl border bg-card p-5">
          <ShieldCheck className="h-5 w-5" />

          <h3 className="mt-4 text-sm font-semibold">
            Secure Upload
          </h3>

          <p className="mt-2 text-xs leading-5 text-muted-foreground">
            Your resume is handled as part of your private interview
            preparation workspace.
          </p>
        </div>
      </div>
    </div>
  );
}