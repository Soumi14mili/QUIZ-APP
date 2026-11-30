'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { FiLogOut, FiMenu, FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';

/**
 * Single-row transparent header matching the Bauen landing page layout:
 * blocky two-tone logo left, centered links, lime pill CTA right.
 */
export default function BauenNavbar() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const router = useRouter();

  const ctaHref = isAuthenticated
    ? isAdmin
      ? '/admin/dashboard'
      : '/dashboard'
    : '/login';

  const ctaLabel = isAuthenticated
    ? isAdmin
      ? 'Console'
      : 'Dashboard'
    : 'Start Quiz';

  const handleLogout = async () => {
    try {
      await logout();
      toast.success('Successfully logged out');
      router.push(isAdmin ? '/admin/login' : '/login');
    } catch {
      toast.error('Failed to log out');
    }
  };

  const navLinks = [
    { label: 'Arena', href: '#arena', active: true },
    { label: 'How it works', href: '#how-it-works', active: false },
    { label: 'Leaderboard', href: '/leaderboard', active: false },
    {
      label: isAdmin ? 'Console' : 'Admin',
      href: isAdmin ? '/admin/dashboard' : '/admin/login',
      active: false,
    },
  ];

  return (
    <header className="relative z-40 mx-auto flex w-full max-w-7xl items-center justify-between px-5 sm:px-8 pt-6 pb-2">
      {/* Left: Two-tone blocky CLOUDQUEST mark */}
      <Link
        href="/"
        className="font-bauen-logo inline-flex items-center text-xl sm:text-2xl font-black tracking-tighter uppercase select-none text-shadow-bauen-sm transition-transform hover:scale-105"
      >
        <span className="text-[#CEFF1A]">CLOUD</span>
        <span className="text-[#FFFDF5]">QUEST</span>
      </Link>

      {/* Center: Clean horizontal navigation */}
      <nav className="hidden md:flex items-center gap-8 lg:gap-10 text-sm font-bold tracking-wide">
        {navLinks.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className={`transition-colors ${
              item.active
                ? 'text-[#CEFF1A]'
                : 'text-[#FFFDF5]/90 hover:text-[#CEFF1A]'
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      {/* Right: Electric lime pill CTA + compact sign-out when authenticated */}
      <div className="hidden md:flex items-center gap-2.5">
        {isAuthenticated && (
          <button
            type="button"
            onClick={handleLogout}
            title={`Sign out (${user?.full_name || 'User'})`}
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#3E007A] bg-[#5A00B8] px-3.5 py-2 text-xs font-extrabold text-[#FFFDF5] shadow-[0_3px_0_#3E007A] transition-all hover:bg-[#4A0096] active:translate-y-0.5 active:shadow-none"
          >
            <FiLogOut className="h-3.5 w-3.5" />
            <span>Sign out</span>
          </button>
        )}
        <Link
          href={ctaHref}
          className="inline-flex items-center justify-center rounded-full border-2 border-[#3E007A] bg-[#CEFF1A] px-6 py-2 text-xs sm:text-sm font-black tracking-wide text-[#3E007A] shadow-[0_4px_0_#3E007A] transition-all hover:-translate-y-0.5 hover:bg-[#DCFF54] active:translate-y-0.5 active:shadow-none"
        >
          {ctaLabel}
        </Link>
      </div>

      {/* Mobile Menu Toggle */}
      <div className="flex md:hidden items-center gap-2">
        <Link
          href={ctaHref}
          className="inline-flex items-center justify-center rounded-full border-2 border-[#3E007A] bg-[#CEFF1A] px-4 py-1.5 text-xs font-black text-[#3E007A] shadow-[0_3px_0_#3E007A]"
        >
          {ctaLabel}
        </Link>
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="grid h-9 w-9 place-items-center rounded-full border-2 border-[#3E007A] bg-[#5A00B8] text-[#FFFDF5] shadow-[0_3px_0_#3E007A]"
        >
          {mobileMenuOpen ? <FiX className="h-4 w-4" /> : <FiMenu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className="absolute top-full left-5 right-5 mt-2 z-50 rounded-3xl border-[3px] border-[#3E007A] bg-[#5A00B8] p-5 shadow-[0_10px_0_#3E007A] md:hidden"
          >
            <div className="flex flex-col gap-3 text-sm font-bold">
              {navLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-1.5 ${
                    item.active ? 'text-[#CEFF1A]' : 'text-[#FFFDF5]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}

              {isAuthenticated && (
                <div className="pt-3 mt-1 border-t border-white/15 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#FFFDF5]/80 truncate pr-2">
                    {user?.full_name} ({user?.role})
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleLogout();
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#3E007A] px-3 py-1.5 text-xs font-bold text-[#CEFF1A]"
                  >
                    <FiLogOut className="h-3.5 w-3.5" />
                    <span>Sign out</span>
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
