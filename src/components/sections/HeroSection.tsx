"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="container-max section-padding relative z-10 pt-24 pb-20">
        <div className="max-w-2xl">
          {/* Badge */}
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="inline-flex items-center gap-2 px-3 py-1.5 bg-forest-600/10 border border-forest-600/20 rounded-full text-forest-700 text-xs font-medium mb-6"
          >
            <Star size={12} fill="currentColor" />
            Kotimaiset mittatilausverhot – toimitusaika 2–3 viikkoa
          </motion.div>

          {/* Headline */}
          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-5xl sm:text-6xl lg:text-7xl font-serif font-semibold text-charcoal-800 leading-[1.1] mb-5"
          >
            Verhot, jotka{" "}
            <span className="italic text-forest-600">luovat tunnelman</span>
          </motion.h1>

          {/* Sub */}
          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-lg text-charcoal-600 leading-relaxed mb-8 max-w-lg"
          >
            Suunnittele täsmälleen sinulle sopivat verhot verkossa. Valitse kangas,
            syötä mitat – me valmistamme ja toimitamme kotiovellesi.
          </motion.p>

          {/* CTAs */}
          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap gap-3"
          >
            <Link href="/konfiguraattori" className="btn-primary gap-2">
              Aloita suunnittelu
              <ArrowRight size={16} />
            </Link>
            <a href="#kankaat" className="btn-secondary gap-2">
              Katso kankaat
            </a>
          </motion.div>

          {/* Social proof */}
          <motion.div
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-10 flex items-center gap-4"
          >
            <div className="flex -space-x-2">
              {[
                "bg-cream-300", "bg-charcoal-400", "bg-forest-400",
                "bg-cream-500", "bg-charcoal-600",
              ].map((c, i) => (
                <div
                  key={i}
                  className={`w-8 h-8 rounded-full border-2 border-[#F7F3ED] ${c}`}
                />
              ))}
            </div>
            <div className="text-sm text-charcoal-600">
              <span className="font-semibold text-charcoal-800">4,9 / 5</span>
              {" "}· yli 1 200 tyytyväistä asiakasta
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-charcoal-400"
      >
        <span className="text-xs tracking-widest uppercase">Vierittää</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
          className="w-px h-8 bg-charcoal-300"
        />
      </motion.div>
    </section>
  );
}
