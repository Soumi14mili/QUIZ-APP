# Bauen-Inspired CloudQuest Landing Page Design

**Date:** 2026-12-01  
**Project:** CloudQuest (`QUIZ-APP`) — `/home/Argha/Projects/QUIZ-APP`  
**Approach:** Approach 1 — Framer Motion Scroll Choreography + Layered Low-Poly SVG Scene

---

## 1. Intent & Why

Redesign CloudQuest's public landing page (`/`) to match the exact visual aesthetic, composition, color palette, and playful energy of the Bauen Dribbble reference while keeping CloudQuest's product purpose (timed AWS quiz arena, interactive preview, and live class leaderboards) front and center, enhanced with clean, artistic scroll-based animations across the entire page.

## 2. Goals, Non-Goals & Anti-Goals

### Goals
- **Visual Fidelity to Bauen Reference**:
  - Electric purple sunburst background (`#7B00E8` base with `#6B00CE` radial rays) extending from the very top edge behind the header.
  - Minimal single-row header: chunky `CLOUDQUEST` brand mark on the left, clean horizontal links in the center (active item highlighted in lime-yellow), and an electric lime-yellow (`#CEFF1A`) pill CTA button on the right with dark purple (`#3E007A`) border/shadow.
  - Oversized, ultra-chunky cream (`#FFFDF5`) 3D extruded two-line display headline (`BUILD YOUR` / `CLOUD SKILLS` or `READY. SET.` / `CLOUD QUEST`) with `#3E007A` deep extrusion shadow, tucked micro-doodles (orange wrench, yellow `+` coin, cyan mouse cursor), overlapping the top rim of the media capsule.
  - Wide stadium/pill (`rounded-full`) showcase viewport featuring a custom multi-layer low-poly autumn/cloud world illustration and a centered `#CEFF1A` circular Play button (`▶`).
- **Artistic Scroll-Based Animations (Entire Landing Page)**:
  - Driven by `framer-motion` (`useScroll`, `useTransform`, `useSpring`, `whileInView`) wrapped in `<MotionConfig reducedMotion="user">`.
  - Scroll-linked parallax on the sunburst rays, floating headline doodles, and 2.5D depth layers inside the low-poly capsule.
  - Smooth spring-damped reveals, staggered card entrances, scroll-driven progress indicator, and cohesive below-the-fold storytelling sections styled strictly in the Bauen purple, cream, and lime palette.
- **Interactive Product Hook**:
  - Clicking the centered lime Play button inside the pill capsule reveals an interactive CloudQuest AWS demo quiz question right inside the capsule (or lets the user jump straight into `/dashboard` / `/login`), preserving the landing page's hands-on quiz preview.

### Non-Goals
- No redesign of authenticated or secondary routes (`/login`, `/register`, `/dashboard`, `/quiz/[sessionId]`, `/results/[attemptId]`, `/leaderboard`, `/leaderboard/[sessionId]`, `/admin/*`).
- No changes to Supabase migrations, RPCs, auth context, or `backend/`.
- No removal of existing font tokens (`Fraunces` `.font-display`) used by inner pages.

### Anti-Goals
- No horizontal overflow caused by parallax transforms (`overflow-x-hidden` on page sections).
- No jarring or sluggish scroll traps (keep native browser scrolling smooth, only attach lightweight `useScroll` transforms).
- No broken `/#leaderboard` anchor links (either link directly to `/leaderboard` or provide an `#leaderboard` section on `/`).

## 3. Architecture & File Changes

### Dependencies
- Add `framer-motion` to `frontend/package.json`.

### Modified Files
1. `frontend/src/app/layout.jsx`
   - Load chunky display Google Font (`Sigmar` or `Titan One` + `Rubik` for blocky `BAUEN`-style lettering) alongside existing `Fraunces`, `Plus Jakarta Sans`, and `JetBrains Mono`.
2. `frontend/src/index.css` & `frontend/tailwind.config.js`
   - Add `.font-bauen` font family utility, radial sunburst background helper, 3D extruded text-shadow helpers, and Bauen color/shadow tokens without breaking existing light/dark styles on inner pages.
3. `frontend/src/components/Navbar.jsx`
   - Hide the default `Navbar` on `/` (just as it hides on `/quiz/*`) so the landing page renders the integrated Bauen transparent header seamlessly over the purple sunburst hero. All other routes keep their existing `Navbar`.
4. `frontend/src/app/page.jsx`
   - Complete Bauen-inspired CloudQuest landing page composed of modular components.

