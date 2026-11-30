# Bauen-Inspired CloudQuest Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild CloudQuest's landing page (`/`) to match the provided Bauen design (electric purple sunburst, chunky 3D cream typography with micro-doodles, lime pill CTAs, and wide pill-shaped low-poly world showcase with Play button) extended across the full page with artistic Framer Motion scroll animations.

**Architecture:** Isolate the Bauen visual system to `/` by hiding the global `Navbar` on `/` and mounting modular `BauenNavbar`, `BauenHero`, `BauenShowcaseCapsule`, and `BauenScrollSections` components wrapped in Framer Motion's `<MotionConfig reducedMotion="user">`. Preserve all existing light/dark theme tokens, `Fraunces` `.font-display`, and inner route layouts untouched.

**Tech Stack:** Next.js 14 (App Router), React 18, Tailwind CSS 3, Framer Motion (`framer-motion`), React Icons (`react-icons`).

**Spec:** [2026-12-01-bauen-landing-page-design.md](file:///home/Argha/Projects/QUIZ-APP/docs/superpowers/specs/2026-12-01-bauen-landing-page-design.md)

## Global Constraints

- Workspace path: `/home/Argha/Projects/QUIZ-APP/frontend`.
- Add `framer-motion` (React 18 compatible, `^11.15.0`) to `frontend/package.json`.
- Landing page `/` palette: `#7B00E8` primary purple, `#6B00CE` sunburst ray purple, `#3E007A` deep purple border/extrusion, `#FFFDF5` chunky cream, `#CEFF1A` electric lime, `#FF5A36` wrench coral, `#FFD600` coin yellow, `#26B4FF` cursor cyan.
- Landing page `/` must remain fixed to the Bauen palette regardless of `html.dark` state and omit `ThemeToggle` on `/`, while inner pages keep `ThemeToggle`, `.font-display` (`Fraunces`), and dark mode intact.
- No horizontal overflow (`overflow-x-hidden` on scroll containers) and all animations must respect `prefers-reduced-motion` via `<MotionConfig reducedMotion="user">`.
- No changes to Supabase migrations, RPCs, auth context, or `backend/`.

## Review Focus

1. **Small-viewport (`375px`) hero overlap**: Oversized 3D two-line headline overlapping the stadium capsule and mobile nav drawer must not clip horizontally or collide with the centered Play button.
2. **Auth-aware header state on `/`**: Signed-in students (`!isAdmin`) and admins (`isAdmin`) must route to `/dashboard` vs. `/admin/dashboard` from the lime CTA and have a working `Sign out` control, while signed-out users see `Start Quiz` → `/login`.
3. **In-capsule Play toggle & parallax preservation**: Clicking the centered lime Play button opens the interactive CloudQuest AWS demo quiz inside the stadium capsule, gives instant answer feedback, and closes cleanly back to the 2.5D parallax scene without breaking `useScroll` refs.
4. **Global `.dark` isolation**: Having `dark` class on `<html>` (from visiting inner pages) must not alter colors or contrast on `/`.
5. **Next.js SSR hydration & build safety**: All `framer-motion` hooks (`useScroll`, `useTransform`, `useSpring`) must live inside `'use client'` components with valid mounted refs so `npm run build` and `npm run lint` pass cleanly.

---

### Task 1: Foundation — Dependencies, Typography, CSS Tokens & Navbar Scoping

**Files:**
- Modify: `frontend/package.json`
- Modify: `frontend/src/app/layout.jsx:1-60`
- Modify: `frontend/src/index.css:1-167`
- Modify: `frontend/tailwind.config.js:1-77`
- Modify: `frontend/src/components/Navbar.jsx:11-25`

**Interfaces:**
- Produces: `framer-motion` installed in `frontend/node_modules`; `.font-bauen`, `.font-bauen-logo`, `.bg-bauen-sunburst`, `.text-shadow-bauen`, `.text-shadow-bauen-sm` CSS classes; `Navbar` returns `null` when `pathname === '/'`.

- [ ] **Step 1: Install `framer-motion` and frontend dependencies**

Run in `/home/Argha/Projects/QUIZ-APP/frontend`:
```bash
npm install framer-motion@^11.15.0
```
Expected: `framer-motion` added to `frontend/package.json` and `node_modules` populated cleanly.

- [ ] **Step 2: Add `Titan One` and `Rubik` fonts in `frontend/src/app/layout.jsx`**

Update the Google Fonts `<link>` in `layout.jsx` to include `Titan+One` and `Rubik:wght@800;900` alongside `Fraunces`, `Plus+Jakarta+Sans`, and `JetBrains+Mono`.

- [ ] **Step 3: Add Bauen typography, sunburst, and 3D shadow utilities in `frontend/src/index.css` and `frontend/tailwind.config.js`**

Define:
- `fontFamily.bauen: ['Titan One', 'Rubik', 'sans-serif']` and `fontFamily.bauenLogo: ['Rubik', 'sans-serif']` in `tailwind.config.js`, plus Bauen color tokens (`bauen.purple: '#7B00E8'`, `bauen.ray: '#6B00CE'`, `bauen.deep: '#3E007A'`, `bauen.cream: '#FFFDF5'`, `bauen.lime: '#CEFF1A'`).
- `.bg-bauen-sunburst` (conic-gradient alternating `#7B00E8` and `#6B00CE` rays radiating from `50% 44%`).
- `.text-shadow-bauen` (chunky `#3E007A` layered 3D extrusion shadow for the hero headline) and `.text-shadow-bauen-sm` (for the `CLOUDQUEST` header mark and step badges).

- [ ] **Step 4: Scope global `Navbar` out of `/` in `frontend/src/components/Navbar.jsx`**

Update the early-return guard in `Navbar.jsx` from `if (pathname?.startsWith('/quiz/'))` to `if (pathname === '/' || pathname?.startsWith('/quiz/')) return null;`.

- [ ] **Step 5: Verify foundation compiles cleanly**

Run: `cd /home/Argha/Projects/QUIZ-APP/frontend && npm run lint && npm run build`
Expected: `next lint` and `next build` exit with code 0.

- [ ] **Step 6: Commit Task 1**

```bash
git add frontend/package.json frontend/package-lock.json frontend/src/app/layout.jsx frontend/src/index.css frontend/tailwind.config.js frontend/src/components/Navbar.jsx
git commit -m "chore(landing): add framer-motion, bauen typography/tokens, and scope navbar off root"
```

---

### Task 2: Bauen Header, Hero Sunburst & 2.5D Low-Poly Interactive Capsule

**Files:**
- Create: `frontend/src/components/landing/BauenNavbar.jsx`
- Create: `frontend/src/components/landing/BauenShowcaseCapsule.jsx`
- Create: `frontend/src/components/landing/BauenHero.jsx`

**Interfaces:**
- Consumes: `useAuth` from `../../context/AuthContext`; `framer-motion` (`motion`, `useScroll`, `useTransform`, `useSpring`, `AnimatePresence`).
- Produces:
  - `BauenNavbar()` — single-row transparent header (`CLOUDQUEST` two-tone logo, `How it works` `#how-it-works`, `Arena` `#arena`, `Leaderboard` `/leaderboard`, `Admin` `/admin/login` or `/admin/dashboard`, `#CEFF1A` pill CTA `Start Quiz`/`Dashboard` + `Sign out` button when authenticated + mobile menu drawer).
  - `BauenShowcaseCapsule({ scrollYProgress })` — `id="arena"`, stadium `rounded-full` container (`border-[4px] border-[#3E007A]`, `shadow-[0_14px_0_#3E007A]`), 5-layer low-poly autumn/cloud SVG scene with independent `useTransform(scrollYProgress, ...)` parallax offsets, centered `#CEFF1A` circular Play button (`▶`) that opens an in-capsule interactive CloudQuest AWS MCQ demo (with instant correctness feedback, replay/close controls, and link to `/login` or `/dashboard`).
  - `BauenHero()` — full-bleed `#7B00E8` hero section mounting `BauenNavbar`, scroll-linked sunburst backdrop, chunky `#FFFDF5` 3D headline (`BUILD YOUR` / `CLOUD WORLD`) with scroll-drifting wrench (`#FF5A36`), `+` coin (`#FFD600`), and cursor (`#26B4FF`) SVG doodles overlapping the top rim of `BauenShowcaseCapsule`.

- [ ] **Step 1: Create `frontend/src/components/landing/BauenNavbar.jsx`**

Implement the minimal single-row header matching the Bauen screenshot (`CLOUD` in `#CEFF1A`, `QUEST` in `#FFFDF5` with `#3E007A` shadow), centered 4-link nav with `#CEFF1A` active indicator, auth-aware lime pill CTA + compact `Sign out` button when `isAuthenticated`, and accessible mobile menu toggle (`375px` safe).

- [ ] **Step 2: Create `frontend/src/components/landing/BauenShowcaseCapsule.jsx`**

Implement the stadium/pill showcase (`id="arena"`):
- Always keep the outer container mounted with a stable `ref` for `useScroll` in `BauenHero` so toggling the demo quiz never detaches scroll refs.
- Render 5 distinct SVG parallax layers (`sky`, `farMountains`, `midTreesAndBridge`, `waterReflection`, `foregroundRocks` + stylized tiny explorer/cloud companion on the bridge) driven by `useTransform(scrollYProgress, [0, 1], ...)`.
- Render the centered `#CEFF1A` circular Play button (`▶`) with `#3E007A` border & offset shadow and subtle spring hover/tap motion.
- On Play click, animate an `AnimatePresence` in-capsule overlay featuring a sample AWS CloudQuest question (`Which AWS service provides serverless object storage?` / options `A`–`D`), instant feedback badge, `Back to World` button, and `Enter Live Arena` link.

- [ ] **Step 3: Create `frontend/src/components/landing/BauenHero.jsx`**

Implement the full-bleed hero wrapper (`ref={heroRef}`) with:
- `.bg-bauen-sunburst` layer with subtle `useTransform` scale/rotation on scroll.
- `BauenNavbar` anchored cleanly inside the top of the hero.
- Centered oversized `.font-bauen` `.text-shadow-bauen` two-line headline (`BUILD YOUR` / `CLOUD WORLD`) with negative bottom margin overlapping the top edge of `BauenShowcaseCapsule`.
- Positioned micro-doodle SVGs (tilted `#FF5A36` wrench on `B`, `#FFD600` `+` coin above `W`, `#26B4FF` cursor arrow on `D`) with subtle continuous bobbing + scroll-linked parallax drift.

- [ ] **Step 4: Verify components compile with zero lint/type issues**

Run: `cd /home/Argha/Projects/QUIZ-APP/frontend && npm run lint`
Expected: PASS with 0 errors.

- [ ] **Step 5: Commit Task 2**

```bash
git add frontend/src/components/landing/BauenNavbar.jsx frontend/src/components/landing/BauenShowcaseCapsule.jsx frontend/src/components/landing/BauenHero.jsx
git commit -m "feat(landing): build Bauen hero, navbar, and 2.5D parallax showcase capsule"
```

---

### Task 3: Full-Page Artistic Scroll Sections & Landing Page Assembly

**Files:**
- Create: `frontend/src/components/landing/BauenScrollSections.jsx`
- Modify: `frontend/src/app/page.jsx:1-353`

**Interfaces:**
- Consumes: `useAuth` from `../../context/AuthContext`; `BauenHero` from `../components/landing/BauenHero`; `framer-motion` (`MotionConfig`, `motion`, `useScroll`, `useTransform`, `useSpring`).
- Produces:
  - `BauenScrollSections()` — scroll progress bar, kinetic ticker band, `#how-it-works` staggered 3-step cards, `#leaderboard` static tiebreaker podium showcase linking to `/leaderboard`, lime `#CEFF1A` final CTA card, and Bauen purple footer.
  - `HomePage()` in `frontend/src/app/page.jsx` — wraps `<BauenHero />` and `<BauenScrollSections />` inside `<MotionConfig reducedMotion="user">` with `bg-[#7B00E8] text-[#FFFDF5] overflow-x-hidden`.

- [ ] **Step 1: Create `frontend/src/components/landing/BauenScrollSections.jsx`**

Implement the below-the-fold scroll choreography:
1. **Top Scroll Progress Bar**: Fixed `h-1.5` `#CEFF1A` bar at `top-0` driven by global `useScroll` + `useSpring`.
2. **Kinetic Lime Ticker Strip**: Angled or full-bleed `#CEFF1A` band with `#3E007A` bold uppercase text (`TIMED ARENAS ★ MILLISECOND TIEBREAKERS ★ LIVE LEADERBOARDS ★ BUILT FOR AWS`) scrubbing horizontally via `useScroll` + `useTransform`.
3. **How CloudQuest Works (`id="how-it-works"`)**: Deep `#6B00CE` / `#5A00B8` band with `.bg-bauen-sunburst` subtle radial glow and 3 staggered cards (`01 Sign in securely`, `02 Beat the clock`, `03 Claim your rank`) with `#3E007A` hard brutalist shadows, `whileInView` spring stagger, and alternating vertical parallax offsets.
4. **Tiebreaker Podium Preview (`id="leaderboard"`)**: Split artistic section explaining accuracy + millisecond speed tiebreakers alongside a 3-card static illustrative podium (`#1` `#CEFF1A` Champion, `#2` `#FFFDF5` Silver, `#3` `#B678FF` Bronze) animating upward in staggered sequence on scroll, plus a lime pill CTA linking to `/leaderboard`.
5. **Final Lime CTA Card**: Rounded `#CEFF1A` showcase card with `#3E007A` 4px border + `10px_10px_0_#3E007A` shadow, floating animated SVG doodles, `.font-bauen` headline (`THINK YOU KNOW AWS?`), and `#3E007A` pill button (`Enter the quiz arena` → auth-aware destination).
6. **Footer**: `#3E007A` deep purple footer with `CLOUDQUEST` wordmark, links (`/leaderboard`, `/admin/login`, `/login`), and `Made with ♡ by Soumili & Swarnendu`.

- [ ] **Step 2: Replace `frontend/src/app/page.jsx`**

Assemble `HomePage` using `<MotionConfig reducedMotion="user">`, `<BauenHero />`, and `<BauenScrollSections />` inside a root container locked to `#7B00E8` / `#FFFDF5` (`overflow-x-hidden`, zero `dark:` overrides, no `ThemeToggle`).

- [ ] **Step 3: Run lint and production build**

Run: `cd /home/Argha/Projects/QUIZ-APP/frontend && npm run lint && npm run build`
Expected: Both `next lint` and `next build` succeed with exit code 0.

- [ ] **Step 4: Commit Task 3**

```bash
git add frontend/src/components/landing/BauenScrollSections.jsx frontend/src/app/page.jsx
git commit -m "feat(landing): add scroll-choreographed sections and assemble Bauen landing page"
```

---

### Task 4: Runtime Verification (Desktop, Mobile, Scroll & Interactive Checks)

**Files:**
- Verify only (no planned code changes unless fixes are needed)

- [ ] **Step 1: Start the built Next.js server and verify `/` serves HTTP 200 without runtime errors**

Run `npm run start` (port 3000 or 3099) as a background daemon or short-lived verification script, curl `/` and `/login` to confirm 200 OK and check for SSR errors in server logs.

- [ ] **Step 2: Run headless browser verification (if Playwright/Chromium is installed) or inspect rendered DOM & styles**

Check:
- Desktop (`1440x900`) and Mobile (`375x812`) screenshots / bounding boxes: no horizontal overflow (`scrollWidth <= clientWidth`), headline overlaps capsule cleanly, Play button centered and clickable.
- Click Play button inside capsule → interactive AWS question opens → select option `B` → verify instant feedback → click `Back to World` → verify landscape restores.
- Scroll down page → verify scroll-progress bar updates and `#how-it-works` / `#leaderboard` / CTA sections animate to visible (`opacity: 1`).
- Toggle `document.documentElement.classList.add('dark')` → confirm `/` retains `#7B00E8` purple / `#FFFDF5` cream / `#CEFF1A` lime styling without dark-mode regression.

- [ ] **Step 3: Clean up any temporary test artifacts & verify git status**

Ensure `git status` is clean of temp files and all committed work passes `npm run lint` and `npm run build`.
