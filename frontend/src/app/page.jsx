'use client';

import React from 'react';
import { MotionConfig } from 'framer-motion';
import BauenHero from '../components/landing/BauenHero';
import BauenScrollSections from '../components/landing/BauenScrollSections';

/**
 * CloudQuest landing page styled after the Bauen visual design with
 * scroll-choreographed Framer Motion animations and isolated purple/lime palette.
 */
export default function HomePage() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full overflow-x-hidden bg-[#7B00E8] text-[#FFFDF5]">
        <BauenHero />
        <BauenScrollSections />
      </div>
    </MotionConfig>
  );
}
