"use client";

import { useConfiguratorStore } from "@/store/configuratorStore";
import { FABRICS } from "@/lib/fabrics";
import { cn } from "@/lib/utils";

interface Props {
  onNext: () => void;
}

const hangingOptions = [
  { id: "track" as const, label: "Verhokaarre / kisko",    desc: "Moderni ja huomaamaton" },
  { id: "rod"   as const, label: "Puutanko",               desc: "Klassinen ja lämmin ilme" },
  { id: "wall"  as const, label: "Suoraseinäkiinnitys",     desc: "Kaihtimet ja pimennykset" },
];

const liningOptions = [
  { id: "none"     as const, label: "Ei vuorta",     desc: "Ilmava, läpikuultava",         extra: "" },
  { id: "light"    as const, label: "Kevyt vuori",    desc: "Parantaa ripustusta",           extra: "+ 15 €" },
  { id: "blackout" as const, label: "Pimennys",       desc: "Täydellinen pimennys",          extra: "+ 35 €" },
];

export function StepOptions({ onNext }: Props) {
  const { hanging, lining, setHanging, setLining, computePrice } = useConfiguratorStore();

  const update = () => computePrice(FABRICS);

  return (
    <div>
      <h2 className="text-xl sm:text-2xl font-serif font-semibold text-charcoal-800 mb-1">
        Lisävalinnat
      </h2>
      <p className="text-sm text-charcoal-500 mb-6">
        Kiinnitystapa ja vuoritusvaihtoehto – voit jättää myös valitsematta.
      </p>

      {/* Hanging */}
      <div className="mb-7">
        <h3 className="text-sm font-semibold text-charcoal-700 uppercase tracking-wider mb-3">
          Kiinnitystapa
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {hangingOptions.map((h) => {
            const selected = hanging === h.id;
            return (
              <button
                key={h.id}
                onClick={() => { setHanging(h.id); update(); }}
                className={cn(
                  "p-4 rounded-sm border-2 text-left transition-all",
                  selected
                    ? "border-charcoal-800 bg-charcoal-50"
                    : "border-cream-200 hover:border-charcoal-300 bg-white"
                )}
              >
                <p className={cn("text-sm font-medium", selected ? "text-charcoal-800" : "text-charcoal-700")}>
                  {h.label}
                </p>
                <p className="text-xs text-charcoal-500 mt-0.5">{h.desc}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lining */}
      <div>
        <h3 className="text-sm font-semibold text-charcoal-700 uppercase tracking-wider mb-3">
          Vuoritus
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {liningOptions.map((l) => {
            const selected = lining === l.id;
            return (
              <button
                key={l.id}
                onClick={() => { setLining(l.id); update(); }}
                className={cn(
                  "p-4 rounded-sm border-2 text-left transition-all",
                  selected
                    ? "border-charcoal-800 bg-charcoal-50"
                    : "border-cream-200 hover:border-charcoal-300 bg-white"
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <p className={cn("text-sm font-medium", selected ? "text-charcoal-800" : "text-charcoal-700")}>
                    {l.label}
                  </p>
                  {l.extra && (
                    <span className="text-xs text-forest-600 font-semibold shrink-0">{l.extra}</span>
                  )}
                </div>
                <p className="text-xs text-charcoal-500 mt-0.5">{l.desc}</p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
