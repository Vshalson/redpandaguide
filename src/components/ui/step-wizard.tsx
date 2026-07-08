"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface Step {
  label: string;
}

interface StepWizardProps {
  steps: Step[];
  currentStep: number;
  orientation?: "horizontal" | "vertical";
}

export function StepWizard({ steps, currentStep, orientation = "horizontal" }: StepWizardProps) {
  const isHorizontal = orientation === "horizontal";

  if (!isHorizontal) {
    return (
      <div className="flex flex-col gap-0">
        {steps.map((step, i) => {
          const isCompleted = i < currentStep;
          const isActive = i === currentStep;
          const isLast = i === steps.length - 1;
          return (
            <div key={i} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 text-sm font-semibold transition-all duration-300",
                    isCompleted && "border-teal bg-teal text-ivory",
                    isActive && "border-teal bg-cream text-teal ring-4 ring-teal/15",
                    !isCompleted && !isActive && "border-stone bg-cream text-pale-ash"
                  )}
                >
                  {isCompleted ? <Check className="h-5 w-5" strokeWidth={3} /> : i + 1}
                </div>
                {!isLast && (
                  <div className="relative my-1 w-0.5 flex-1 min-h-8 bg-stone overflow-hidden">
                    <div
                      className="absolute inset-x-0 top-0 bg-teal transition-all duration-500"
                      style={{ height: isCompleted ? "100%" : "0%" }}
                    />
                  </div>
                )}
              </div>
              <div className={cn("pt-1.5 pb-6", isActive ? "text-charcoal" : "text-warm-gray")}>
                <p className={cn("text-sm font-medium", isActive && "text-charcoal")}>{step.label}</p>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="flex items-start justify-between">
        {steps.map((step, i) => {
          const isCompleted = i < currentStep;
          const isActive = i === currentStep;
          const isLast = i === steps.length - 1;
          return (
            <div key={i} className="relative flex flex-1 flex-col items-center text-center">
              {/* Connector to the previous node (sits behind this node) */}
              {!isLast && (
                <div className="absolute left-1/2 top-5 h-0.5 w-full bg-stone" aria-hidden>
                  <div
                    className="h-full bg-teal transition-all duration-500"
                    style={{ width: isCompleted ? "100%" : isActive ? "50%" : "0%" }}
                  />
                </div>
              )}
              {i !== 0 && (
                <div className="absolute right-1/2 top-5 h-0.5 w-full bg-stone" aria-hidden>
                  <div
                    className="h-full bg-teal transition-all duration-500"
                    style={{ width: isCompleted ? "100%" : "0%" }}
                  />
                </div>
              )}

              {/* Node */}
              <motion.div
                initial={false}
                animate={{ scale: isActive ? 1.06 : 1 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className={cn(
                  "relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 text-sm font-semibold transition-colors duration-300",
                  isCompleted && "border-teal bg-teal text-ivory",
                  isActive && "border-teal bg-cream text-teal ring-4 ring-teal/15",
                  !isCompleted && !isActive && "border-stone bg-cream text-pale-ash"
                )}
              >
                {isCompleted ? <Check className="h-5 w-5" strokeWidth={3} /> : i + 1}
              </motion.div>

              <span
                className={cn(
                  "mt-2 text-xs sm:text-sm font-medium transition-colors duration-300",
                  isActive && "text-charcoal",
                  isCompleted && "text-charcoal",
                  !isCompleted && !isActive && "text-pale-ash"
                )}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}