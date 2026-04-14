"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { Pencil, Scissors, Package, Home } from "lucide-react";

const steps = [
  {
    icon: Pencil,
    number: "01",
    title: "Konfiguroi",
    desc: "Valitse verhon tyyppi, kangas ja anna tarkat mitat konfiguraattorissämme.",
  },
  {
    icon: Scissors,
    number: "02",
    title: "Valmistamme",
    desc: "Ompelijamme valmistaa verhotko käsityönä tilauksen mukaisesti 5–10 arkipäivässä.",
  },
  {
    icon: Package,
    number: "03",
    title: "Pakkaamme",
    desc: "Verhot pakataan huolellisesti ryppyjä ehkäisevällä tavalla lähetystä varten.",
  },
  {
    icon: Home,
    number: "04",
    title: "Toimitetaan",
    desc: "Paketti saapuu kotiovellesl 2–3 viikon sisällä tilauksesta.",
  },
];

export function HowItWorksSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="miten-toimii" className="py-20 sm:py-28 bg-cream-50" ref={ref}>
      <div className="container-max section-padding">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-charcoal-800 mb-3">
            Näin tilaat
          </h2>
          <p className="text-charcoal-600 max-w-lg mx-auto">
            Koko prosessi tilauksesta toimitukseen – neljässä helpossa askeleessa.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connector line (desktop) */}
          <div
            aria-hidden
            className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-cream-300"
          />

          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center text-center"
            >
              {/* Circle */}
              <div className="relative z-10 w-16 h-16 rounded-full bg-charcoal-800 flex items-center justify-center mb-4 shadow-md">
                <step.icon size={22} className="text-cream-50" />
              </div>
              <span className="text-xs font-semibold tracking-widest text-charcoal-400 uppercase mb-1">
                {step.number}
              </span>
              <h3 className="font-serif text-lg font-semibold text-charcoal-800 mb-2">{step.title}</h3>
              <p className="text-sm text-charcoal-600 leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center mt-12"
        >
          <Link href="/konfiguraattori" className="btn-primary">
            Aloita tilaus nyt
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
