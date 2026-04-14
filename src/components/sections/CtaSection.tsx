"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CtaSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="py-20 sm:py-28 bg-forest-600 fabric-texture" ref={ref}>
      <div className="container-max section-padding text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-cream-50 mb-4">
            Valmis muuttamaan kotisi tunnelmaa?
          </h2>
          <p className="text-forest-400/90 text-lg mb-8 max-w-md mx-auto" style={{ color: "rgba(240,232,220,0.85)" }}>
            Suunnittele verhosi nyt – konfiguraattori on ilmainen eikä sido ostamaan.
          </p>
          <Link
            href="/konfiguraattori"
            className="inline-flex items-center gap-2 px-8 py-4 bg-cream-50 text-charcoal-800 font-semibold rounded-sm hover:bg-cream-100 active:scale-[0.98] transition-all duration-200 shadow-lg"
          >
            Aloita suunnittelu
            <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
