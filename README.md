<p align="center">
  <img src="./docs/assets/hero-banner.svg" alt="CloudQuest — AWS Knowledge Arena Bauen Edition" width="100%" />
</p>

<h1 align="center">CloudQuest — AWS Knowledge Arena</h1>

<p align="center">
  A competitive, timed quiz web application engineered for <strong>100+ concurrent students</strong> and instructors.<br />
  Built with <strong>Next.js 14 (App Router)</strong>, <strong>Framer Motion</strong>, <strong>Tailwind CSS</strong>, and <strong>Supabase (PostgreSQL + Auth + RLS + RPC)</strong>.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-14-3E007A?style=for-the-badge&logo=nextdotjs&logoColor=CEFF1A" alt="Next.js 14" />
  <img src="https://img.shields.io/badge/Framer_Motion-Scroll_Choreography-7B00E8?style=for-the-badge&logo=framer&logoColor=CEFF1A" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/Supabase-PostgreSQL_17-3E007A?style=for-the-badge&logo=supabase&logoColor=CEFF1A" alt="Supabase" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-5A00B8?style=for-the-badge&logo=tailwindcss&logoColor=CEFF1A" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Deployed_on-Vercel-CEFF1A?style=for-the-badge&logo=vercel&logoColor=3E007A" alt="Vercel" />
</p>

---

## Table of Contents

1. [Visual Design System & Mascot Cast](#-visual-design-system--mascot-cast)
2. [Product Workflows & Features](#-product-workflows--features)
3. [System Architecture & Route Map](#-system-architecture--route-map)
4. [Database Schema, Security & Tiebreakers](#-database-schema-security--tiebreakers)
5. [Getting Started (Local Development)](#-getting-started-local-development)
6. [Production Deployment (Vercel)](#-production-deployment-vercel)
7. [Operational Notes & Credits](#-operational-notes--credits)

---

## 🎨 Visual Design System & Mascot Cast

CloudQuest uses a unified **Bauen-inspired low-poly arcade aesthetic** across every public and authenticated route (`/` through `/admin/*`):

<p align="center">
  <img src="./docs/assets/mascot-cast.svg" alt="CloudQuest Mascots & Low-Poly Illustration Cast" width="100%" />
</p>

### Core Palette & Typography

| Token | Hex / Value | Usage Across the App |
| :--- | :--- | :--- |
| **Electric Purple** | `#7B00E8` / `#6B00CE` | Primary canvas & radial sunburst backdrop (`bg-bauen-sunburst`) |
| **Deep Extrusion Purple** | `#3E007A` | 3D extruded headline shadows, card borders, brutalist drop shadows |
| **Card Violet** | `#5A00B8` / `#4A008F` | Secondary surfaces, step cards, header pills, footer |
| **Electric Lime** | `#CEFF1A` | Primary CTAs, Play button, active navigation, 1st-place Champion cards |
| **Chunky Cream** | `#FFFDF5` | High-contrast question cards, auth panels, rankings tables, display titles |
| **Micro-Accents** | `#FFD600` · `#FF5A36` · `#26B4FF` | Timer alerts, wrench/coin/cursor doodles, low-poly server & crystal art |
| **Display Fonts** | `Titan One` · `Rubik` | 3D extruded hero titles (`.font-bauen`) and UI headings (`.font-bauen-logo`) |
| **Body & Code Fonts** | `Plus Jakarta Sans` · `JetBrains Mono` | Readable question copy, countdown clocks, and 6-character join codes |

### Scroll Choreography (`framer-motion`)
- Wrapped in `<MotionConfig reducedMotion="user">` so OS reduced-motion preferences are respected automatically.
- **2.5D Capsule Parallax**: Five independent low-poly SVG layers (`sky`, `mountains`, `lake`, `autumn forest & pier`, `foreground rocks`) translate at distinct speeds via `useScroll` + `useTransform`.
- **Full-Page Storytelling**: Top spring-damped progress bar (`useSpring`), horizontal scroll-scrubbed kinetic ticker, staggered `whileInView` step cards, and a scroll-scaled lime CTA banner.
