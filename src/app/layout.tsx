import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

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
    <html lang="fi">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
