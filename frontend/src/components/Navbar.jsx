'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '../context/AuthContext';
import { FiLogOut, FiMenu, FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Navbar = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  // Hide global Navbar on the landing page (uses integrated Bauen header), auth split pages, and full-screen quiz play page
  if (
    pathname === '/' ||
    pathname === '/login' ||
    pathname === '/register' ||
    pathname?.startsWith('/quiz/')
  ) {
    return null;
  }

  const handleLogout = async () => {
    await logout();
    toast.success('Successfully logged out');
    if (isAdmin) {
      router.push('/admin/login');
    } else {
      router.push('/login');
    }
  };

  const isActive = (path) => pathname === path;

  return (
    <header className="relative z-40 w-full border-b-[3px] border-[#3E007A] bg-[#7B00E8]">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 sm:px-8 py-4">
        {/* Brand Logo */}
        <Link
          href="/"
          className="font-bauen-logo inline-flex items-center text-xl sm:text-2xl font-black tracking-tighter uppercase text-shadow-bauen-sm transition-transform hover:scale-105"
        >
          <span className="text-[#CEFF1A]">CLOUD</span>
          <span className="text-[#FFFDF5]">QUEST</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 text-sm font-bold md:flex text-[#FFFDF5]/90">
          <Link className="transition hover:text-[#CEFF1A]" href="/#how-it-works">
            How it works
          </Link>
          <Link
            className={`transition hover:text-[#CEFF1A] ${
              pathname?.startsWith('/leaderboard') ? 'text-[#CEFF1A]' : ''
            }`}
            href="/leaderboard"
          >
            Leaderboard
          </Link>
          {isAuthenticated && !isAdmin && (
            <Link
              className={`transition hover:text-[#CEFF1A] ${
                isActive('/dashboard') ? 'text-[#CEFF1A]' : ''
              }`}
              href="/dashboard"
            >
              Dashboard
            </Link>
          )}
          {isAuthenticated && isAdmin && (
            <Link
              className={`transition hover:text-[#CEFF1A] ${
                isActive('/admin/dashboard') ? 'text-[#CEFF1A]' : ''
              }`}
              href="/admin/dashboard"
            >
              Instructor Portal
            </Link>
          )}
          {!isAdmin && (
            <Link
              className={`transition hover:text-[#CEFF1A] ${
                pathname?.startsWith('/admin') ? 'text-[#CEFF1A]' : ''
              }`}
              href="/admin/login"
            >
              Admin
            </Link>
          )}
        </nav>

        {/* Action / Auth Buttons */}
        <div className="hidden md:flex items-center gap-3">
          {isAuthenticated ? (
            <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-2 rounded-full border-2 border-[#3E007A] bg-[#5A00B8] px-3.5 py-1.5 shadow-[0_3px_0_#3E007A]">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-[#CEFF1A] text-xs font-black text-[#3E007A]">
                  {user?.full_name ? user.full_name.charAt(0).toUpperCase() : 'U'}
                </span>
                <span className="text-xs font-bold text-[#FFFDF5]">
                  {user?.full_name}
                </span>
                <span className="rounded-full bg-[#3E007A] px-2 py-0.5 text-[10px] font-black uppercase text-[#CEFF1A]">
                  {user?.role}
                </span>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 rounded-full border-2 border-[#3E007A] bg-[#CEFF1A] px-4 py-2 text-xs font-black text-[#3E007A] shadow-[0_3px_0_#3E007A] transition hover:-translate-y-0.5 hover:bg-[#DCFF54] active:translate-y-0.5"
              >
                <FiLogOut className="h-3.5 w-3.5" />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="rounded-full border-2 border-[#3E007A] bg-[#CEFF1A] px-6 py-2 text-sm font-black text-[#3E007A] shadow-[0_4px_0_#3E007A] transition hover:-translate-y-0.5 hover:bg-[#DCFF54]"
            >
              Student login
            </Link>
          )}
        </div>

        {/* Mobile Hamburger Button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            className="rounded-full border-2 border-[#3E007A] bg-[#5A00B8] p-2 text-[#FFFDF5] shadow-[0_3px_0_#3E007A] transition"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-4 right-4 mt-2 z-50 rounded-3xl border-[3px] border-[#3E007A] bg-[#5A00B8] p-5 shadow-[0_10px_0_#3E007A] md:hidden">
          <div className="flex flex-col gap-3 font-bold text-sm text-[#FFFDF5]">
            <Link
              href="/#how-it-works"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 hover:text-[#CEFF1A]"
            >
              How it works
            </Link>
            <Link
              href="/leaderboard"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 hover:text-[#CEFF1A]"
            >
              Leaderboard
            </Link>
            {isAuthenticated ? (
              <>
                {isAdmin ? (
                  <Link
                    href="/admin/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-1.5 text-[#CEFF1A]"
                  >
                    Instructor Portal
                  </Link>
                ) : (
                  <Link
                    href="/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-1.5 text-[#CEFF1A]"
                  >
                    Dashboard
                  </Link>
                )}
                <div className="pt-3 border-t border-white/15 flex items-center justify-between">
                  <span className="text-xs font-medium text-[#FFFDF5]/80">
                    {user?.full_name} ({user?.role})
                  </span>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleLogout();
                    }}
                    className="flex items-center gap-1.5 rounded-full bg-[#CEFF1A] px-3.5 py-1.5 text-xs font-black text-[#3E007A]"
                  >
                    <FiLogOut className="h-3.5 w-3.5" />
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <div className="pt-2 flex flex-col gap-2">
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-full border-2 border-[#3E007A] bg-[#CEFF1A] py-2.5 text-center text-sm font-black text-[#3E007A]"
                >
                  Student login
                </Link>
                <Link
                  href="/admin/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-full border-2 border-[#3E007A] bg-[#3E007A] py-2.5 text-center text-sm font-bold text-[#FFFDF5]"
                >
                  Admin portal
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
