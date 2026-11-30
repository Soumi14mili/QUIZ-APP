'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, useTransform, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { FiArrowRight, FiCheck, FiRotateCcw, FiX } from 'react-icons/fi';

const DEMO_QUESTION = {
  category: 'AWS CLOUD CONCEPTS · SAMPLE',
  prompt: 'Which AWS service provides serverless object storage with 11 nines of durability?',
  correct: 'B',
  options: [
    { key: 'A', label: 'Amazon EC2' },
    { key: 'B', label: 'Amazon S3' },
    { key: 'C', label: 'AWS Lambda' },
    { key: 'D', label: 'Amazon RDS' },
  ],
};

/**
 * Stadium-shaped low-poly world showcase capsule with 5 scroll-parallax depth layers
 * and an interactive lime Play button that reveals a live CloudQuest demo question.
 */
export default function BauenShowcaseCapsule({ scrollYProgress }) {
  const { isAuthenticated, isAdmin } = useAuth();
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);

  // Depth parallax offsets bound to hero scroll progress
  const skyY = useTransform(scrollYProgress, [0, 1], [0, 26]);
  const mountainsY = useTransform(scrollYProgress, [0, 1], [0, 18]);
  const midWorldY = useTransform(scrollYProgress, [0, 1], [0, -14]);
  const waterY = useTransform(scrollYProgress, [0, 1], [0, -6]);
  const foregroundY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const capsuleScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);

  const arenaHref = isAuthenticated
    ? isAdmin
      ? '/admin/dashboard'
      : '/dashboard'
    : '/login';

  const isCorrect = selectedOption === DEMO_QUESTION.correct;

  const handleCloseDemo = () => {
    setIsPlaying(false);
    setSelectedOption(null);
  };

  return (
    <motion.div
      id="arena"
      style={{ scale: capsuleScale }}
      initial={{ y: 18, scale: 0.985 }}
      animate={{ y: 0, scale: 1 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`relative mx-auto w-full max-w-[980px] ${
        isPlaying ? 'z-30' : 'z-10'
      }`}
    >
      <div
        className={`relative flex flex-col overflow-hidden border-[4px] border-[#3E007A] bg-[#2D0E3D] shadow-[0_14px_0_#3E007A,0_28px_60px_rgba(24,0,58,0.45)] transition-all duration-500 ${
          isPlaying
            ? 'rounded-[2.25rem] sm:rounded-[3.5rem] min-h-[390px] sm:min-h-[430px]'
            : 'rounded-[3.5rem] sm:rounded-[9999px] h-[270px] sm:h-[380px] md:h-[430px] lg:h-[460px]'
        }`}
      >
        {/* 5-Layer 2.5D Low-Poly Illustrated World */}
        <div
          aria-hidden={isPlaying}
          className={`absolute inset-0 transition-opacity duration-300 ${
            isPlaying ? 'opacity-20 pointer-events-none' : 'opacity-100'
          }`}
        >
          {/* Layer 1: Warm Amber Sky & Sun Halo */}
          <motion.svg
            style={{ y: skyY }}
            viewBox="0 0 1200 560"
            preserveAspectRatio="xMidYMid slice"
            className="absolute -inset-4 h-[108%] w-[108%]"
          >
            <defs>
              <linearGradient id="bauenSkyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FCE7B2" />
                <stop offset="45%" stopColor="#F8BC7C" />
                <stop offset="100%" stopColor="#E67A5B" />
              </linearGradient>
              <radialGradient id="bauenSunGlow" cx="35%" cy="35%" r="55%">
                <stop offset="0%" stopColor="#FFFDF5" stopOpacity="0.95" />
                <stop offset="45%" stopColor="#FFE19C" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#F8BC7C" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="1200" height="560" fill="url(#bauenSkyGrad)" />
            <circle cx="380" cy="190" r="240" fill="url(#bauenSunGlow)" />
            {/* Faceted clouds & distant floating sky island */}
            <polygon points="150,120 220,90 290,115 245,140 165,138" fill="#FFF7E2" opacity="0.72" />
            <polygon points="780,95 860,72 930,102 880,124 805,118" fill="#FFF7E2" opacity="0.6" />
            <g opacity="0.88">
              <polygon points="610,128 656,128 642,150 624,152" fill="#7D4A6D" />
              <polygon points="602,128 633,115 664,128" fill="#E39D69" />
              <polygon points="618,118 633,86 648,118" fill="#D95333" />
            </g>
          </motion.svg>

          {/* Layer 2: Distant Faceted Mountains */}
          <motion.svg
            style={{ y: mountainsY }}
            viewBox="0 0 1200 560"
            preserveAspectRatio="xMidYMid slice"
            className="absolute -inset-3 h-[106%] w-[106%]"
          >
            <polygon points="0,330 160,180 310,330" fill="#B699B0" />
            <polygon points="160,180 310,330 220,330" fill="#9A7D9B" />
            <polygon points="240,330 470,130 690,330" fill="#C9A8AE" />
            <polygon points="470,130 690,330 560,330" fill="#9F7E91" />
            <polygon points="560,330 780,165 980,330" fill="#D4AA95" />
            <polygon points="780,165 980,330 855,330" fill="#AB7F79" />
            <polygon points="880,330 1070,150 1200,290 1200,330" fill="#B68B82" />
          </motion.svg>

          {/* Layer 3: Lake Water & Reflections */}
          <motion.svg
            style={{ y: waterY }}
            viewBox="0 0 1200 560"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 h-full w-full"
          >
            <defs>
              <linearGradient id="bauenLakeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#9EC2BC" />
                <stop offset="55%" stopColor="#7DA7A1" />
                <stop offset="100%" stopColor="#5D8480" />
              </linearGradient>
            </defs>
            <rect x="0" y="340" width="1200" height="220" fill="url(#bauenLakeGrad)" />
            {/* Warm water sun shimmer */}
            <polygon points="260,340 530,340 470,560 190,560" fill="#F4CBA4" opacity="0.32" />
            <polygon points="340,390 460,390 445,412 325,412" fill="#FFF4D8" opacity="0.45" />
            <polygon points="370,445 495,445 480,462 355,462" fill="#FFF4D8" opacity="0.35" />
          </motion.svg>

          {/* Layer 4: Midground Autumn Pine Forest, Cliff Pier & Tiny Explorer */}
          <motion.svg
            style={{ y: midWorldY }}
            viewBox="0 0 1200 560"
            preserveAspectRatio="xMidYMid slice"
            className="absolute -inset-2 h-[104%] w-[104%]"
          >
            {/* Left shore low-poly autumn pines */}
            <g>
              <polygon points="90,365 145,175 200,365" fill="#C9452C" />
              <polygon points="145,175 200,365 145,365" fill="#9E2F1E" />
              <polygon points="175,365 245,120 315,365" fill="#E45F38" />
              <polygon points="245,120 315,365 245,365" fill="#BD4325" />
              <polygon points="295,365 345,195 395,365" fill="#F08344" />
              <polygon points="345,195 395,365 345,365" fill="#C65A2B" />
            </g>

            {/* Right shore low-poly autumn pines */}
            <g>
              <polygon points="735,355 785,205 835,355" fill="#D95333" />
              <polygon points="785,205 835,355 785,355" fill="#AA3522" />
              <polygon points="820,355 895,125 970,355" fill="#F0733E" />
              <polygon points="895,125 970,355 895,355" fill="#C44827" />
              <polygon points="950,355 1030,105 1110,355" fill="#E95232" />
              <polygon points="1030,105 1110,355 1030,355" fill="#B53320" />
            </g>

            {/* Shore ground planes */}
            <polygon points="0,340 430,340 365,410 0,410" fill="#D98B57" />
            <polygon points="720,340 1200,340 1200,415 765,415" fill="#CE7648" />

            {/* Wooden Pier / Bridge */}
            <g>
              <rect x="200" y="388" width="235" height="14" rx="2" fill="#4A211F" />
              <rect x="200" y="370" width="225" height="7" rx="2" fill="#632E28" />
              {/* Pier posts */}
              <rect x="235" y="368" width="8" height="70" fill="#3B1817" />
              <rect x="295" y="368" width="8" height="78" fill="#3B1817" />
              <rect x="355" y="368" width="8" height="82" fill="#3B1817" />
              <rect x="412" y="368" width="8" height="85" fill="#3B1817" />
            </g>

            {/* Stylized Explorer Character + Tiny Cloud Mascot on Pier */}
            <g transform="translate(362, 314)">
              {/* Body */}
              <polygon points="12,32 32,32 36,62 8,62" fill="#E33935" />
              <polygon points="22,32 32,32 36,62 22,62" fill="#B72320" />
              {/* Head */}
              <circle cx="22" cy="20" r="13" fill="#FFFDF5" />
              {/* Red explorer cap */}
              <path d="M9,18 C9,8 35,8 35,18 Z" fill="#D92D2A" />
              <circle cx="26" cy="21" r="2.2" fill="#2A1221" />
              {/* Legs */}
              <rect x="14" y="62" width="5" height="14" fill="#2B1418" />
              <rect x="25" y="62" width="5" height="14" fill="#2B1418" />
              {/* Tiny floating CloudQuest buddy */}
              <g transform="translate(-44, 6)">
                <path d="M8 26H32C37 26 40 23 40 18C40 14 37 11 33 10C31 5 26 2 21 2C16 2 12 5 10 9C6 9 3 13 3 18C3 23 5 26 8 26Z" fill="#FFFDF5" stroke="#3E007A" strokeWidth="2" />
                <circle cx="17" cy="15" r="1.4" fill="#3E007A" />
                <circle cx="25" cy="15" r="1.4" fill="#3E007A" />
              </g>
            </g>
          </motion.svg>

          {/* Layer 5: Foreground Framing Tree Trunk & Faceted Sandstone Rocks */}
          <motion.svg
            style={{ y: foregroundY }}
            viewBox="0 0 1200 560"
            preserveAspectRatio="xMidYMid slice"
            className="absolute -inset-4 h-[108%] w-[108%]"
          >
            {/* Left foreground tree trunk & rock outcrop */}
            <polygon points="0,560 0,340 165,375 235,560" fill="#522625" />
            <polygon points="165,375 235,560 125,560 85,430" fill="#3D1919" />
            <rect x="92" y="0" width="64" height="440" fill="#461D1C" />
            <polygon points="156,110 275,28 295,48 156,150" fill="#461D1C" />
            <polygon points="92,155 0,95 0,130 92,188" fill="#391616" />
            {/* Foreground canopy leaves */}
            <polygon points="0,0 320,0 245,95 95,68 0,110" fill="#BA3B24" />
            <polygon points="180,0 390,0 305,72 205,48" fill="#DE5632" />

            {/* Right foreground faceted low-poly boulders */}
            <g>
              <polygon points="695,560 765,375 910,335 975,455 940,560" fill="#F2DEC8" />
              <polygon points="765,375 910,335 865,455 745,455" fill="#FFF7EB" />
              <polygon points="865,455 975,455 940,560 810,560" fill="#C79F8E" />
              <polygon points="910,335 1075,295 1200,365 1200,560 940,560" fill="#E3C3AE" />
              <polygon points="910,335 1075,295 1030,435 940,445" fill="#FFF3E4" />
              <polygon points="1030,435 1200,365 1200,560 940,560" fill="#A67E71" />
              {/* Faceted wire-edge highlights */}
              <polyline
                points="765,375 865,455 910,335 1030,435 1075,295"
                fill="none"
                stroke="#6E453B"
                strokeWidth="2"
                opacity="0.45"
              />
            </g>
          </motion.svg>
        </div>

        {/* Interactive Overlay / Centered Play Button */}
        <AnimatePresence mode="wait">
          {!isPlaying ? (
            <motion.div
              key="play-trigger"
              initial={false}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.25 }}
              className="relative z-20 flex flex-1 w-full items-center justify-center"
            >
              <motion.button
                type="button"
                onClick={() => setIsPlaying(true)}
                aria-label="Play interactive CloudQuest quiz preview"
                whileHover={{ scale: 1.08, y: -3 }}
                whileTap={{ scale: 0.94, y: 2 }}
                className="group relative grid h-20 w-20 sm:h-24 sm:w-24 place-items-center rounded-full border-[3.5px] border-[#3E007A] bg-[#CEFF1A] text-[#7B00E8] shadow-[0_7px_0_#3E007A,0_18px_36px_rgba(30,0,70,0.45)] transition-colors hover:bg-[#DCFF54] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FFFDF5]"
              >
                {/* Soft pulsing lime halo */}
                <span className="pointer-events-none absolute -inset-3 rounded-full border-2 border-[#CEFF1A]/55 motion-safe:animate-ping" />
                <svg
                  viewBox="0 0 24 24"
                  className="ml-1 h-8 w-8 sm:h-10 sm:w-10 fill-current transition-transform group-hover:scale-110"
                  aria-hidden="true"
                >
                  <path d="M7.5 5.25C7.5 4.38 8.46 3.85 9.2 4.31L19.7 10.81C20.4 11.24 20.4 12.26 19.7 12.69L9.2 19.19C8.46 19.65 7.5 19.12 7.5 18.25V5.25Z" />
                </svg>
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="interactive-demo"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-20 flex flex-1 w-full flex-col justify-between bg-[#3E007A]/[0.92] backdrop-blur-md p-5 sm:p-8 lg:px-14 pt-8 sm:pt-11 text-[#FFFDF5]"
            >
              {/* Demo Top Bar */}
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#3E007A] bg-[#CEFF1A] px-3.5 py-1 text-[10px] sm:text-xs font-black uppercase tracking-wider text-[#3E007A]">
                  <span className="h-2 w-2 rounded-full bg-[#7B00E8] motion-safe:animate-pulse" />
                  {DEMO_QUESTION.category}
                </span>

                <button
                  type="button"
                  onClick={handleCloseDemo}
                  aria-label="Close quiz preview"
                  className="grid h-9 w-9 place-items-center rounded-full border-2 border-[#CEFF1A]/40 bg-[#5A00B8] text-[#FFFDF5] hover:border-[#CEFF1A] hover:text-[#CEFF1A] transition-colors"
                >
                  <FiX className="h-4 w-4" />
                </button>
              </div>

              {/* Demo Prompt & 2x2 Options */}
              <div className="my-auto py-4 space-y-4">
                <h2 className="font-bauen-logo text-lg sm:text-2xl lg:text-3xl font-black leading-snug text-[#FFFDF5]">
                  {DEMO_QUESTION.prompt}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3.5">
                  {DEMO_QUESTION.options.map((opt) => {
                    const chosen = selectedOption === opt.key;
                    const isRightOpt = opt.key === DEMO_QUESTION.correct;

                    let cardClasses =
                      'border-white/20 bg-[#5A00B8]/80 text-[#FFFDF5] hover:border-[#CEFF1A] hover:bg-[#6B00CE]';
                    if (selectedOption) {
                      if (isRightOpt) {
                        cardClasses =
                          'border-[#CEFF1A] bg-[#CEFF1A] text-[#3E007A] shadow-[0_4px_0_#24004A]';
                      } else if (chosen) {
                        cardClasses =
                          'border-[#FF5A36] bg-[#FF5A36]/25 text-[#FFFDF5]';
                      }
                    }

                    return (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => setSelectedOption(opt.key)}
                        className={`flex items-center justify-between rounded-2xl border-2 px-4 py-3 text-left transition-all ${cardClasses}`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`grid h-7 w-7 place-items-center rounded-lg text-xs font-black ${
                              selectedOption && isRightOpt
                                ? 'bg-[#3E007A] text-[#CEFF1A]'
                                : 'bg-[#3E007A] text-[#FFFDF5]'
                            }`}
                          >
                            {opt.key}
                          </span>
                          <span className="text-sm sm:text-base font-bold">
                            {opt.label}
                          </span>
                        </div>
                        {selectedOption && isRightOpt && (
                          <FiCheck className="h-5 w-5 flex-shrink-0 stroke-[3]" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Demo Footer Feedback & Arena CTA */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/15">
                <div className="text-xs sm:text-sm font-bold">
                  {!selectedOption ? (
                    <span className="text-[#FFFDF5]/80">
                      Pick an option to test your AWS instincts.
                    </span>
                  ) : isCorrect ? (
                    <span className="text-[#CEFF1A]">
                      Spot on! Amazon S3 delivers 99.999999999% object durability.
                    </span>
                  ) : (
                    <span className="text-[#FFD600]">
                      Close! Amazon S3 (B) is AWS&apos;s durable object storage service.
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2.5">
                  {selectedOption && (
                    <button
                      type="button"
                      onClick={() => setSelectedOption(null)}
                      className="inline-flex items-center gap-1.5 rounded-full border-2 border-white/25 bg-[#5A00B8] px-4 py-2 text-xs font-bold text-[#FFFDF5] hover:border-[#CEFF1A]"
                    >
                      <FiRotateCcw className="h-3.5 w-3.5" />
                      <span>Try again</span>
                    </button>
                  )}
                  <Link
                    href={arenaHref}
                    className="inline-flex items-center gap-2 rounded-full border-2 border-[#3E007A] bg-[#CEFF1A] px-5 py-2 text-xs font-black text-[#3E007A] shadow-[0_3px_0_#24004A] hover:-translate-y-0.5 transition-all"
                  >
                    <span>{isAuthenticated ? 'Enter Dashboard' : 'Enter Live Arena'}</span>
                    <FiArrowRight className="h-3.5 w-3.5 stroke-[3]" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
