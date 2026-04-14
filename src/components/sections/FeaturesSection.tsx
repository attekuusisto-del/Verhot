"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Ruler, Palette, Truck, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: Ruler,
    title: "Täsmälliset mitat",
    desc: "Syötä ikkunasi mitat senttimetrin tarkkuudella. Ei standardikokoja – jokainen verho tehdään sinulle.",
  },
  {
    icon: Palette,
    title: "50+ kankaat",
    desc: "Pellavasta sammettiin, puuvillasta pimennyskankaisiin. Löydä väri ja tunnelma, joka sopii kotiisi.",
  },
  {
    icon: Truck,
    title: "Toimitus 2–3 vk",
    desc: "Tilaat verkossa, me valmistamme käsityönä ja toimitamme suoraan kotiovellesi.",
  },
  {
    icon: ShieldCheck,
    title: "Tyytyväisyystakuu",
    desc: "Jos verho ei vastaa odotuksia, korjaamme tai vaihdamme sen ilman kuluja.",
  },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

export function FeaturesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="tuotteet" className="py-20 sm:py-28 bg-white" ref={ref}>
      <div className="container-max section-padding">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-charcoal-800 mb-3">
            Miksi VerhoPiste?
          </h2>
          <p className="text-charcoal-600 max-w-xl mx-auto">
            Teemme mittatilausverhot helpoksi – suunnittelusta tilaukseen muutamassa minuutissa.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {features.map((f) => (
            <motion.div key={f.title} variants={item} className="group">
              <div className="w-12 h-12 rounded-sm bg-cream-100 group-hover:bg-forest-600/10 flex items-center justify-center mb-4 transition-colors">
                <f.icon size={22} className="text-charcoal-700 group-hover:text-forest-600 transition-colors" />
              </div>
              <h3 className="font-serif text-lg font-semibold text-charcoal-800 mb-2">{f.title}</h3>
              <p className="text-sm text-charcoal-600 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
