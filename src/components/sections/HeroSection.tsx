"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

export function HeroSection() {
  const scrollToNext = () => {
    const next = document.getElementById("tuotteet");
    next?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" style={{ background: "#FAF8F5" }}>
      <div className="flex flex-col items-center text-center px-4">

        {/* Brand name */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          style={{
            fontFamily: "var(--font-bodoni), serif",
            fontWeight: 400,
            letterSpacing: "0.18em",
            color: "#1A1A1A",
            fontSize: "clamp(40px, 8vw, 72px)",
            marginBottom: "1.5rem",
            textTransform: "uppercase",
          }}
        >
          NORDLIN
        </motion.h1>

        {/* Divider line */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          style={{
            width: 80,
            height: 1,
            backgroundColor: "#E5DED4",
            marginBottom: "1.5rem",
          }}
        />

        {/* Slogan */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          style={{
            fontFamily: "var(--font-cormorant), serif",
            fontWeight: 300,
            fontStyle: "italic",
            letterSpacing: "0.06em",
            color: "#6B6560",
            fontSize: "clamp(20px, 3vw, 28px)",
          }}
        >
          Ikkunasi, sinun tyylilläsi
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          style={{ marginTop: "3rem" }}
        >
          <Link
            href="/konfiguraattori"
            className="inline-block transition-colors duration-300"
            style={{
              fontFamily: "var(--font-dm-sans), sans-serif",
              fontSize: 15,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              backgroundColor: "#1A1A1A",
              color: "#FAF8F5",
              padding: "16px 48px",
              borderRadius: 0,
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#8B6F4E")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#1A1A1A")}
          >
            Suunnittele verhosi
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToNext}
        aria-label="Vieritä alas"
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        style={{ color: "#C4BBB0", background: "none", border: "none", cursor: "pointer" }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown size={24} strokeWidth={1.5} />
        </motion.div>
      </button>
    </section>
  );
}
