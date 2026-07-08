"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Send, CheckCircle, ChevronLeft } from "lucide-react";
import { StepWizard } from "@/components/ui/step-wizard";
import { RedPandaMascot } from "@/components/ui/red-panda-mascot";

const steps = [
  { label: "About You" },
  { label: "Your Goal" },
  { label: "Preferences" },
  { label: "Details" },
  { label: "Review" },
];

const goals = [
  { id: "conversational", label: "Become conversational", desc: "Speak confidently in daily life" },
  { id: "hsk", label: "Pass HSK exams", desc: "Structured path to certification" },
  { id: "career", label: "Boost my career", desc: "Use Mandarin for work or business" },
  { id: "culture", label: "Understand the culture", desc: "Deep immersion and travel" },
];

const durations = [
  { id: "1-3", label: "1–3 months" },
  { id: "3-6", label: "3–6 months" },
  { id: "6-12", label: "6–12 months" },
  { id: "12+", label: "1+ years" },
];

const budgets = [
  { id: "low", label: "Budget", desc: "Under $800/month" },
  { id: "mid", label: "Moderate", desc: "$800–1,500/month" },
  { id: "high", label: "Comfortable", desc: "$1,500+/month" },
];

function StepAnnouncement({ step }: { step: number }) {
  return (
    <div aria-live="polite" aria-atomic="true" className="sr-only">
      Step {step + 1} of {steps.length}: {steps[step]?.label}
    </div>
  );
}

const citySizes = [
  { id: "small", label: "Smaller city", desc: "Quieter, more local, cheaper" },
  { id: "mid", label: "Mid-sized city", desc: "Balance of cost and convenience" },
  { id: "big", label: "Major city", desc: "International, fast, more expensive" },
];

