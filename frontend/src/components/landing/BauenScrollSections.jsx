'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { FiArrowRight, FiAward, FiClock, FiShield } from 'react-icons/fi';
import {
  LowPolyPortalIllustration,
  LowPolyClockRocketIllustration,
  LowPolyTrophyCrownIllustration,
  LowPolyCloudCompanion,
  LowPolyServerTower,
  LowPolyGemSpark,
} from './BauenIllustrations';

const STEPS = [
  {
    num: '01',
    title: 'Sign in securely',
    body: 'Enter with your student account or room join code and see every live assessment.',
    badgeBg: 'bg-[#CEFF1A] text-[#3E007A]',
    icon: FiShield,
    Illustration: LowPolyPortalIllustration,
  },
  {
    num: '02',
    title: 'Beat the clock',
    body: 'Race whole-quiz or per-question timers inside a crisp, distraction-free arena.',
    badgeBg: 'bg-[#FFD600] text-[#3E007A]',
    icon: FiClock,
    Illustration: LowPolyClockRocketIllustration,
  },
  {
    num: '03',
    title: 'Claim your rank',
    body: 'Server-verified scores and millisecond completion times lock your spot on the board.',
    badgeBg: 'bg-[#FF5A36] text-[#FFFDF5]',
    icon: FiAward,
    Illustration: LowPolyTrophyCrownIllustration,
  },
];

const PODIUM_SAMPLE = [
  {
    place: '2nd',
    medal: '🥈',
    name: 'J. Lin',
    score: '10/10',
    time: '02:18',
    heightClass: 'sm:h-48',
    orderClass: 'order-2 sm:order-1',
    cardClass: 'bg-[#FFFDF5] text-[#3E007A]',
    delay: 0.12,
  },
  {
    place: '1st',
    medal: '👑',
    name: 'A. Morgan',
    score: '10/10',
    time: '01:44',
    heightClass: 'sm:h-56',
    orderClass: 'order-1 sm:order-2',
    cardClass: 'bg-[#CEFF1A] text-[#3E007A]',
    delay: 0,
  },
  {
    place: '3rd',
    medal: '🥉',
    name: 'S. Kulkarni',
    score: '9/10',
    time: '02:05',
    heightClass: 'sm:h-44',
    orderClass: 'order-3',
    cardClass: 'bg-[#B678FF] text-[#24004A]',
    delay: 0.22,
  },
];

/**
 * Full-page scroll-choreographed sections below the Bauen hero:
 * progress bar, kinetic ticker, illustrated 3-step cards, podium preview, lime CTA, and footer.
 */
