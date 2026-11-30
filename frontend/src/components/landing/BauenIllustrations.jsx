'use client';

import React from 'react';
import { motion } from 'framer-motion';

/**
 * Floating low-poly cloud island with tiny autumn pine & glowing lime crystal.
 */
export function LowPolyCloudIsland({ className = 'w-28 h-24' }) {
  return (
    <svg viewBox="0 0 140 120" fill="none" className={className} aria-hidden="true">
      {/* Island rock underside */}
      <polygon points="34,74 106,74 88,108 54,112" fill="#5A00B8" stroke="#3E007A" strokeWidth="3" strokeLinejoin="round" />
      <polygon points="70,74 106,74 88,108" fill="#3E007A" />
      {/* Grass / lime top cap */}
      <polygon points="24,74 44,58 96,58 116,74 70,80" fill="#CEFF1A" stroke="#3E007A" strokeWidth="3" strokeLinejoin="round" />
      {/* Tiny faceted cloud puff */}
      <path
        d="M36 58H96C104 58 110 52 110 44C110 37 104 31 97 30C94 20 84 14 73 14C64 14 56 19 52 27C49 26 46 25 43 25C33 25 26 33 26 42C26 51 30 58 36 58Z"
        fill="#FFFDF5"
        stroke="#3E007A"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Cute eyes on cloud */}
      <circle cx="58" cy="41" r="2.6" fill="#3E007A" />
      <circle cx="78" cy="41" r="2.6" fill="#3E007A" />
      <path d="M64 46Q68 50 72 46" stroke="#FF5A36" strokeWidth="2.5" strokeLinecap="round" />
      {/* Tiny floating crystal */}
      <polygon points="108,16 118,26 108,38 98,26" fill="#26B4FF" stroke="#3E007A" strokeWidth="2.5" strokeLinejoin="round" />
      <polygon points="108,16 118,26 108,26" fill="#9EE2FF" />
    </svg>
  );
}

/**
 * Faceted gem / star sparkle accent in Bauen palette.
 */
export function LowPolyGemSpark({ className = 'w-12 h-12', color = '#FFD600' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <polygon
        points="32,4 42,22 60,32 42,42 32,60 22,42 4,32 22,22"
        fill={color}
        stroke="#3E007A"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <polygon points="32,4 42,22 32,32 22,22" fill="#FFFDF5" opacity="0.55" />
    </svg>
  );
}

/**
 * Step 01 illustration: Glowing keycard / portal shield.
 */
export function LowPolyPortalIllustration({ className = 'w-24 h-20' }) {
  return (
    <svg viewBox="0 0 120 96" fill="none" className={className} aria-hidden="true">
      {/* Portal arch */}
      <path
        d="M28 84V44C28 24 42 12 60 12C78 12 92 24 92 44V84H28Z"
        fill="#3E007A"
        stroke="#24004A"
        strokeWidth="3"
      />
      <path
        d="M38 84V46C38 31 48 22 60 22C72 22 82 31 82 46V84H38Z"
        fill="#26B4FF"
      />
      <polygon points="44,84 60,28 76,84" fill="#9AE0FF" opacity="0.45" />
      {/* Floating shield badge */}
      <path
        d="M60 32L78 40V54C78 65 70 74 60 78C50 74 42 65 42 54V40L60 32Z"
        fill="#CEFF1A"
        stroke="#3E007A"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M53 54L58 59L68 48" stroke="#3E007A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* Floating gem */}
      <polygon points="104,22 112,30 104,38 96,30" fill="#FFD600" stroke="#3E007A" strokeWidth="2.2" />
    </svg>
  );
}

/**
 * Step 02 illustration: Faceted rocket + countdown dial.
 */
