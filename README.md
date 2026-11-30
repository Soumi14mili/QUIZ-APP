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

---

## 🚀 Product Workflows & Features

### 1. Interactive Landing Showcase (`/`)
Clicking the centered electric lime **Play (`▶`)** button inside the stadium-pill showcase smoothly opens an in-capsule interactive AWS sample question with instant correctness feedback and direct entry into the live arena.

<p align="center">
  <img src="./docs/assets/arena-showcase.svg" alt="CloudQuest Low-Poly Stadium Showcase & Interactive Play Demo" width="100%" />
</p>

### 2. Student Quiz Arena & Timer Modes
<p align="center">
  <img src="./docs/assets/student-flow.svg" alt="Student Quiz Flow" width="100%" />
</p>

- **Room Join by Code or Live Card**: Students sign in via Supabase Auth (`/login` or `/register`), enter a 6-character `join_code` on `/dashboard`, or launch any `live` session directly.
- **Two Configurable Timer Modes**:
  - **`quiz` (Whole Quiz Timer)**: Single server-anchored countdown (`attempt.started_at` vs `duration_seconds` / `duration_minutes`); auto-submits when time reaches `00:00`.
  - **`question` (Per-Question Timer)**: Independent countdown per question (`questions.time_limit_seconds`) that auto-advances through the deck and auto-submits after the final question.
- **Distraction-Free Play (`/quiz/[sessionId]`)**: Hides the top navigation bar, persists draft answers in `sessionStorage`, warns before accidental page reload (`beforeunload`), and provides a live **Question Matrix** sidebar.
- **Instant Results & Answer Key (`/results/[attemptId]`)**: Shows total score, accuracy percentage, `MM:SS` elapsed time, performance tier badge, and a per-question `ResultCard` solution breakdown.

### 3. Instructor & Admin Console (`/admin/*`)
<p align="center">
  <img src="./docs/assets/instructor-flow.svg" alt="Instructor Console Workflow" width="100%" />
</p>

- **Session Lifecycle Manager (`/admin/dashboard`)**: Create/edit sessions (`SessionForm`), auto-generate 6-character join codes, switch status (`draft` → `live` → `ended`) inline, filter/search sessions, and monitor participant submission counts.
- **Question Bank Builder (`/admin/sessions/[id]/questions`)**: Add, edit, delete, and reorder (`↑` / `↓` `sort_order`) 4-option (`A`–`D`) MCQs with per-question `time_limit_seconds` and session-level timer mode toggling.
- **One-Click CSV Reporting**: Export ranked student results (`Rank, Student Name, Score, Total Questions, Time Taken (s)`) straight from the console.

---

## 🏗️ System Architecture & Route Map

```mermaid
flowchart LR
    U["Student / Instructor Browser"] -->|"Next.js 14 App Router"| FE["Frontend UI + Framer Motion"]
    FE -->|"GoTrue Auth (JWT)"| AUTH["Supabase Auth"]
    AUTH -->|"Trigger: handle_new_user()"| PROF["public.profiles"]
    FE -->|"RLS Queries"| DB["Supabase PostgreSQL 17"]
    FE -->|"join_quiz_session()"| RPC1["Sanitized Questions (no correct_option)"]
    FE -->|"submit_quiz_attempt()"| RPC2["FOR UPDATE Lock + Atomic CTE Grading"]
    FE -->|"get_session_leaderboard()"| RPC3["Tiebreaker Rank Index"]
    FE -->|"get_attempt_result()"| RPC4["Full Answer Key Breakdown"]
```

### Application Routes

