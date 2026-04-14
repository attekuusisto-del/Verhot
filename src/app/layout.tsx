import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Verhot & Kaihtimet – Mittatilaustyönä | VerhoPiste",
    template: "%s | VerhoPiste",
  },
  description:
    "Kauniit mittatilausverhot ja kaihtimet kotisi ikkunoihin. Konfiguroi oma verho helposti verkossa – toimitus 2–3 viikossa.",
  keywords: ["verhot", "kaihtimet", "mittatilaus", "pimennysverhot", "rullakaihtimet"],
  openGraph: {
    title: "VerhoPiste – Mittatilausverhot",
    description: "Kauniit mittatilausverhot suoraan kotiisi",
    type: "website",
    locale: "fi_FI",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fi" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