### New Landing Page Components (`frontend/src/components/landing/`)
1. `BauenNavbar.jsx`: Single-row Bauen header matching the reference layout:
   - Left: `CLOUDQUEST` two-tone blocky logo (`/`).
   - Center: 4 clean links — `How it works` (`#how-it-works`), `Arena` (`#arena`, smooth-scrolls to the interactive capsule), `Leaderboard` (`/leaderboard`), and `Admin` (`/admin/login`, or `/admin/dashboard` if signed in as admin; hidden or labeled `Console` when already in admin role).
   - Right: `#CEFF1A` lime pill CTA (`Start Quiz` -> `/login` when logged out; `Dashboard` -> `/dashboard` or `/admin/dashboard` when logged in), plus a compact `Sign out` icon/text button when authenticated so signed-in users are never trapped without logout on `/`. Includes a clean mobile menu drawer.
2. `BauenHero.jsx`: Full-bleed `#7B00E8` sunburst backdrop with scroll-linked subtle ray rotation/scale, chunky `#FFFDF5` 3D extruded headline with scroll-drifting micro-doodles (wrench, coin, cursor), overlapping the wide stadium-shaped `BauenShowcaseCapsule` (`id="arena"`).
3. `BauenShowcaseCapsule.jsx`: Pill-shaped (`rounded-full`) 2.5D parallax low-poly vector scene (amber sky, faceted mountains, coral/terracotta autumn pines, cliff bridge with tiny explorer + cloud mascot, lake reflection, foreground rocks) + centered `#CEFF1A` Play button. Clicking Play smoothly transitions into an interactive CloudQuest AWS mini-quiz inside the capsule (with close/reset button and direct "Enter Arena" link).
4. `BauenScrollSections.jsx`: Below-the-fold artistic scroll sections in the exact Bauen visual system:
   - **Scroll-scrubbed Lime Ticker Band**: Horizontal kinetic strip (`TIMED ARENAS · MILLISECOND TIEBREAKERS · REAL-TIME LEADERBOARDS · BUILT FOR AWS`).
   - **How CloudQuest Works (`#how-it-works`)**: 3 staggered cards (`01 Sign in securely`, `02 Beat the clock`, `03 Claim your rank`) with parallax vertical offsets and spring reveals.
   - **Live Leaderboard & Tiebreaker Preview (`#leaderboard`)**: Artistic split showcase featuring a scroll-animated static illustrative 3-rank podium preview (`#1`, `#2`, `#3` demonstrating score + millisecond tiebreaker format) + button to `/leaderboard`. Static sample data is used here because Supabase RLS restricts `quiz_sessions` reads to `authenticated` users.
   - **Final Lime CTA Card**: Full-width rounded `#CEFF1A` card with `#3E007A` hard shadow, floating doodles, and `Enter the quiz arena` pill button.
   - **Bauen Footer**: Deep `#3E007A` / `#4A008F` footer with CloudQuest links and attribution (`Made with ♡ by Soumili & Swarnendu`).

## 4. Key Design Calls Made
- **Font choice (Builder Call)**: Add Google Font `Titan One` (for the ultra-chunky rounded-corner 3D headline matching `BUILD YOUR OWN WORLD`) + `Rubik` (for the blocky `CLOUDQUEST` header mark), while leaving `Fraunces` intact for inner pages.
- **Header integration (Builder Call)**: Hide the global `Navbar` on `/` and render `BauenNavbar` inside the hero so the purple sunburst covers `y = 0` without a cream bar above it.
- **Theme isolation on `/` (Builder Call)**: Keep `/` locked strictly to the Bauen purple/cream/lime palette and omit `ThemeToggle` on `/` (avoiding `dark:` overrides from `<html>`), while preserving `ThemeToggle` and light/dark support on all inner pages.
- **Static podium preview on `/` (Determined by Project RLS)**: Use illustrative sample ranks in the `#leaderboard` preview band and link to `/leaderboard` for live data, since `quiz_sessions` RLS requires `authenticated` sessions.
- **Artwork inside the capsule (Builder Call)**: Build a multi-layer custom low-poly SVG scene matching the warm autumn/amber/terracotta palette of the reference image rather than a flat bitmap, enabling independent `useTransform` scroll parallax per depth layer.
- **Interactive Play button (Builder Call)**: Toggles an in-capsule interactive CloudQuest demo question (with instant feedback and "Enter Arena" CTA) instead of a dead video modal.
- **Headline Copy (Builder Call)**: Use a punchy two-line 3D headline (`BUILD YOUR` / `CLOUD WORLD` or `READY. SET.` / `CLOUD QUEST`) matching the character density and silhouette of `BUILD YOUR OWN WORLD`.
