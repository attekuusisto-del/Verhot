"use client";

import { useConfiguratorStore } from "@/store/configuratorStore";
import { FABRICS } from "@/lib/fabrics";
import { cn } from "@/lib/utils";
import { CurtainPreview } from "../CurtainPreview";
import { Check } from "lucide-react";

interface Props {
  onNext: () => void;
}

export function StepFabric({ onNext }: Props) {
  const { fabricId, setFabricId, dimensions, computePrice } = useConfiguratorStore();

  const handleSelect = (id: string) => {
    setFabricId(id);
    computePrice(FABRICS);
  };

  return (
    <div>
      <h2 className="text-xl sm:text-2xl font-serif font-semibold text-charcoal-800 mb-1">
        Valitse kangas
      </h2>
      <p className="text-sm text-charcoal-500 mb-6">
        Klikkaa kangas, joka sopii tilanteeseesi ja makuusi.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
        {/* Fabric grid */}
        <div className="grid grid-cols-3 gap-2.5 max-h-80 overflow-y-auto pr-1">
          {FABRICS.map((f) => {
            const selected = fabricId === f.id;
            return (
              <button
                key={f.id}
                onClick={() => handleSelect(f.id)}
                title={f.name}
                className={cn(
                  "relative rounded-sm border-2 overflow-hidden transition-all duration-150 group",
                  selected ? "border-charcoal-800 shadow-md" : "border-transparent hover:border-charcoal-300"
                )}
              >
                {/* Swatch */}
                <div
                  className="w-full aspect-square"
                  style={{ backgroundColor: f.colorHex }}
                >
                  {f.pattern === "striped" && (
                    <div
                      className="w-full h-full opacity-25"
                      style={{
                        backgroundImage:
                          "repeating-linear-gradient(90deg, #000 0px, #000 3px, transparent 3px, transparent 12px)",
                      }}
                    />
                  )}
                  {f.pattern === "textured" && (
                    <div
                      className="w-full h-full opacity-10"
                      style={{
                        backgroundImage:
                          "url(\"data:image/svg+xml,%3Csvg width='4' height='4' viewBox='0 0 4 4' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 3h1v1H1V3zm2-2h1v1H3V1z' fill='%23000'/%3E%3C/svg%3E\")",
                      }}
                    />
                  )}
                </div>
                {/* Selected checkmark */}
                {selected && (
                  <div className="absolute top-1 right-1 w-5 h-5 rounded-full bg-charcoal-800 flex items-center justify-center">
                    <Check size={11} className="text-cream-50" />
                  </div>
                )}
                {/* Label tooltip */}
                <div className="absolute inset-x-0 bottom-0 bg-charcoal-800/80 text-cream-50 text-[9px] px-1 py-0.5 opacity-0 group-hover:opacity-100 transition-opacity text-center truncate">
                  {f.name}
                </div>
              </button>
            );
          })}
        </div>

        {/* Preview */}
        <div className="flex flex-col items-center gap-3">
          <CurtainPreview width={dimensions.width} height={dimensions.height} />
          {fabricId && (
            <div className="text-center">
              <p className="text-sm font-medium text-charcoal-800">
                {FABRICS.find((f) => f.id === fabricId)?.name}
              </p>
              <p className="text-xs text-charcoal-500">
                {FABRICS.find((f) => f.id === fabricId)?.pricePerM2} €/m²
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
