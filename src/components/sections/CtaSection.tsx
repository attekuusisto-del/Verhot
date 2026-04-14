"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CtaSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="py-20 sm:py-28" ref={ref}>
      <div className="container-max section-padding text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-charcoal-800 mb-4">
            Valmis muuttamaan kotisi tunnelmaa?
          </h2>
          <p className="text-charcoal-500 text-lg mb-8 max-w-md mx-auto">
            Suunnittele verhosi nyt – konfiguraattori on ilmainen eikä sido ostamaan.
          </p>
          <Link
            href="/konfiguraattori"
            className="btn-primary px-8 py-4 gap-2"
          >
            Aloita suunnittelu
            <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
