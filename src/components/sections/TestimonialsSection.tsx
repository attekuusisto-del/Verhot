"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Maija Virtanen",
    location: "Helsinki",
    rating: 5,
    text: "Konfiguraattori oli todella helppo käyttää. Syötin mitat, valitsin pellavavärin ja kaksi viikkoa myöhemmin verhot olivat kotona – täydellinen istuvuus!",
  },
  {
    name: "Pekka Korhonen",
    location: "Tampere",
    rating: 5,
    text: "Tilasimme pimennysverhot lasten makuuhuoneeseen. Laatu on erinomainen ja kangas tuntuu luksukselta. Tullaan varmasti tilaamaan lisää.",
  },
  {
    name: "Anna-Liisa Mäkinen",
    location: "Turku",
    rating: 5,
    text: "Palvelu oli ystävällistä ja toimitus nopeaa. Samettiverhot ovat juuri sellaisia kuin kuvissa – väri ja laatu täsmäävät täydellisesti.",
  },
  {
    name: "Timo Järvinen",
    location: "Oulu",
    rating: 4,
    text: "Hyvä hinta-laatu-suhde. Asennus oli helppoa ja verhot näyttävät kalliilta, vaikka hinta oli kohtuullinen. Suosittelen.",
  },
];

export function TestimonialsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="py-20 sm:py-28 bg-charcoal-800 fabric-texture" ref={ref}>
      <div className="container-max section-padding">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-cream-50 mb-3">
            Asiakkaat kertovat
          </h2>
          <p className="text-cream-300 max-w-lg mx-auto">
            Yli tuhat tyytyväistä asiakasta – tässä joitakin heidän kokemuksiaan.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-charcoal-700/60 border border-charcoal-600/40 rounded-sm p-6 flex flex-col gap-4"
            >
              {/* Quote icon */}
              <Quote size={20} className="text-forest-400 shrink-0" />

              {/* Stars */}
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star
                    key={j}
                    size={13}
                    className={j < t.rating ? "text-cream-400 fill-cream-400" : "text-charcoal-500"}
                  />
                ))}
              </div>

              <p className="text-sm text-cream-200 leading-relaxed flex-1">
                &ldquo;{t.text}&rdquo;
              </p>

              <div>
                <p className="text-sm font-semibold text-cream-50">{t.name}</p>
                <p className="text-xs text-cream-400">{t.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
