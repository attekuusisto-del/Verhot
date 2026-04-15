# Nordlin – Projektimuistiinpanot

**Päivitetty:** 2026-04-15  
**Repositorio:** https://github.com/attekuusisto-del/Verhot  
**Tuotanto:** Vercel (automaattinen deploy main-haarasta)

---

## Yleiskuvaus

Nordlin on mittatilausverhoja myyvän yrityksen verkkosivusto. Asiakas konfiguroi haluamansa verhon verkossa (tyyppi, mitat, kangas, lisävalinnat), jonka jälkeen lähettää yhteydenottopyynnön. Sivusto on rakennettu Next.js App Router -arkkitehtuurilla.

---

## Tekninen stack

| Teknologia | Versio | Käyttötarkoitus |
|---|---|---|
| Next.js | 16.x | Framework, App Router, SSR |
| React | 19 | UI-komponentit |
| TypeScript | 5 | Tyypitys |
| Tailwind CSS | 3.4 | Tyylit |
| Framer Motion | 11 | Animaatiot |
| Zustand | 5 | Konfiguraattorin tila |
| React Hook Form | 7 | Lomakkeet |
| Zod | 3 | Validointi |
| Lucide React | 0.460 | Ikonit |

---

## Fontit

| Fontti | Käyttö | Painot |
|---|---|---|
| Bodoni Moda | Logo (NORDLIN) | 400, 500 |
| Cormorant Garamond | Otsikot h1–h4 | 300, 400, 500, 600 |
| DM Sans | Leipäteksti, napit, lomakkeet | 300, 400, 500, 600 |

Kaikki fontit ladataan `next/font/google` -importilla (ei ulkoisia HTTP-pyyntöjä).

---

## Väripaletti

| Muuttuja | Hex | Käyttö |
|---|---|---|
| Sivuston tausta | `#F7F3ED` | Kaikki sivut |
| Hero-tausta | `#FAF8F5` | Hero-osio |
| Pääotsikko | `#1A1A1A` | NORDLIN-logo, hero h1 |
| Slogan | `#6B6560` | Hero-slogan |
| Viiva | `#E5DED4` | Hero-divider |
| Scroll-indikaattori | `#C4BBB0` | Hero chevron |
| CTA hover | `#8B6F4E` | Nappi hover-tila |
| Charcoal-800 | `#292524` | Pääotsikot, napit |
| Forest-600 | `#4a7c59` | Aksenttiväri |

---

## Sivurakenne

```
/                    — Landing page
/konfiguraattori     — Tilauswizard (5 askelta)
```

### Landing page -sektiot (järjestyksessä)

1. **HeroSection** – Koko näytön hero: NORDLIN-logo, slogan, CTA-nappi, scroll-indikaattori
2. **FeaturesSection** – "Miksi Nordlin?" – 4 ominaisuuskorttia
3. **HowItWorksSection** – "Näin tilaat" – 4-askelinen prosessi-stepper
4. **FabricGallerySection** – Kangasgalleria suodattimilla (kaikki / yksiväriset / tekstuurit / raidalliset)
5. **TestimonialsSection** – 4 asiakasarvostelua
6. **FaqSection** – 6 UKK-kysymystä accordion-tyylillä
7. **CtaSection** – Loppu-CTA

### Konfiguraattori-wizard (5 askelta)

| Askel | Komponentti | Sisältö |
|---|---|---|
| 1 | StepType | Verhon tyyppi (4 vaihtoehtoa) |
| 2 | StepDimensions | Mitat cm (leveys + korkeus), live CSS-esikatselu |
| 3 | StepFabric | Kangasvalinta (12 vaihtoehtoa), live esikatselu |
| 4 | StepOptions | Kiinnitystapa + vuoritus |
| 5 | StepSummary | Yhteenveto, hintalaskuri, yhteydenottolomake |

---

## Tiedostorakenne

```
src/
├── app/
│   ├── globals.css
│   ├── icon.svg                  — Favicon (N-kirjain)
│   ├── layout.tsx                — Root layout, font-importit, metadata
│   ├── page.tsx                  — Landing page
│   └── konfiguraattori/
│       └── page.tsx
├── components/
│   ├── configurator/
│   │   ├── CurtainPreview.tsx    — Live CSS-verhonäkymä
│   │   ├── StepIndicator.tsx     — Askelmittari (desktop + mobile)
│   │   ├── StepWizard.tsx        — Wizard-runko, navigaatio
│   │   └── steps/
│   │       ├── StepType.tsx
│   │       ├── StepDimensions.tsx
│   │       ├── StepFabric.tsx
│   │       ├── StepOptions.tsx
│   │       └── StepSummary.tsx
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   └── sections/
│       ├── HeroSection.tsx
│       ├── FeaturesSection.tsx
│       ├── HowItWorksSection.tsx
│       ├── FabricGallerySection.tsx
│       ├── TestimonialsSection.tsx
│       ├── FaqSection.tsx
│       └── CtaSection.tsx
├── lib/
│   ├── fabrics.ts                — 12 kankaan staattinen katalogi
│   └── utils.ts                  — cn(), formatPrice()
└── store/
    └── configuratorStore.ts      — Zustand-store
```

---

## Versiohallinta

| Commit | Hash | Kuvaus |
|---|---|---|
| 1 | `dd6f319` | Initial commit – koko projekti: landing page + konfiguraattori |
| 2 | `a66176d` | Add README |
| 3 | `dfb1e22` | Fontti- ja väripäivitykset (Cormorant Garamond + DM Sans, tausta #F7F3ED) |
| 4 | `daf17d1` | Logo Bodoni Moda, hero-osio uudistettu |

---

## Keskeneräistä / TODO

- [ ] API-reitti tilauslomakkeelle (StepSummary lähettää tällä hetkellä vain simuloidun pyynnön)
- [ ] Sähköpostivahvistus tilauksesta (esim. Resend tai Nodemailer)
- [ ] Kangasgalleria CMS:stä tai API:sta (nyt staattinen `fabrics.ts`)
- [ ] Oikeat tuotekuvat kankaisiin
- [ ] Google Analytics tai Vercel Analytics
- [ ] Tilausten hallintapaneeli

---

## Kehitys paikallisesti

```bash
cd C:\Users\AtteKuusisto\verhot
npm run dev
# → http://localhost:3000
```

## Deploy

```bash
git add .
git commit -m "kuvaus"
git push
# Vercel deployaa automaattisesti
```
