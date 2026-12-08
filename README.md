# Kondani Holdings Group

Corporate website and custom Content Management System (CMS) for **Kondani Holdings Group** — a 100% Malawian-owned multisectoral holding company headquartered in Lilongwe, Malawi.

## Overview

Kondani Holdings Group oversees six majority-owned operating subsidiaries across vital industries:

1. **Techgenius Systems Ltd** — Technology & Digital Transformation
2. **Kondani Tradings & General Dealers** — General Trade & Wholesale Distribution
3. **Kondani Real Estate** — Commercial & Residential Property Development
4. **Kondani Car Hire** — Corporate & Tourism Fleet Mobility
5. **Kondani Farms** — Commercial & Climate-Resilient Agriculture
6. **Kondani Construction & Tiyeni Ltd** — Civil Engineering & Construction

## Tech Stack

- **Framework:** Next.js 16.5.0 (App Router & Turbopack)
- **Language:** TypeScript & React 19
- **Styling:** Tailwind CSS v4 (`@tailwindcss/turbopack`)
- **Animations:** Framer Motion (with `prefers-reduced-motion` support)
- **Icons:** `react-icons` (`lu` & `fa6`)
- **Interactive Maps:** Leaflet (multi-pin Malawi map) & Google Maps embeds

## Pages & Routes

### Public Website
- `/` — Home summary page (100vh hero, group overview tabs, 6-pillar services summary, group advantage showcase, careers preview, and site-wide CTA)
- `/about` — Group story, Vision & Mission, featured projects, core values, and interactive multi-pin Malawi map
- `/services` — Alternating editorial showcase of all six subsidiaries, 3-step delivery framework, and FAQs
- `/careers` — Searchable job directory with department/location filter pop-up
- `/careers/[id]` — Full job listing details (Responsibilities, Requirements, Benefits), social sharing (WhatsApp, Facebook, LinkedIn, X, Email, Copy Link), and validated application modal (CV, Cover Letter, Certificates)
- `/contact` — Atmospheric banner, validated split contact card, and Lilongwe HQ Google Map
- `/terms` & `/privacy` — Terms & Conditions and Privacy Policy
- `/maintenance` & `/forbidden` — Full-page status views alongside `404` (`app/not-found.tsx`) and `500` (`app/error.tsx`, `app/global-error.tsx`)

### Custom CMS Portal (Static Preview)
- `/cms/login` — Split slash-divider authentication flow (Login, Forgot Password, Verify & Confirm Password, and 6-digit 2FA)
- `/cms` — Responsive dashboard with desktop sidebar, mobile bottom navigation bar, page-by-page section tabs, job listing & candidate application viewer/downloader, media library, site settings, user management, slide-over editor drawer, and confirmation modals (`localStorage` persisted)

## Project Structure

```text
app/                  # Next.js App Router pages, layouts, and error boundaries
components/
  cms/                # CMS auth flow, dashboard, editor drawer, modals, settings
  sections/           # Page sections (Hero, Portfolio, MalawiMap, Careers, Footer, etc.)
  ui/                 # Reusable primitives (Navbar, PillButton, StatCard, MotionPrimitives, etc.)
lib/                  # Centralized site data (kondani-data.ts) & CMS types (cms-types.ts)
public/images/        # Local photography and Kondani Holdings Group logo
```

## Getting Started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

- `npm run dev` — Start local development server
- `npm run build` — Build optimized production bundle
- `npm run start` — Start production server
- `npm run lint` — Run ESLint

---

© 2026 Kondani Holdings Group. All rights reserved. | Lilongwe, Malawi  
Developed by [Goldenhour](https://goldenhour265.com)