| Route | Role / Access | Purpose |
| :--- | :--- | :--- |
| `/` | Public | Bauen sunburst hero, 2.5D low-poly showcase with Play demo quiz, scroll storytelling |
| `/login` · `/register` | Public | Student authentication & account creation via Supabase Auth |
| `/dashboard` | Student | Join quiz by 6-char code or select live sessions |
| `/quiz/[sessionId]` | Student | Full-screen timed quiz play arena with Question Matrix & auto-submit |
| `/results/[attemptId]` | Student | Score summary, elapsed time, and verified question-by-question answer key |
| `/leaderboard` · `/leaderboard/[sessionId]` | Public / Auth | Live podium (`#1`–`#3`) and tiebreaker rankings table |
| `/admin/login` · `/admin/register` | Instructor | Admin portal login & secret-key gated registration |
| `/admin/dashboard` | Admin | Session CRUD, status toggle (`draft`/`live`/`ended`), live stats & CSV export |
| `/admin/sessions/[id]/questions` | Admin | Question bank CRUD, timer mode toggle, and `sort_order` reordering |

### Project Structure

```text
QUIZ-APP/
├── docs/
│   ├── assets/                                  # Custom SVG illustrations for documentation
│   └── superpowers/                             # Design specs & implementation plans
├── supabase/
│   └── migrations/
│       ├── 20261123211500_cloudquest_init.sql   # Profiles, sessions, questions, attempts, RLS & RPCs
│       └── 20261124150000_add_timer_modes_seconds.sql # Per-question & whole-quiz seconds support
├── frontend/
│   ├── .env.example                             # Template for Supabase environment variables
│   ├── next.config.js
│   ├── tailwind.config.js                       # Bauen color & font tokens
│   └── src/
│       ├── lib/supabase.js                      # Supabase client, auth, student & admin helpers
│       ├── context/AuthContext.jsx              # Supabase Auth state listener
│       ├── components/
│       │   ├── landing/                         # BauenNavbar, BauenHero, BauenShowcaseCapsule, BauenScrollSections, BauenIllustrations
│       │   ├── Navbar.jsx                       # Global Bauen header (hidden on /, /login, /register, /quiz/*)
│       │   ├── ProtectedRoute.jsx               # Client-side role guard (student vs admin)
│       │   ├── QuestionCard.jsx                 # Interactive MCQ card
│       │   ├── ResultCard.jsx                   # Solution breakdown card
│       │   ├── SessionForm.jsx                  # Create/edit session modal
│       │   ├── Timer.jsx                        # Whole-quiz & per-question countdown clock
│       │   ├── Caricatures.jsx                  # Bauen-styled cloud, server & S3 mascots
│       │   └── LoadingSpinner.jsx
│       └── app/                                 # Next.js 14 App Router pages
└── backend/                                     # Legacy Express + pg REST server (fallback/reference)
```

---

## 🛡️ Database Schema, Security & Tiebreakers

<p align="center">
  <img src="./docs/assets/security-rls.svg" alt="Supabase RLS and Atomic Grading Security Boundary" width="100%" />
</p>

All sensitive grading and question retrieval runs inside PostgreSQL `SECURITY DEFINER` stored procedures ([20261123211500_cloudquest_init.sql](supabase/migrations/20261123211500_cloudquest_init.sql) & [20261124150000_add_timer_modes_seconds.sql](supabase/migrations/20261124150000_add_timer_modes_seconds.sql)):

### Relational Schema

```mermaid
erDiagram
    PROFILES ||--o{ QUIZ_SESSIONS : "creates (admin_id)"
    PROFILES ||--o{ QUIZ_ATTEMPTS : "submits (student_id)"
    QUIZ_SESSIONS ||--o{ QUESTIONS : "contains (session_id)"
    QUIZ_SESSIONS ||--o{ QUIZ_ATTEMPTS : "tracks (session_id)"
    QUIZ_ATTEMPTS ||--o{ ANSWERS : "records (attempt_id)"
    QUESTIONS ||--o{ ANSWERS : "references (question_id)"
```

### Quiz Execution & Grading Lifecycle

```mermaid
sequenceDiagram
    participant S as Student Browser
    participant RPC as Supabase Postgres RPC
    participant DB as quiz_attempts & answers

    S->>RPC: join_quiz_session(p_join_code)
    RPC->>DB: Verify status = 'live' & insert/resume attempt (started_at = NOW())
    RPC-->>S: Sanitized questions (correct_option stripped) + timer_mode
    S->>RPC: submit_quiz_attempt(p_attempt_id, p_answers)
    RPC->>DB: SELECT ... FOR UPDATE (prevents double submission)
    RPC->>DB: Compute time_taken_ms from server clock & grade via CTE
    RPC-->>S: score, total_questions, time_taken_ms, full breakdown
```

