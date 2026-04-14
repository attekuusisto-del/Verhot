"use client";

import Link from "next/link";
import { Instagram, Facebook, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-charcoal-800 text-cream-200 fabric-texture">
      <div className="container-max section-padding py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <p
              className="text-cream-50 tracking-[0.18em] font-normal mb-3"
              style={{ fontFamily: "var(--font-bodoni), serif", fontSize: "20px" }}
            >
              NORDLIN
            </p>
            <p className="text-sm text-cream-300 leading-relaxed">
              Kauniit mittatilausverhot suoraan kotiisi. Kotimainen laatu, nopea toimitus.
            </p>
            <div className="flex items-center gap-3 mt-5">
              <a href="#" aria-label="Instagram" className="p-2 rounded-full bg-charcoal-700 hover:bg-forest-600 transition-colors">
                <Instagram size={16} />
              </a>
              <a href="#" aria-label="Facebook" className="p-2 rounded-full bg-charcoal-700 hover:bg-forest-600 transition-colors">
                <Facebook size={16} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-semibold text-cream-50 uppercase tracking-wider mb-4">Navigaatio</h3>
            <ul className="space-y-2 text-sm text-cream-300">
              {[
                { href: "#tuotteet", label: "Tuotteet" },
                { href: "/konfiguraattori", label: "Konfiguraattori" },
                { href: "#kankaat", label: "Kangasgalleria" },
                { href: "#ukk", label: "UKK" },
              ].map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="hover:text-cream-50 transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-cream-50 uppercase tracking-wider mb-4">Yhteystiedot</h3>
            <ul className="space-y-3 text-sm text-cream-300">
              <li className="flex items-start gap-2">
                <MapPin size={15} className="mt-0.5 shrink-0 text-forest-400" />
                <span>Tekstiilikatu 12, 00180 Helsinki</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={15} className="shrink-0 text-forest-400" />
                <a href="tel:+358401234567" className="hover:text-cream-50 transition-colors">
                  +358 40 123 4567
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={15} className="shrink-0 text-forest-400" />
                <a href="mailto:tilaukset@nordlin.fi" className="hover:text-cream-50 transition-colors">
                  tilaukset@nordlin.fi
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-sm font-semibold text-cream-50 uppercase tracking-wider mb-4">Uutiskirje</h3>
            <p className="text-sm text-cream-300 mb-4">
              Saat vinkkejä sisustukseen ja uusimmat kangasuutuudet.
            </p>
            <form className="flex flex-col gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="sähköpostisi@esimerkki.fi"
                className="px-3 py-2.5 text-sm bg-charcoal-700 text-cream-100 placeholder-cream-400 border border-charcoal-600 rounded-sm focus:outline-none focus:border-forest-400 transition-colors"
              />
              <button type="submit" className="btn-primary justify-center text-sm py-2.5 bg-forest-600 hover:bg-forest-700">
                Tilaa
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-charcoal-700 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream-400">
          <p>© {new Date().getFullYear()} Nordlin. Kaikki oikeudet pidätetään.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-cream-200 transition-colors">Tietosuoja</a>
            <a href="#" className="hover:text-cream-200 transition-colors">Käyttöehdot</a>
            <a href="#" className="hover:text-cream-200 transition-colors">Evästeet</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
