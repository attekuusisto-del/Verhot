"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface Step {
  label: string;
  short: string;
}

interface Props {
  steps: Step[];
  currentStep: number;
  completedSteps: number[];
  onStepClick: (i: number) => void;
}

export function StepIndicator({ steps, currentStep, completedSteps, onStepClick }: Props) {
  return (
    <nav aria-label="Tilauksen vaiheet">
      {/* Mobile: compact pill progress */}
      <div className="flex sm:hidden items-center justify-between mb-1">
        <span className="text-xs text-charcoal-500">
          Vaihe {currentStep + 1} / {steps.length}
        </span>
        <span className="text-xs font-medium text-charcoal-700">{steps[currentStep].label}</span>
      </div>
      <div className="sm:hidden h-1.5 bg-cream-200 rounded-full overflow-hidden mb-6">
        <motion.div
          className="h-full bg-charcoal-800 rounded-full"
          animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />
      </div>

      {/* Desktop: step bubbles */}
      <ol className="hidden sm:flex items-start">
        {steps.map((step, i) => {
          const completed = completedSteps.includes(i);
          const active    = i === currentStep;
          const clickable = completed || i <= currentStep;

          return (
            <li key={step.label} className="flex-1 flex flex-col items-center relative">
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="absolute top-4 left-1/2 w-full h-px bg-cream-200">
                  <motion.div
                    className="h-full bg-charcoal-800"
                    animate={{ width: completed ? "100%" : "0%" }}
                    transition={{ duration: 0.4 }}
                  />
                </div>
              )}

              {/* Bubble */}
              <button
                onClick={() => clickable && onStepClick(i)}
                disabled={!clickable}
                className={cn(
                  "relative z-10 w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold border-2 transition-all duration-200",
                  completed
                    ? "bg-charcoal-800 border-charcoal-800 text-cream-50"
                    : active
                    ? "bg-white border-charcoal-800 text-charcoal-800"
                    : "bg-white border-cream-300 text-charcoal-400"
                )}
                aria-current={active ? "step" : undefined}
              >
                {completed ? <Check size={14} /> : <span>{step.short}</span>}
              </button>

              <span
                className={cn(
                  "mt-1.5 text-xs text-center leading-tight",
                  active ? "text-charcoal-800 font-medium" : "text-charcoal-400"
                )}
              >
                {step.label}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