export default function GetMatchedPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [data, setData] = useState({
    name: "",
    email: "",
    goal: "",
    duration: "",
    budget: "",
    citySize: "",
    query: "",
  });

  const SUBMISSION_KEY = "rpm_get_matched_submission";
  const FORMSPREE_ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;

  function update<K extends keyof typeof data>(key: K, value: (typeof data)[K]) {
    setData((prev) => ({ ...prev, [key]: value }));
  }

  function canProceed() {
    if (step === 0) return data.name.trim().length > 1 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email);
    if (step === 1) return !!data.goal;
    if (step === 2) return !!data.duration && !!data.budget && !!data.citySize;
    if (step === 3) return data.query.trim().length > 10;
    return true;
  }

  async function handleSubmit() {
    setSubmitting(true);
    setSubmitError(false);
    const payload = {
      name: data.name,
      email: data.email,
      goal: data.goal,
      duration: data.duration,
      budget: data.budget,
      citySize: data.citySize,
      details: data.query,
      _subject: "New Get Matched submission — Red Panda Guide",
    };
    try {
      if (!FORMSPREE_ENDPOINT) {
        throw new Error("missing endpoint");
      }
      const formData = new FormData();
      Object.entries(payload).forEach(([k, v]) => formData.append(k, String(v)));
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error("submission rejected");
      sessionStorage.setItem(SUBMISSION_KEY, JSON.stringify(payload));
      setSubmitted(true);
      setTimeout(() => router.push("/get-matched/thank-you/"), 900);
    } catch {
      setSubmitError(true);
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div className="max-w-xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="mb-4 flex justify-center">
            <RedPandaMascot mood="cheer" className="h-20 w-20" label="Rusty the red panda cheering you on" />
          </div>
          <p className="text-sm font-medium text-teal mb-3">Get Matched</p>
          <h1 className="font-serif text-3xl sm:text-4xl text-charcoal mb-4">
            Tell us what you are looking for
          </h1>
          <p className="text-warm-gray mb-10">
            Share a few details and we will point you toward the right schools, cities, and visa path.
          </p>

          <StepWizard steps={steps} currentStep={step} />

          <div className="mt-10">
            <StepAnnouncement step={step} />
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center text-center py-12"
                >
                  <CheckCircle className="w-12 h-12 text-teal mb-4" />
                  <h2 className="font-serif text-2xl text-charcoal mb-2">All set!</h2>
                  <p className="text-warm-gray">Redirecting you to confirmation...</p>
                </motion.div>
              ) : (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  {step === 0 && (
                    <div className="space-y-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-charcoal mb-2">
                          Your name
                        </label>
                        <input
                          id="name"
                          type="text"
                          value={data.name}
                          onChange={(e) => update("name", e.target.value)}
                          required
                          placeholder="e.g. Sarah Johnson"
                          className="w-full rounded-md border border-stone bg-ivory px-4 py-3 text-charcoal placeholder:text-pale-ash focus:outline-none focus:ring-2 focus:ring-teal focus:border-transparent transition-all"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-charcoal mb-2">
                          Email address
                        </label>
                        <input
                          id="email"
                          type="email"
                          value={data.email}
                          onChange={(e) => update("email", e.target.value)}
                          required
                          placeholder="sarah@example.com"
                          className="w-full rounded-md border border-stone bg-ivory px-4 py-3 text-charcoal placeholder:text-pale-ash focus:outline-none focus:ring-2 focus:ring-teal focus:border-transparent transition-all"
                        />
                      </div>
                    </div>
                  )}

                  {step === 1 && (
                    <div className="space-y-4">
                      <p className="text-sm font-medium text-charcoal">What is your main goal?</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {goals.map((g) => (
                          <button
                            key={g.id}
                            type="button"
                            onClick={() => update("goal", g.id)}
                            className={`text-left rounded-lg border p-4 transition-all ${
                              data.goal === g.id
                                ? "border-teal bg-teal/5 ring-1 ring-teal"
                                : "border-stone bg-cream hover:border-teal/40"
                            }`}
                          >
                            <p className="font-medium text-charcoal text-sm">{g.label}</p>
                            <p className="text-xs text-warm-gray mt-1">{g.desc}</p>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="space-y-6">
                      <div className="space-y-3">
                        <p className="text-sm font-medium text-charcoal">How long do you want to study?</p>
                        <div className="flex flex-wrap gap-2">
                          {durations.map((d) => (
                            <button
                              key={d.id}
                              type="button"
                              onClick={() => update("duration", d.id)}
                              className={`min-h-[44px] px-5 py-2.5 rounded-full text-sm font-medium border transition-all ${
                                data.duration === d.id
                                  ? "bg-teal text-ivory border-teal"
                                  : "bg-cream text-warm-gray border-stone hover:border-teal/40"
                              }`}
                            >
                              {d.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-3">
                        <p className="text-sm font-medium text-charcoal">Monthly budget</p>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          {budgets.map((b) => (
                            <button
                              key={b.id}
                              type="button"
                              onClick={() => update("budget", b.id)}
                              className={`text-left rounded-lg border p-4 transition-all ${
                                data.budget === b.id
                                  ? "border-teal bg-teal/5 ring-1 ring-teal"
                                  : "border-stone bg-cream hover:border-teal/40"
                              }`}
                            >
                              <p className="font-medium text-charcoal text-sm">{b.label}</p>
                              <p className="text-xs text-warm-gray mt-1">{b.desc}</p>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-3">
                        <p className="text-sm font-medium text-charcoal">Preferred city size</p>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          {citySizes.map((c) => (
                            <button
                              key={c.id}
                              type="button"
                              onClick={() => update("citySize", c.id)}
                              className={`text-left rounded-lg border p-4 transition-all ${
                                data.citySize === c.id
                                  ? "border-teal bg-teal/5 ring-1 ring-teal"
                                  : "border-stone bg-cream hover:border-teal/40"
                              }`}
                            >
                              <p className="font-medium text-charcoal text-sm">{c.label}</p>
                              <p className="text-xs text-warm-gray mt-1">{c.desc}</p>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div className="space-y-4">
                      <label htmlFor="query" className="block text-sm font-medium text-charcoal">
                        Anything else we should know?
                      </label>
                      <textarea
                        id="query"
                        value={data.query}
                        onChange={(e) => update("query", e.target.value)}
                        required
                        rows={5}
                        placeholder="I want to study Mandarin in China for 6 months, preferably in a smaller city..."
                        className="w-full rounded-md border border-stone bg-ivory px-4 py-3 text-charcoal placeholder:text-pale-ash focus:outline-none focus:ring-2 focus:ring-teal focus:border-transparent transition-all resize-y"
                      />
                      <p className="text-xs text-pale-ash">
                        Minimum 10 characters. The more detail, the better we can match you.
                      </p>
                    </div>
                  )}

                  {step === 4 && (
                    <div className="space-y-6">
                      <p className="text-sm font-medium text-charcoal">Review your answers</p>
                      <div className="rounded-lg border border-stone bg-cream divide-y divide-stone/50">
                        <div className="p-4 flex justify-between items-center">
                          <span className="text-sm text-warm-gray">Name</span>
                          <span className="text-sm font-medium text-charcoal">{data.name}</span>
                        </div>
                        <div className="p-4 flex justify-between items-center">
                          <span className="text-sm text-warm-gray">Email</span>
                          <span className="text-sm font-medium text-charcoal">{data.email}</span>
                        </div>
                        <div className="p-4 flex justify-between items-center">
                          <span className="text-sm text-warm-gray">Goal</span>
                          <span className="text-sm font-medium text-charcoal">
                            {goals.find((g) => g.id === data.goal)?.label}
                          </span>
                        </div>
                        <div className="p-4 flex justify-between items-center">
                          <span className="text-sm text-warm-gray">Duration</span>
                          <span className="text-sm font-medium text-charcoal">
                            {durations.find((d) => d.id === data.duration)?.label}
                          </span>
                        </div>
                        <div className="p-4 flex justify-between items-center">
                          <span className="text-sm text-warm-gray">Budget</span>
                          <span className="text-sm font-medium text-charcoal">
                            {budgets.find((b) => b.id === data.budget)?.label}
                          </span>
                        </div>
                        <div className="p-4 flex justify-between items-center">
                          <span className="text-sm text-warm-gray">City size</span>
                          <span className="text-sm font-medium text-charcoal">
                            {citySizes.find((c) => c.id === data.citySize)?.label}
                          </span>
                        </div>
                        <div className="p-4">
                          <span className="text-sm text-warm-gray block mb-1">Details</span>
                          <span className="text-sm text-charcoal">{data.query}</span>
                        </div>
                      </div>
                      <p className="text-xs text-pale-ash">
                        We use your answers only to suggest schools. We never sell your data.
                      </p>
                      {submitError && (
                        <div role="alert" className="rounded-md border border-terra bg-terra/5 px-4 py-3 text-sm text-charcoal">
                          Something went wrong sending your details. Please try again — your answers are saved.
                        </div>
                      )}
                      <div aria-live="assertive" aria-atomic="true" className="sr-only">
                        {submitting && "Sending your details."}
                        {submitError && "Submission failed. Please try again."}
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between mt-8">
                    <button
                      type="button"
                      onClick={() => setStep((s) => s - 1)}
                      disabled={step === 0}
                      className="inline-flex items-center gap-1 text-sm font-medium text-warm-gray hover:text-charcoal transition-colors disabled:opacity-0"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Back
                    </button>

                    {step < steps.length - 1 ? (
                      <button
                        type="button"
                        onClick={() => setStep((s) => s + 1)}
                        disabled={!canProceed()}
                        className="inline-flex items-center gap-2 rounded-md bg-teal px-6 py-3 text-base font-medium text-ivory hover:bg-deep-ink transition-all hover:-translate-y-0.5 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                      >
                        Next
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleSubmit}
                        disabled={submitting || !canProceed()}
                        className="inline-flex items-center gap-2 rounded-md bg-teal px-6 py-3 text-base font-medium text-ivory hover:bg-deep-ink transition-all hover:-translate-y-0.5 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                      >
                        {submitting ? "Sending…" : "Send"}
                        <Send className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
