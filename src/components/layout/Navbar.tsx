"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "#tuotteet",    label: "Tuotteet" },
  { href: "#miten-toimii", label: "Miten toimii" },
  { href: "#kankaat",    label: "Kankaat" },
  { href: "#ukk",        label: "UKK" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-[#F7F3ED]/95 backdrop-blur-sm shadow-sm"
          : "bg-transparent"
      )}
    >
      <nav className="container-max section-padding flex items-center justify-between h-16 sm:h-20">
        {/* Logo */}
        <Link
          href="/"
          className="text-charcoal-800 tracking-[0.18em] font-normal"
          style={{ fontFamily: "var(--font-bodoni), serif", fontSize: "clamp(22px, 3vw, 28px)" }}
        >
          NORDLIN
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm text-charcoal-600 hover:text-charcoal-800 transition-colors font-medium"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <Link href="/konfiguraattori" className="hidden md:inline-flex btn-primary text-sm py-2 px-4">
          Tilaa mittatilaus
        </Link>

        {/* Mobile burger */}
        <button
          className="md:hidden p-2 text-charcoal-800"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Valikko"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-[#F7F3ED] border-t border-cream-200 shadow-lg"
          >
            <ul className="section-padding py-4 flex flex-col gap-4">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    className="block text-base text-charcoal-700 hover:text-charcoal-900 font-medium py-1"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  href="/konfiguraattori"
                  onClick={() => setMenuOpen(false)}
                  className="btn-primary w-full justify-center text-sm py-2.5"
                >
                  Tilaa mittatilaus
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
