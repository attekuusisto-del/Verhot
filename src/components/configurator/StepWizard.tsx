"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useConfiguratorStore } from "@/store/configuratorStore";
import { StepIndicator } from "./StepIndicator";
import { StepType } from "./steps/StepType";
import { StepDimensions } from "./steps/StepDimensions";
import { StepFabric } from "./steps/StepFabric";
import { StepOptions } from "./steps/StepOptions";
import { StepSummary } from "./steps/StepSummary";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";

export const STEPS = [
  { label: "Tyyppi",   short: "01" },
  { label: "Mitat",    short: "02" },
  { label: "Kangas",   short: "03" },
  { label: "Lisävalinnat", short: "04" },
  { label: "Yhteenveto",  short: "05" },
];

const stepComponents = [
  StepType,
  StepDimensions,
  StepFabric,
  StepOptions,
  StepSummary,
];

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 40 : -40, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit:  (dir: number) => ({ x: dir > 0 ? -40 : 40, opacity: 0 }),
};

export function StepWizard() {
  const { currentStep, setStep, markStepComplete, completedSteps } = useConfiguratorStore();

  // Track direction for slide animation
  const direction = 1; // simplified; could track via ref if needed

  const canGoNext = () => {
    // Basic guard — each step component also validates internally
    return currentStep < STEPS.length - 1;
  };

  const handleNext = () => {
    markStepComplete(currentStep);
    setStep(currentStep + 1);
  };

  const handleBack = () => {
    if (currentStep > 0) setStep(currentStep - 1);
  };

  const ActiveStep = stepComponents[currentStep];

  return (
    <div className="w-full max-w-3xl mx-auto">
      {/* Step indicator */}
      <StepIndicator steps={STEPS} currentStep={currentStep} completedSteps={completedSteps} onStepClick={setStep} />

      {/* Step content */}
      <div className="mt-8 bg-white rounded-sm border border-cream-200 shadow-sm overflow-hidden">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentStep}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="p-6 sm:p-8"
          >
            <ActiveStep onNext={handleNext} />
          </motion.div>
        </AnimatePresence>

        {/* Navigation footer (shown for steps 0–3; step 4 has its own submit) */}
        {currentStep < STEPS.length - 1 && (
          <div className="px-6 sm:px-8 pb-6 flex items-center justify-between border-t border-cream-100 pt-4">
            <button
              onClick={handleBack}
              disabled={currentStep === 0}
              className={cn(
                "inline-flex items-center gap-1.5 text-sm font-medium transition-colors",
                currentStep === 0
                  ? "text-charcoal-300 cursor-not-allowed"
                  : "text-charcoal-600 hover:text-charcoal-800"
              )}
            >
              <ChevronLeft size={16} />
              Takaisin
            </button>

            <button
              onClick={handleNext}
              className="btn-primary text-sm py-2.5 px-5 gap-1.5"
            >
              Seuraava
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
