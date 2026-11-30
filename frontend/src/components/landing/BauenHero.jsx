'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import BauenNavbar from './BauenNavbar';
import BauenShowcaseCapsule from './BauenShowcaseCapsule';
import { LowPolyCloudIsland, LowPolyGemSpark } from './BauenIllustrations';

/**
 * Full-bleed Bauen purple sunburst hero featuring the integrated navbar,
 * oversized 3D cream headline with micro-doodles, and overlapping pill showcase.
 */
export default function BauenHero() {
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Scroll-linked transforms for sunburst, headline, and floating doodles
  const sunburstScale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
  const sunburstRotate = useTransform(scrollYProgress, [0, 1], [0, 14]);
  const headlineY = useTransform(scrollYProgress, [0, 1], [0, -32]);
  const wrenchY = useTransform(scrollYProgress, [0, 1], [0, -56]);
  const coinY = useTransform(scrollYProgress, [0, 1], [0, -44]);
  const cursorY = useTransform(scrollYProgress, [0, 1], [0, -64]);

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-[#7B00E8] pb-16 sm:pb-24"
    >
      {/* Scroll-choreographed radial sunburst background */}
      <motion.div
        aria-hidden="true"
        style={{ scale: sunburstScale, rotate: sunburstRotate }}
        className="pointer-events-none absolute -inset-[25%] bg-bauen-sunburst opacity-95"
      />

      {/* Soft radial glow behind the headline & capsule */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(206,255,26,0.12)_0%,transparent_58%)]"
      />

      {/* Integrated single-row Bauen Header */}
      <BauenNavbar />

      {/* Flanking floating low-poly illustrations framing the sunburst hero */}
      <motion.div
        aria-hidden="true"
        style={{ y: wrenchY }}
        className="pointer-events-none absolute left-4 xl:left-12 top-[34%] hidden lg:block z-10"
      >
        <motion.div
          animate={{ y: [0, -10, 0], rotate: [-3, 2, -3] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <LowPolyCloudIsland className="w-28 h-24 drop-shadow-[0_10px_18px_rgba(24,0,58,0.35)]" />
        </motion.div>
      </motion.div>

      <motion.div
        aria-hidden="true"
        style={{ y: cursorY }}
        className="pointer-events-none absolute right-6 xl:right-14 top-[42%] hidden lg:block z-10"
      >
        <motion.div
          animate={{ y: [0, 9, 0], rotate: [6, -6, 6] }}
          transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-3"
        >
          <LowPolyGemSpark className="w-14 h-14 drop-shadow-[0_8px_0_#3E007A]" color="#CEFF1A" />
          <LowPolyGemSpark className="w-8 h-8 ml-10 drop-shadow-[0_5px_0_#3E007A]" color="#FFD600" />
        </motion.div>
      </motion.div>

      {/* Main Hero Stage */}
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 pt-6 sm:pt-10">
        {/* Oversized 3D Chunky Headline overlapping top rim of capsule */}
        <motion.div
          style={{ y: headlineY }}
          initial={{ y: 16 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none relative z-20 mx-auto max-w-4xl text-center -mb-5 sm:-mb-8 md:-mb-11 select-none"
        >
          <div className="relative inline-block">
            {/* Left Micro-Doodle: Tilted Coral Wrench */}
            <motion.div
              aria-hidden="true"
              style={{ y: wrenchY }}
              className="pointer-events-none absolute -left-4 sm:-left-9 top-2 sm:top-4 z-30"
            >
              <motion.svg
                viewBox="0 0 48 48"
                animate={{ rotate: [-14, -6, -14] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="h-9 w-9 sm:h-12 sm:w-12 drop-shadow-[0_4px_0_#3E007A]"
              >
                <path
                  d="M32.4 7.6a9.5 9.5 0 0 0-11.2 12.2L9.5 31.5a4.2 4.2 0 1 0 6 6l11.7-11.7A9.5 9.5 0 0 0 39.4 14.6l-5.2 5.2-4.6-1.2-1.2-4.6 4-6.4Z"
                  fill="#FF5A36"
                  stroke="#3E007A"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
              </motion.svg>
            </motion.div>

            {/* Center Micro-Doodle: Golden Coin Badge (negative margins preserve centering under Framer Motion transforms) */}
            <motion.div
              aria-hidden="true"
              style={{ y: coinY }}
              className="pointer-events-none absolute left-[52%] top-[44%] -ml-4 -mt-4 sm:-ml-[22px] sm:-mt-[22px] z-30"
            >
              <motion.svg
                viewBox="0 0 44 44"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                className="h-8 w-8 sm:h-11 sm:w-11 drop-shadow-[0_4px_0_#3E007A]"
              >
                <circle
                  cx="22"
                  cy="22"
                  r="17"
                  fill="#FFD600"
                  stroke="#3E007A"
                  strokeWidth="2.5"
                />
                <circle
                  cx="22"
                  cy="22"
                  r="11.5"
                  fill="none"
                  stroke="#E59800"
                  strokeWidth="2"
                />
                <path
                  d="M22 15v14M15 22h14"
                  stroke="#FFF7C2"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </motion.svg>
            </motion.div>

            {/* Right Micro-Doodle: Cyan Mouse Cursor Arrow */}
            <motion.div
              aria-hidden="true"
              style={{ y: cursorY }}
              className="pointer-events-none absolute -right-3 sm:-right-6 bottom-1 sm:bottom-2 z-30"
            >
              <motion.svg
                viewBox="0 0 40 44"
                animate={{ x: [0, 3, 0], y: [0, -4, 0] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
                className="h-8 w-8 sm:h-11 sm:w-11 drop-shadow-[0_4px_0_#3E007A]"
              >
                <path
                  d="M7 5L33 20.5L20.5 23.5L15 36.5L7 5Z"
                  fill="#26B4FF"
                  stroke="#3E007A"
                  strokeWidth="2.8"
                  strokeLinejoin="round"
                />
              </motion.svg>
            </motion.div>

            <h1 className="font-bauen text-[clamp(2.25rem,9.2vw,6.85rem)] uppercase leading-[0.88] tracking-[0.01em] text-[#FFFDF5] text-shadow-bauen">
              <span className="block">BUILD YOUR</span>
              <span className="block">CLOUD WORLD</span>
            </h1>
          </div>
        </motion.div>

        {/* Stadium Pill Showcase overlapping beneath headline */}
        <BauenShowcaseCapsule scrollYProgress={scrollYProgress} />
      </div>
    </section>
  );
}
