"use client";

import { motion } from "framer-motion";
import { useConfiguratorStore } from "@/store/configuratorStore";
import { FABRICS } from "@/lib/fabrics";

interface Props {
  width: number;
  height: number;
}

// Maps real cm to a bounded preview pixel size
function scaleToPreview(w: number, h: number, maxW = 200, maxH = 240) {
  const ratio = w / h;
  if (ratio > maxW / maxH) {
    return { pw: maxW, ph: Math.round(maxW / ratio) };
  }
  return { pw: Math.round(maxH * ratio), ph: maxH };
}

export function CurtainPreview({ width, height }: Props) {
  const { fabricId, lining } = useConfiguratorStore();
  const fabric = FABRICS.find((f) => f.id === fabricId);
  const color  = fabric?.colorHex ?? "#d4c9b8";
  const pattern = fabric?.pattern ?? "plain";

  const { pw, ph } = scaleToPreview(width, height);
  const panelW = Math.round(pw / 2);

  return (
    <div className="flex flex-col items-center">
      {/* Window frame */}
      <div
        className="relative border-4 border-charcoal-700 bg-sky-100/40 rounded-sm overflow-hidden shadow-inner"
        style={{ width: pw + 32, height: ph + 32 }}
      >
        {/* Sky background */}
        <div className="absolute inset-0 bg-gradient-to-b from-sky-200/60 to-sky-100/30" />

        {/* Curtain rod */}
        <div
          className="absolute top-2 left-0 right-0 h-1 bg-charcoal-600 rounded-full z-20"
          style={{ left: 8, right: 8 }}
        />

        {/* Left panel */}
        <motion.div
          animate={{ width: panelW }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="absolute top-3 left-2 bottom-2 z-10 rounded-sm shadow-md overflow-hidden"
          style={{ backgroundColor: color }}
        >
          <FoldLines pattern={pattern} color={color} />
        </motion.div>

        {/* Right panel */}
        <motion.div
          animate={{ width: panelW }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="absolute top-3 right-2 bottom-2 z-10 rounded-sm shadow-md overflow-hidden"
          style={{ backgroundColor: color }}
        >
          <FoldLines pattern={pattern} color={color} mirror />
        </motion.div>
      </div>

      {/* Dimensions label */}
      <div className="mt-2 text-xs text-charcoal-500 text-center">
        {width} × {height} cm
        {lining && lining !== "none" && (
          <span className="ml-1 text-forest-600">· {lining === "blackout" ? "pimennys" : "vuori"}</span>
        )}
      </div>
    </div>
  );
}

function FoldLines({
  pattern,
  color,
  mirror = false,
}: {
  pattern: string;
  color: string;
  mirror?: boolean;
}) {
  const darken = (hex: string, pct: number) => {
    const n = parseInt(hex.replace("#", ""), 16);
    const r = Math.max(0, (n >> 16) - pct);
    const g = Math.max(0, ((n >> 8) & 0xff) - pct);
    const b = Math.max(0, (n & 0xff) - pct);
    return `rgb(${r},${g},${b})`;
  };

  return (
    <div className="absolute inset-0">
      {/* Vertical fold shadows */}
      {[20, 40, 60, 80].map((x) => (
        <div
          key={x}
          className="absolute top-0 bottom-0 w-0.5"
          style={{
            left: `${mirror ? 100 - x : x}%`,
            backgroundColor: darken(color, 25),
            opacity: 0.4,
          }}
        />
      ))}
      {/* Stripe overlay */}
      {pattern === "striped" && (
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `repeating-linear-gradient(90deg, transparent 0px, transparent 8px, ${darken(color, 30)} 8px, ${darken(color, 30)} 10px)`,
            opacity: 0.3,
          }}
        />
      )}
      {/* Texture overlay */}
      {pattern === "textured" && (
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='4' height='4' viewBox='0 0 4 4' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 3h1v1H1V3zm2-2h1v1H3V1z' fill='%23000' fill-opacity='1'/%3E%3C/svg%3E\")",
          }}
        />
      )}
    </div>
  );
}
