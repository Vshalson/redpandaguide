"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

export function VisaWizard() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});

  const questions = [
    {
      question: "How long is your course?",
      options: [
        { value: "short", label: "Less than 6 months", result: "x2" },
        { value: "long", label: "6 months or longer", result: "x1" },
      ],
    },
    {
      question: "Are you enrolling in a university or private school?",
      options: [
        { value: "uni", label: "University degree program", result: "x1" },
        { value: "private", label: "Private language school", result: "x2" },
      ],
    },
    {
      question: "Which country are you applying from?",
      options: [
        { value: "us", label: "United States / Canada / Europe" },
        { value: "asia", label: "Asia / Africa / South America" },
        { value: "other", label: "Other" },
      ],
    },
  ];

  const handleAnswer = (value: string) => {
    setAnswers((prev) => ({ ...prev, [step]: value }));
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      setStep(questions.length);
    }
  };

  const getRecommendation = () => {
    if (answers[0] === "short" || answers[1] === "private") return "x2";
    if (answers[0] === "long" || answers[1] === "uni") return "x1";
    return "x2";
  };

  const reset = () => {
    setStep(0);
    setAnswers({});
  };

  return (
    <div className="rounded-xl bg-cream border border-stone p-6 sm:p-8">
      <div className="flex items-center gap-2 mb-6">
        {questions.map((_, i) => (
          <div
            key={i}
            className={`h-1.5 flex-1 rounded-full transition-colors ${
              i <= step ? "bg-teal" : "bg-stone"
            }`}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step < questions.length ? (
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-sm text-pale-ash mb-2">
              Question {step + 1} of {questions.length}
            </p>
            <h3 className="font-serif text-xl text-charcoal mb-6">
              {questions[step].question}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {questions[step].options.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleAnswer(option.value)}
                  className="rounded-lg border border-stone bg-parchment px-4 py-4 text-left text-sm font-medium text-charcoal hover:border-teal hover:bg-teal/5 transition-colors"
                >
                  {option.label}
                </button>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-center"
          >
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-moss/10 text-moss mb-4">
              <Check className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl text-charcoal mb-3">
              You probably need the {getRecommendation() === "x1" ? "X1" : "X2"} Visa
            </h3>
            <p className="text-warm-gray mb-6 max-w-md mx-auto">
              {getRecommendation() === "x1"
                ? "The X1 visa is for long-term study (6+ months) and requires a residence permit after arrival."
                : "The X2 visa is for short-term study (under 6 months) and is typically issued for the exact duration of your course."}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                href={`/visa-guide/${getRecommendation()}-visa/`}
                className="inline-flex items-center gap-2 rounded-md bg-teal px-5 py-2.5 text-sm font-medium text-ivory hover:bg-deep-ink transition-colors"
              >
                Read the full {getRecommendation().toUpperCase()} guide
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                onClick={reset}
                className="text-sm text-warm-gray hover:text-charcoal transition-colors"
              >
                Start over
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
