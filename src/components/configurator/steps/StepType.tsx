"use client";

import { useConfiguratorStore, type CurtainType } from "@/store/configuratorStore";
import { cn } from "@/lib/utils";
import { AlignLeft, RotateCcw, Moon, Layers } from "lucide-react";

const types: { id: CurtainType; label: string; desc: string; icon: React.FC<{ size?: number; className?: string }> }[] = [
  { id: "verhot",         label: "Perinteinen verho",   desc: "Kangasverho kiskolle tai tangolla", icon: AlignLeft },
  { id: "rullakaihtimet", label: "Rullakaihdin",         desc: "Siisti ja moderni ikkunaratkaisu",  icon: RotateCcw },
  { id: "pimennysverhot", label: "Pimennysverho",        desc: "Täydellinen pimennys makuuhuoneeseen", icon: Moon },
  { id: "laskoskaihtimet", label: "Laskoskaihdin",      desc: "Elegantti laskostettu kaihdin",    icon: Layers },
];

interface Props {
  onNext: () => void;
}

export function StepType({ onNext }: Props) {
  const { curtainType, setCurtainType } = useConfiguratorStore();

  const handleSelect = (id: CurtainType) => {
    setCurtainType(id);
  };

  return (
    <div>
      <h2 className="text-xl sm:text-2xl font-serif font-semibold text-charcoal-800 mb-1">
        Valitse verhon tyyppi
      </h2>
      <p className="text-sm text-charcoal-500 mb-6">Mikä sopii parhaiten tilanteeseesi?</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {types.map((t) => {
          const Icon = t.icon;
          const selected = curtainType === t.id;
          return (
            <button
              key={t.id}
              onClick={() => handleSelect(t.id)}
              className={cn(
                "flex items-start gap-4 p-4 rounded-sm border-2 text-left transition-all duration-150",
                selected
                  ? "border-charcoal-800 bg-charcoal-800 text-cream-50"
                  : "border-cream-200 hover:border-charcoal-400 bg-white"
              )}
            >
              <div className={cn(
                "w-10 h-10 rounded-sm flex items-center justify-center shrink-0",
                selected ? "bg-cream-50/20" : "bg-cream-100"
              )}>
                <Icon size={20} className={selected ? "text-cream-50" : "text-charcoal-600"} />
              </div>
              <div>
                <p className={cn("font-medium text-sm", selected ? "text-cream-50" : "text-charcoal-800")}>
                  {t.label}
                </p>
                <p className={cn("text-xs mt-0.5", selected ? "text-cream-200" : "text-charcoal-500")}>
                  {t.desc}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