export default function BauenScrollSections() {
  const { isAuthenticated, isAdmin } = useAuth();

  const destinationHref = isAuthenticated
    ? isAdmin
      ? '/admin/dashboard'
      : '/dashboard'
    : '/login';

  // Global scroll progress bar
  const { scrollYProgress: pageProgress } = useScroll();
  const smoothProgress = useSpring(pageProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  // Kinetic ticker horizontal scrub
  const tickerRef = useRef(null);
  const { scrollYProgress: tickerProgress } = useScroll({
    target: tickerRef,
    offset: ['start end', 'end start'],
  });
  const tickerX = useTransform(tickerProgress, [0, 1], ['0%', '-28%']);

  // Steps parallax depth offset
  const stepsRef = useRef(null);
  const { scrollYProgress: stepsProgress } = useScroll({
    target: stepsRef,
    offset: ['start end', 'end start'],
  });
  const middleCardY = useTransform(stepsProgress, [0, 1], [12, -10]);
  const rightCardY = useTransform(stepsProgress, [0, 1], [20, -6]);

  // Final CTA card gentle scale & lift (completes at document bottom)
  const ctaRef = useRef(null);
  const { scrollYProgress: ctaProgress } = useScroll({
    target: ctaRef,
    offset: ['start end', 'end end'],
  });
  const ctaScale = useTransform(ctaProgress, [0, 1], [0.95, 1]);
  const ctaY = useTransform(ctaProgress, [0, 1], [28, 0]);

  return (
    <>
      {/* Fixed top scroll-progress bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="fixed top-0 left-0 right-0 z-50 h-1.5 origin-left bg-[#CEFF1A] shadow-[0_0_12px_rgba(206,255,26,0.8)]"
      />

      {/* 1. Kinetic Lime Ticker Strip */}
      <div
        ref={tickerRef}
        className="relative z-20 overflow-hidden border-y-[4px] border-[#3E007A] bg-[#CEFF1A] py-3.5 sm:py-4"
      >
        <motion.div
          style={{ x: tickerX }}
          className="flex whitespace-nowrap font-bauen-logo text-xs sm:text-sm font-black uppercase tracking-[0.2em] text-[#3E007A]"
        >
          {Array.from({ length: 4 }).map((_, idx) => (
            <span key={idx} className="inline-flex items-center gap-6 pr-6">
              <span>TIMED ARENAS</span>
              <span className="text-[#7B00E8]">★</span>
              <span>MILLISECOND TIEBREAKERS</span>
              <span className="text-[#FF5A36]">★</span>
              <span>LIVE LEADERBOARDS</span>
              <span className="text-[#7B00E8]">★</span>
              <span>BUILT FOR AWS LEARNERS</span>
              <span className="text-[#FF5A36]">★</span>
            </span>
          ))}
        </motion.div>
      </div>

      {/* 2. How CloudQuest Works (with bespoke low-poly illustrations per card) */}
      <section
        id="how-it-works"
        ref={stepsRef}
        className="relative overflow-hidden bg-[#6B00CE] py-20 sm:py-28 px-5 sm:px-8"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(206,255,26,0.12)_0%,transparent_45%)]"
        />

        {/* Floating decorative gem */}
        <motion.div
          aria-hidden="true"
          animate={{ y: [0, -10, 0], rotate: [0, 12, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute right-10 top-12 hidden lg:block opacity-85"
        >
          <LowPolyGemSpark className="w-11 h-11" color="#FFD600" />
        </motion.div>

        <div className="relative z-10 mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end"
          >
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#3E007A] bg-[#CEFF1A] px-3.5 py-1 text-[11px] font-black uppercase tracking-[0.16em] text-[#3E007A] shadow-[0_3px_0_#3E007A]">
                ONE SMOOTH SESSION
              </span>
              <h2 className="font-bauen text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-[#FFFDF5] text-shadow-bauen-sm">
                HOW IT WORKS
              </h2>
            </div>

            <p className="max-w-sm text-sm sm:text-base font-semibold leading-relaxed text-[#FFFDF5]/85">
              Zero friction from join code to podium. Your instructor launches the room; you bring your cloud instincts.
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-3">
            {STEPS.map((step, index) => {
              const Icon = step.icon;
              const StepIllustration = step.Illustration;
              const parallaxStyle =
                index === 1
                  ? { y: middleCardY }
                  : index === 2
                  ? { y: rightCardY }
                  : undefined;

              return (
                <motion.div key={step.num} style={parallaxStyle}>
                  <motion.div
                    initial={{ opacity: 0, y: 36 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{ y: -6 }}
                    className="h-full rounded-[2rem] border-[3px] border-[#3E007A] bg-[#5A00B8] p-7 shadow-[0_10px_0_#3E007A] transition-colors hover:bg-[#5200AA] flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span
                          className={`grid h-12 w-12 place-items-center rounded-2xl border-2 border-[#3E007A] shadow-[0_4px_0_#3E007A] ${step.badgeBg}`}
                        >
                          <Icon className="h-6 w-6 stroke-[2.5]" />
                        </span>
                        <span className="font-bauen text-3xl text-[#FFFDF5]/30">
                          {step.num}
                        </span>
                      </div>

                      {/* Illustrated scene inside each card */}
                      <div className="my-5 flex items-center justify-center rounded-2xl border-2 border-[#3E007A]/60 bg-[#4A0096] py-4">
                        <StepIllustration className="w-28 h-22 drop-shadow-[0_6px_0_rgba(36,0,74,0.65)]" />
                      </div>
                    </div>

                    <div>
                      <h3 className="font-bauen-logo text-xl sm:text-2xl font-black text-[#FFFDF5]">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm font-medium leading-relaxed text-[#FFFDF5]/80">
                        {step.body}
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Live Leaderboard & Tiebreaker Preview */}
      <section
        id="leaderboard"
        className="relative overflow-hidden bg-[#7B00E8] py-20 sm:py-28 px-5 sm:px-8 border-t-[4px] border-[#3E007A]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_50%,rgba(206,255,26,0.1)_0%,transparent_52%)]"
        />

        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#3E007A] bg-[#FFD600] px-3.5 py-1 text-[11px] font-black uppercase tracking-[0.16em] text-[#3E007A] shadow-[0_3px_0_#3E007A]">
              ACCURACY + MILLISECONDS
            </span>

            <h2 className="font-bauen text-4xl sm:text-5xl uppercase leading-[0.95] text-[#FFFDF5] text-shadow-bauen-sm">
              CLAIM THE PODIUM
            </h2>

            <p className="text-sm sm:text-base font-medium leading-relaxed text-[#FFFDF5]/85">
              Every attempt is graded atomically inside PostgreSQL using server timestamps. High accuracy leads the board, and faster finish times break every tie.
            </p>

            <div className="pt-1">
              <Link
                href="/leaderboard"
                className="group inline-flex items-center gap-3 rounded-full border-[3px] border-[#3E007A] bg-[#CEFF1A] px-7 py-3.5 text-sm font-black text-[#3E007A] shadow-[0_5px_0_#3E007A] transition-all hover:-translate-y-0.5 hover:bg-[#DCFF54] active:translate-y-0.5 active:shadow-none"
              >
                <span>Open live leaderboard</span>
                <FiArrowRight className="h-4 w-4 stroke-[3] transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>

          {/* Right Podium Showcase */}
          <div className="lg:col-span-7 relative">
            {/* Floating Trophy Illustration perched above podium */}
            <motion.div
              aria-hidden="true"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -top-10 right-6 hidden sm:block z-20"
            >
              <LowPolyTrophyCrownIllustration className="w-24 h-20 drop-shadow-[0_8px_0_#3E007A]" />
            </motion.div>

            <div className="rounded-[2.25rem] border-[4px] border-[#3E007A] bg-[#5A00B8] p-6 sm:p-8 shadow-[0_14px_0_#3E007A]">
              <div className="mb-5 flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-wider text-[#CEFF1A]">
                  SAMPLE CLASS PODIUM
                </span>
                <span className="rounded-full bg-[#3E007A] px-3 py-1 font-mono text-[11px] font-bold text-[#FFFDF5]">
                  Score DESC · Time ASC
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
                {PODIUM_SAMPLE.map((entry) => (
                  <motion.div
                    key={entry.place}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.5,
                      delay: entry.delay,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{ y: -5 }}
                    className={`rounded-[1.75rem] border-[3px] border-[#3E007A] p-5 shadow-[0_6px_0_#3E007A] flex flex-col justify-between ${entry.heightClass} ${entry.orderClass} ${entry.cardClass}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-2xl">{entry.medal}</span>
                      <span className="rounded-full bg-[#3E007A]/15 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider">
                        {entry.place}
                      </span>
                    </div>

                    <div className="mt-4">
                      <p className="font-bauen-logo text-lg font-black truncate">
                        {entry.name}
                      </p>
                      <div className="mt-1.5 flex items-baseline justify-between font-mono text-xs font-bold">
                        <span className="text-base font-black">{entry.score}</span>
                        <span className="opacity-80">⏱ {entry.time}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Final Lime CTA Card with Corner Mascot Illustrations */}
      <section ref={ctaRef} className="bg-[#7B00E8] px-5 sm:px-8 pb-24 pt-10">
        <motion.div
          style={{ scale: ctaScale, y: ctaY }}
          className="relative mx-auto max-w-5xl rounded-[2.5rem] border-[4px] border-[#3E007A] bg-[#CEFF1A] px-6 py-14 sm:py-20 text-center text-[#3E007A] shadow-[0_14px_0_#3E007A]"
        >
          {/* Floating playful micro-accents & Bauen Mascots */}
          <motion.span
            aria-hidden="true"
            animate={{ y: [0, -8, 0], rotate: [-8, 6, -8] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute top-7 left-8 hidden sm:grid h-11 w-11 place-items-center rounded-2xl border-2 border-[#3E007A] bg-[#FFD600] font-bauen text-xl shadow-[0_4px_0_#3E007A]"
          >
            ?
          </motion.span>

          <motion.span
            aria-hidden="true"
            animate={{ y: [0, 8, 0], rotate: [8, -6, 8] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute top-7 right-8 hidden sm:grid h-11 w-11 place-items-center rounded-2xl border-2 border-[#3E007A] bg-[#26B4FF] text-[#FFFDF5] font-bauen text-lg shadow-[0_4px_0_#3E007A]"
          >
            ⚡
          </motion.span>

          <div className="pointer-events-none absolute -bottom-5 left-8 hidden md:block">
            <LowPolyCloudCompanion className="w-24 h-18" />
          </div>

          <motion.div
            aria-hidden="true"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -bottom-5 right-8 hidden md:block"
          >
            <LowPolyServerTower className="w-18 h-22" />
          </motion.div>

          <span className="block text-xs font-black uppercase tracking-[0.18em] text-[#3E007A]/80 mb-3">
            YOUR NEXT RANK IS WAITING
          </span>

          <h2 className="font-bauen text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-[#3E007A]">
            THINK YOU KNOW AWS?
          </h2>

          <p className="mx-auto mt-4 max-w-md text-sm sm:text-base font-bold leading-relaxed text-[#3E007A]/85">
            Sign in, enter your session code, and put your cloud knowledge on the class board.
          </p>

          <div className="mt-8">
            <Link
              href={destinationHref}
              className="inline-flex items-center gap-3 rounded-full border-[3px] border-[#3E007A] bg-[#3E007A] px-8 py-4 text-sm font-black text-[#CEFF1A] shadow-[0_6px_0_#210045] transition-all hover:-translate-y-1 hover:bg-[#4B0094] active:translate-y-0.5 active:shadow-none"
            >
              <span>{isAuthenticated ? 'Enter your dashboard' : 'Enter the quiz arena'}</span>
              <FiArrowRight className="h-4 w-4 stroke-[3]" />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* 5. Footer */}
      <footer className="border-t-[4px] border-[#3E007A] bg-[#4A008F] px-6 py-9 text-[#FFFDF5]">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 text-xs font-bold">
          <div className="flex items-center gap-3">
            <span className="font-bauen-logo text-base font-black tracking-tighter uppercase">
              <span className="text-[#CEFF1A]">CLOUD</span>
              <span className="text-[#FFFDF5]">QUEST</span>
            </span>
            <span className="text-[#FFFDF5]/60">· © 2025 CloudQuest Learning</span>
          </div>

          <div className="flex items-center gap-6 text-[#FFFDF5]/85">
            <Link href="/leaderboard" className="hover:text-[#CEFF1A] transition-colors">
              Leaderboard
            </Link>
            <Link href="/login" className="hover:text-[#CEFF1A] transition-colors">
              Student login
            </Link>
            <Link href="/admin/login" className="hover:text-[#CEFF1A] transition-colors">
              Admin portal
            </Link>
          </div>
        </div>

        <div className="mx-auto max-w-6xl text-center pt-5 mt-5 border-t border-white/15">
          <p className="text-[11px] font-semibold tracking-wide text-[#FFFDF5]/70">
            Made with <span className="text-[#CEFF1A]">♡</span> by Soumili &amp; Swarnendu
          </p>
        </div>
      </footer>
    </>
  );
}
