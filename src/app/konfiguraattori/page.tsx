import type { Metadata } from "next";
import { StepWizard } from "@/components/configurator/StepWizard";

export const metadata: Metadata = {
  title: "Konfiguroi verho",
  description: "Suunnittele ja tilaa mittatilausverhosi helposti vaihe vaiheelta.",
};

export default function KonfiguraattoriPage() {
  return (
    <div className="min-h-screen bg-cream-50 pt-20 pb-16">
      <div className="container-max section-padding">
        <div className="text-center mb-10">
          <h1 className="text-3xl sm:text-4xl font-serif font-semibold text-charcoal-800 mb-3">
            Suunnittele oma verhosi
          </h1>
          <p className="text-charcoal-600 max-w-xl mx-auto">
            Täytä alla olevat tiedot ja saat tarjouksen suoraan sähköpostiisi.
          </p>
        </div>
        <StepWizard />
      </div>
    </div>
  );
}
