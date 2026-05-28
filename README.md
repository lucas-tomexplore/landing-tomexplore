# TomExplore — Landing Preview

Preview standalone de la landing TomExplore. Projet Vite + React + TS isolé, sans Ionic ni Capacitor, déployable directement sur Vercel.

## Stack

- React 19 + TypeScript
- Vite
- GSAP + ScrollTrigger
- Lenis (smooth scroll)
- Leaflet + react-leaflet (carte interactive Bento)

## Dev local

```bash
npm install
npm run dev
```

Ouvre `http://localhost:5173`.

## Build production

```bash
npm run build
npm run preview   # sert le dossier dist en local
```

## Deploy Vercel

1. Push ce repo sur GitHub
2. Sur Vercel: New Project → Import du repo GitHub
3. Vercel auto-detecte Vite, aucune config nécessaire. Deploy.

## Structure

```
src/
├── main.tsx              # entrée (charge variables.css + Landing)
├── theme/variables.css   # tokens (font weights, brand colors)
└── landing/
    ├── Landing.tsx       # composition des sections
    ├── Landing.css
    ├── components/       # LandingHeader, QrCodePopup, MagneticButton, PhoneMockup, etc.
    ├── hooks/            # useLenisScroll, useScrollAnimations
    └── sections/         # HeroSky, BentoFeatures, TripleMockup, Orbits, Stats, Lifestyle, Testimonials, FinalCTA, Footer
```

Les assets (mockups, logo, vidéo orbits, QR code) sont dans `public/assets/`.
# landing-tomexplore
# landing-tomexplore
