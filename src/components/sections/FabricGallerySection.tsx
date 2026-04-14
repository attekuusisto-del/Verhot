"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { FABRICS } from "@/lib/fabrics";
import { cn } from "@/lib/utils";
import Link from "next/link";

type Filter = "all" | "plain" | "textured" | "striped";

const filterLabels: Record<Filter, string> = {
  all: "Kaikki",
  plain: "Yksiväriset",
  textured: "Tekstuurit",
  striped: "Raidalliset",
};

export function FabricGallerySection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [filter, setFilter] = useState<Filter>("all");

  const visible = filter === "all" ? FABRICS : FABRICS.filter((f) => f.pattern === filter);

  return (
    <section id="kankaat" className="py-20 sm:py-28 bg-white" ref={ref}>
      <div className="container-max section-padding">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-charcoal-800 mb-3">
            Kangasvalikoima
          </h2>
          <p className="text-charcoal-600 max-w-lg mx-auto mb-6">
            Yli 50 kangasta eri makuihin. Tässä suosituimmat — lisää löydät konfiguraattorista.
          </p>

          {/* Filter tabs */}
          <div className="inline-flex gap-1 p-1 bg-cream-100 rounded-sm">
            {(Object.keys(filterLabels) as Filter[]).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={cn(
                  "px-4 py-1.5 text-sm font-medium rounded-sm transition-all",
                  filter === f
                    ? "bg-charcoal-800 text-cream-50"
                    : "text-charcoal-600 hover:text-charcoal-800"
                )}
              >
                {filterLabels[f]}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Fabric swatches grid */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
        >
          {visible.map((fabric, i) => (
            <motion.div
              key={fabric.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.35, delay: i * 0.04 }}
              className="group cursor-pointer"
            >
              {/* Swatch */}
              <div
                className="w-full aspect-square rounded-sm shadow-sm border border-charcoal-100 group-hover:shadow-md group-hover:scale-[1.03] transition-all duration-200"
                style={{ backgroundColor: fabric.colorHex }}
              >
                {/* Stripe pattern overlay */}
                {fabric.pattern === "striped" && (
                  <div
                    className="w-full h-full rounded-sm opacity-20"
                    style={{
                      backgroundImage: "repeating-linear-gradient(90deg, #000 0px, #000 4px, transparent 4px, transparent 16px)",
                    }}
                  />
                )}
                {/* Texture pattern overlay */}
                {fabric.pattern === "textured" && (
                  <div
                    className="w-full h-full rounded-sm opacity-15"
                    style={{
                      backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='4' height='4' viewBox='0 0 4 4' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 3h1v1H1V3zm2-2h1v1H3V1z' fill='%23000' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E\")",
                    }}
                  />
                )}
              </div>
              <p className="mt-1.5 text-xs text-charcoal-700 font-medium text-center leading-tight">
                {fabric.name}
              </p>
              <p className="text-xs text-charcoal-400 text-center">
                {fabric.pricePerM2} €/m²
              </p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center mt-10"
        >
          <Link href="/konfiguraattori" className="btn-secondary">
            Valitse kangas konfiguraattorissa
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
