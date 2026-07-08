"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle } from "lucide-react";

const SUBMISSION_KEY = "rpm_get_matched_submission";

const goalLabels: Record<string, string> = {
  conversational: "Become conversational",
  hsk: "Pass HSK exams",
  career: "Boost my career",
  culture: "Understand the culture",
};

const durationLabels: Record<string, string> = {
  "1-3": "1–3 months",
  "3-6": "3–6 months",
  "6-12": "6–12 months",
  "12+": "1+ years",
};

const budgetLabels: Record<string, string> = {
  low: "Budget (under $800/month)",
  mid: "Moderate ($800–1,500/month)",
  high: "Comfortable ($1,500+/month)",
};

const citySizeLabels: Record<string, string> = {
  small: "Smaller city",
  mid: "Mid-sized city",
  big: "Major city",
};

type Submission = {
  name?: string;
  email?: string;
  goal?: string;
  duration?: string;
  budget?: string;
  citySize?: string;
  details?: string;
};

function readSubmission(): Submission | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(SUBMISSION_KEY);
    return raw ? (JSON.parse(raw) as Submission) : null;
  } catch {
    return null;
  }
}

export default function ThankYouPage() {
  const [submission] = useState<Submission | null>(readSubmission);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div className="max-w-xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6"
        >
          <div className="flex justify-center">
            <CheckCircle className="w-12 h-12 text-teal" />
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl text-charcoal">
            Message sent
          </h1>

          <p className="text-warm-gray">
            Thanks{submission?.name ? `, ${submission.name}` : ""} for reaching out. We will review what you are looking for and get back to you with suggestions.
          </p>

          {submission && (
            <div className="text-left rounded-lg border border-stone bg-cream divide-y divide-stone/50 mt-6">
              {submission.goal && (
                <div className="p-4 flex justify-between items-center gap-4">
                  <span className="text-sm text-warm-gray">Goal</span>
                  <span className="text-sm font-medium text-charcoal text-right">{goalLabels[submission.goal] ?? submission.goal}</span>
                </div>
              )}
              {submission.duration && (
                <div className="p-4 flex justify-between items-center gap-4">
                  <span className="text-sm text-warm-gray">Duration</span>
                  <span className="text-sm font-medium text-charcoal text-right">{durationLabels[submission.duration] ?? submission.duration}</span>
                </div>
              )}
              {submission.budget && (
                <div className="p-4 flex justify-between items-center gap-4">
                  <span className="text-sm text-warm-gray">Budget</span>
                  <span className="text-sm font-medium text-charcoal text-right">{budgetLabels[submission.budget] ?? submission.budget}</span>
                </div>
              )}
              {submission.citySize && (
                <div className="p-4 flex justify-between items-center gap-4">
                  <span className="text-sm text-warm-gray">City size</span>
                  <span className="text-sm font-medium text-charcoal text-right">{citySizeLabels[submission.citySize] ?? submission.citySize}</span>
                </div>
              )}
              {submission.details && (
                <div className="p-4">
                  <span className="text-sm text-warm-gray block mb-1">Details</span>
                  <span className="text-sm text-charcoal">{submission.details}</span>
                </div>
              )}
            </div>
          )}

          <div className="pt-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-md bg-teal px-6 py-3 text-base font-medium text-ivory hover:bg-deep-ink transition-all hover:-translate-y-0.5 shadow-md hover:shadow-lg"
            >
              Back to home
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}