export function LowPolyClockRocketIllustration({ className = 'w-24 h-20' }) {
  return (
    <svg viewBox="0 0 120 96" fill="none" className={className} aria-hidden="true">
      {/* Exhaust flame */}
      <polygon points="46,72 60,92 74,72" fill="#FF5A36" stroke="#3E007A" strokeWidth="2.5" strokeLinejoin="round" />
      <polygon points="53,72 60,84 67,72" fill="#FFD600" />
      {/* Rocket fins */}
      <polygon points="38,52 24,72 44,68" fill="#FF5A36" stroke="#3E007A" strokeWidth="2.5" strokeLinejoin="round" />
      <polygon points="82,52 96,72 76,68" fill="#FF5A36" stroke="#3E007A" strokeWidth="2.5" strokeLinejoin="round" />
      {/* Rocket body */}
      <path
        d="M60 10C75 24 80 46 76 72H44C40 46 45 24 60 10Z"
        fill="#FFFDF5"
        stroke="#3E007A"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Nose cone */}
      <path d="M60 10C67 17 71 24 73 30H47C49 24 53 17 60 10Z" fill="#FFD600" stroke="#3E007A" strokeWidth="2.5" />
      {/* Clock porthole */}
      <circle cx="60" cy="48" r="11" fill="#CEFF1A" stroke="#3E007A" strokeWidth="2.5" />
      <path d="M60 42V48L65 51" stroke="#3E007A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Step 03 & Podium illustration: Low-poly champion trophy & crown.
 */
export function LowPolyTrophyCrownIllustration({ className = 'w-24 h-20' }) {
  return (
    <svg viewBox="0 0 120 96" fill="none" className={className} aria-hidden="true">
      {/* Handles */}
      <path d="M36 28H24C22 42 29 50 38 50" stroke="#FFD600" strokeWidth="5" strokeLinecap="round" />
      <path d="M84 28H96C98 42 91 50 82 50" stroke="#FFD600" strokeWidth="5" strokeLinecap="round" />
      {/* Cup */}
      <polygon
        points="34,22 86,22 76,58 44,58"
        fill="#FFD600"
        stroke="#3E007A"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <polygon points="60,22 86,22 76,58 60,58" fill="#F2B705" />
      {/* Stem & base */}
      <rect x="54" y="58" width="12" height="14" fill="#FFD600" stroke="#3E007A" strokeWidth="2.5" />
      <polygon points="38,72 82,72 88,84 32,84" fill="#CEFF1A" stroke="#3E007A" strokeWidth="3" strokeLinejoin="round" />
      {/* Crown star */}
      <polygon points="60,30 63,38 71,38 65,43 67,51 60,46 53,51 55,43 49,38 57,38" fill="#FFFDF5" stroke="#3E007A" strokeWidth="1.8" />
      {/* Sparkle */}
      <polygon points="18,16 21,22 27,25 21,28 18,34 15,28 9,25 15,22" fill="#CEFF1A" stroke="#3E007A" strokeWidth="1.5" />
    </svg>
  );
}

/**
 * Low-poly AWS server stack mascot in Bauen colors.
 */
export function LowPolyServerTower({ className = 'w-20 h-24' }) {
  return (
    <svg viewBox="0 0 88 104" fill="none" className={className} aria-hidden="true">
      {/* Top node */}
      <rect x="10" y="10" width="68" height="22" rx="8" fill="#26B4FF" stroke="#3E007A" strokeWidth="3" />
      <line x1="20" y1="21" x2="36" y2="21" stroke="#3E007A" strokeWidth="3" strokeLinecap="round" />
      <circle cx="52" cy="19" r="2.2" fill="#3E007A" />
      <circle cx="62" cy="19" r="2.2" fill="#3E007A" />
      <path d="M55 24Q57 27 59 24" stroke="#3E007A" strokeWidth="2" strokeLinecap="round" />
      {/* Mid node */}
      <rect x="10" y="37" width="68" height="22" rx="8" fill="#FFFDF5" stroke="#3E007A" strokeWidth="3" />
      <line x1="20" y1="48" x2="44" y2="48" stroke="#3E007A" strokeWidth="3" strokeLinecap="round" />
      <circle cx="60" cy="48" r="3" fill="#FF5A36" />
      <circle cx="68" cy="48" r="3" fill="#CEFF1A" stroke="#3E007A" strokeWidth="1.5" />
      {/* Bottom node */}
      <rect x="10" y="64" width="68" height="22" rx="8" fill="#FFD600" stroke="#3E007A" strokeWidth="3" />
      <line x1="20" y1="75" x2="48" y2="75" stroke="#3E007A" strokeWidth="3" strokeLinecap="round" />
      <circle cx="66" cy="75" r="3" fill="#3E007A" />
      {/* Little legs */}
      <line x1="26" y1="86" x2="22" y2="96" stroke="#3E007A" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="62" y1="86" x2="66" y2="96" stroke="#3E007A" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Animated low-poly cloud mascot wrapper for hero/CTA accents.
 */
export function LowPolyCloudCompanion({ className = 'w-24 h-18' }) {
  return (
    <motion.div
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      className={`inline-block ${className}`}
    >
      <svg viewBox="0 0 120 84" fill="none" className="h-full w-full overflow-visible" aria-hidden="true">
        <path
          d="M28 68H92C104 68 113 59 113 47C113 36 105 27 94 26C91 13 79 4 65 4C53 4 43 11 39 21C35 20 32 19 29 19C15 19 5 30 5 44C5 57 15 68 28 68Z"
          fill="#FFFDF5"
          stroke="#3E007A"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        {/* Shadow facet */}
        <path d="M24 66H94C102 66 109 60 111 53C96 58 46 58 14 55C17 62 21 66 24 66Z" fill="#E9DDFF" />
        {/* Happy curved eyes */}
        <path d="M44 40Q48 34 52 40" stroke="#3E007A" strokeWidth="3" strokeLinecap="round" />
        <path d="M68 40Q72 34 76 40" stroke="#3E007A" strokeWidth="3" strokeLinecap="round" />
        <path d="M56 47Q60 52 64 47" stroke="#FF5A36" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="36" cy="46" rx="4.5" ry="2.5" fill="#FF9EB5" />
        <ellipse cx="84" cy="46" rx="4.5" ry="2.5" fill="#FF9EB5" />
        {/* Sparkle */}
        <polygon points="104,10 107,17 114,20 107,23 104,30 101,23 94,20 101,17" fill="#FFD600" stroke="#3E007A" strokeWidth="1.5" />
      </svg>
    </motion.div>
  );
}