### Stored Procedures (RPCs)
1. **`join_quiz_session(p_join_code)`**: Verifies `status = 'live'`, creates or resumes the student's `in_progress` attempt (`UNIQUE (session_id, student_id)`), and returns questions with `time_limit_seconds` and **without** `correct_option`.
2. **`submit_quiz_attempt(p_attempt_id, p_answers)`**: Locks the attempt row (`FOR UPDATE`), computes `time_taken_ms` from server `NOW() - started_at` (clamped to session duration), upserts and grades all answers in a single SQL query, and marks status `'submitted'`.
3. **`get_attempt_result(p_attempt_id)`**: Verifies ownership (`student_id = auth.uid()` or `is_admin()`) and returns the full breakdown with verified solutions.
4. **`get_session_leaderboard(p_session_id)`**: Ranks all submitted participants using the covering index `idx_attempts_leaderboard_tiebreaker`:

$$\text{Rank} = \text{ROW\_NUMBER}() \text{ OVER } (\text{ORDER BY } \text{score DESC},\ \text{time\_taken\_ms ASC},\ \text{submitted\_at ASC})$$

<p align="center">
  <img src="./docs/assets/podium-showcase.svg" alt="CloudQuest Tiebreaker Podium Ranking" width="100%" />
</p>

---

## 💻 Getting Started (Local Development)

### 1. Prerequisites
- **Node.js** `>= 18.x`
- **npm** (or `pnpm`)
- A **Supabase** project ([supabase.com](https://supabase.com))

### 2. Apply Supabase Migrations
Run both SQL migration files in order inside your Supabase **SQL Editor** (or via Supabase CLI):
1. `supabase/migrations/20261123211500_cloudquest_init.sql`
2. `supabase/migrations/20261124150000_add_timer_modes_seconds.sql`

### 3. Configure Environment Variables
Inside `frontend/`, copy `.env.example` to `.env.local`:

```bash
cd frontend
cp .env.example .env.local
```

Update `frontend/.env.local` with your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-publishable-key
NEXT_PUBLIC_ADMIN_SECRET_KEY=Admin@CloudQuest2026
```

### 4. Install Dependencies & Run Locally

```bash
cd frontend
npm install
npm run dev
```

Visit **http://localhost:3000** in your browser. To verify a production build locally:

```bash
npm run build
npm run start
```

---

## 🌐 Production Deployment (Vercel)

1. Push your repository to **GitHub**.
2. Import the project into **Vercel**:
   - **Root Directory**: `frontend`
   - **Framework Preset**: `Next.js`
3. Add Environment Variables under **Settings → Environment Variables**:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_ADMIN_SECRET_KEY`
4. Deploy! Vercel builds static and dynamic Next.js App Router pages automatically.

---

## 🛠️ Operational Notes & Credits

### Instructor & Admin Access
- **UI Portal**: Navigate to `/admin/login` or register a new instructor account at `/admin/register` using `NEXT_PUBLIC_ADMIN_SECRET_KEY`.
- **Promote an Existing User via SQL**:
  ```sql
  UPDATE public.profiles SET role = 'admin' WHERE email = 'instructor@example.com';
  ```

### Legacy Express Backend (`backend/`)
The `backend/` directory contains an earlier standalone Express + `pg` + JWT/bcrypt API server (`server.js`, `routes/*`, `db/schema.sql`, `utils/seed.js`) kept for fallback/reference. Active Next.js pages communicate directly with **Supabase** via `frontend/src/lib/supabase.js`.

### Contributing
1. Fork or branch from `main` (`git checkout -b feat/your-feature`).
2. Run `npm --prefix frontend run build` before committing to ensure static & dynamic Next.js routes compile cleanly.
3. Open a Pull Request describing your changes and visual/functional verification.

---

## 💖 Credits

Made with ♡ by **Soumili & Swarnendu**

Licensed under the [MIT License](LICENSE).
