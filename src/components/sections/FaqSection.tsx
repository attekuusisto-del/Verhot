"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    q: "Miten mittaan ikkunani oikein?",
    a: "Mittaa kaihdettava alue senttimetreissä: leveys seinän tai kiskopidikkeen kohdalta ja korkeus ylälaidasta lattiaan tai haluamaasi pituuteen. Ohjevideo löytyy konfiguraattorista.",
  },
  {
    q: "Kuinka kauan toimituksessa kestää?",
    a: "Tavallisesti 2–3 viikkoa tilauksesta. Ruuhka-aikoina (joulu, kesä) varaa lisäaikaa. Saat sähköpostiin vahvistuksen ja seurantalinkin heti tilauksen hyväksymisen jälkeen.",
  },
  {
    q: "Voiko tilausta muuttaa tai peruuttaa?",
    a: "Tilauksia voidaan muuttaa 48 tunnin sisällä tilauksesta, ennen kuin valmistus alkaa. Ota yhteyttä sähköpostitse tai puhelimitse.",
  },
  {
    q: "Millainen on tyytyväisyystakuu?",
    a: "Jos valmis tuote ei vastaa tilausta (väri, mitat), korjaamme tai vaihdamme sen ilmaiseksi. Väripoikkeamat ruudun ja todellisen kankaan välillä eivät kata takuuta – tilaa siksi ilmainen kangasnäyte ensin.",
  },
  {
    q: "Onko kangasnäytteitä saatavilla?",
    a: "Kyllä! Tilaa jopa 5 ilmaista kangasnäytettä verkkokaupastamme. Näytteet lähetetään 3–5 arkipäivässä.",
  },
  {
    q: "Miten kiinnitän verhot?",
    a: "Toimitus sisältää asennusohjeet. Useimpiin verhomalleihin sopivat standardikiinnikkeet. Voit valita konfiguraattorissa kiskon, tangon tai suoraseinäkiinnityksen.",
  },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-cream-200 last:border-0">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between gap-4 py-5 text-left group"
      >
        <span className="font-medium text-charcoal-800 group-hover:text-charcoal-600 transition-colors">
          {q}
        </span>
        <ChevronDown
          size={18}
          className={cn(
            "shrink-0 text-charcoal-400 transition-transform duration-200",
            open && "rotate-180"
          )}
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-sm text-charcoal-600 leading-relaxed">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FaqSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="ukk" className="py-20 sm:py-28 bg-cream-50" ref={ref}>
      <div className="container-max section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-charcoal-800 mb-3">
              Usein kysyttyä
            </h2>
            <p className="text-charcoal-600 text-sm leading-relaxed">
              Etkö löydä vastausta? Ota yhteyttä:{" "}
              <a href="mailto:tilaukset@verhopiste.fi" className="text-forest-600 underline underline-offset-2">
                tilaukset@verhopiste.fi
              </a>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-2"
          >
            {faqs.map((faq) => (
              <FaqItem key={faq.q} q={faq.q} a={faq.a} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
