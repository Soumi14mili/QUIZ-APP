'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import {
  KawaiiCloud,
  KawaiiServerRack,
  KawaiiS3Cup,
  QuestionMarkDoodle,
  SquigglyWave,
  Starburst,
} from '../../components/Caricatures';
import { LowPolyCloudIsland, LowPolyGemSpark } from '../../components/landing/BauenIllustrations';
import { FiEye, FiEyeOff } from 'react-icons/fi';
import toast from 'react-hot-toast';

export default function RegisterPage() {
  const [fullName, setFullName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const { register } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!fullName.trim() || !email.trim() || !password) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (password.length < 6) {
      toast.error('Password must be at least 6 characters long');
      return;
    }

    if (confirmPassword && password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    try {
      setSubmitting(true);
      await register(fullName.trim(), email.trim(), password);
      toast.success('Account created successfully! Welcome to CloudQuest.');
      router.push('/dashboard');
    } catch (err) {
      console.error('Registration error:', err);
      const msg = err.message || err.response?.data?.message || err.response?.data?.error || 'Failed to create student account';
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="grid min-h-screen lg:grid-cols-[1.05fr_1.35fr] bg-[#6B00CE] text-[#FFFDF5]">
      {/* Left Column */}
      <section className="relative hidden overflow-hidden bg-bauen-sunburst p-12 lg:p-16 text-[#FFFDF5] lg:flex lg:flex-col justify-between border-r-[4px] border-[#3E007A]">
        <div className="absolute top-10 right-10 opacity-85">
          <Starburst className="w-10 h-10 text-[#CEFF1A]" />
        </div>
        <div className="pointer-events-none absolute right-10 bottom-36 opacity-90">
          <LowPolyCloudIsland className="w-32 h-28" />
        </div>

        <Link
          href="/"
          className="font-bauen-logo inline-flex items-center text-2xl font-black tracking-tighter uppercase text-shadow-bauen-sm z-10 hover:scale-105 transition-transform w-fit"
        >
          <span className="text-[#CEFF1A]">CLOUD</span>
          <span className="text-[#FFFDF5]">QUEST</span>
        </Link>

        <div className="my-auto max-w-lg space-y-6 z-10 relative">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border-2 border-[#3E007A] bg-[#CEFF1A] text-[#3E007A] shadow-[0_3px_0_#3E007A]">
            <span className="w-2 h-2 rounded-full bg-[#7B00E8] animate-pulse" />
            <span className="text-[11px] font-black uppercase font-mono tracking-wider">
              AWS Knowledge Arena
            </span>
          </div>

          <h1 className="font-bauen text-5xl sm:text-6xl uppercase leading-[0.95] tracking-tight text-[#FFFDF5] text-shadow-bauen-sm">
            JOIN COHORT.<br />
            LEVEL UP.<br />
            <span className="text-[#CEFF1A]">LEAD BOARD.</span>
          </h1>

          <p className="max-w-md text-base text-[#FFFDF5]/85 leading-relaxed font-semibold">
            Register your profile to participate in timed session quizzes, check results instantly, and climb the live cohort ranking.
          </p>

          <div className="pt-2 flex items-end gap-4">
            <KawaiiServerRack className="w-20 h-24" />
            <LowPolyGemSpark className="w-10 h-10 mb-3" color="#FFD600" />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3.5 z-10 pt-6">
          <div className="rounded-2xl border-2 border-[#3E007A] bg-[#5A00B8] p-4 shadow-[0_4px_0_#3E007A]">
            <span className="block text-[10px] font-black uppercase tracking-wider text-[#CEFF1A]">01</span>
            <strong className="mt-1.5 block text-xs font-bold text-[#FFFDF5] leading-tight">Instant scoring</strong>
          </div>
          <div className="rounded-2xl border-2 border-[#3E007A] bg-[#5A00B8] p-4 shadow-[0_4px_0_#3E007A]">
            <span className="block text-[10px] font-black uppercase tracking-wider text-[#FFD600]">02</span>
            <strong className="mt-1.5 block text-xs font-bold text-[#FFFDF5] leading-tight">Accurate ranking</strong>
          </div>
          <div className="rounded-2xl border-2 border-[#3E007A] bg-[#5A00B8] p-4 shadow-[0_4px_0_#3E007A]">
            <span className="block text-[10px] font-black uppercase tracking-wider text-[#26B4FF]">03</span>
            <strong className="mt-1.5 block text-xs font-bold text-[#FFFDF5] leading-tight">Exam readiness</strong>
          </div>
        </div>
      </section>

      {/* Right Column */}
      <section className="relative flex flex-col justify-between p-6 sm:p-10 lg:p-12 overflow-hidden bg-[#7B00E8]">
        <div className="absolute left-8 top-12 hidden md:block pointer-events-none select-none z-0">
          <QuestionMarkDoodle className="w-12 h-16 text-[#FFD600]" />
        </div>
        <div className="absolute right-6 top-16 hidden sm:block pointer-events-none select-none z-0">
          <KawaiiCloud className="w-28 h-20" />
        </div>
        <div className="absolute bottom-8 left-6 hidden md:block pointer-events-none select-none z-0">
          <KawaiiS3Cup className="w-20 h-24" />
        </div>
        <div className="absolute bottom-10 right-8 hidden md:block pointer-events-none select-none z-0">
          <SquigglyWave className="w-28 h-8 text-[#CEFF1A]" />
        </div>

        <div className="flex items-center justify-between w-full max-w-md mx-auto z-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border-2 border-[#3E007A] bg-[#5A00B8] px-4 py-1.5 text-xs font-extrabold text-[#FFFDF5] shadow-[0_3px_0_#3E007A] hover:text-[#CEFF1A] transition"
          >
            ← Back to home
          </Link>
          <Link
            href="/leaderboard"
            className="text-xs font-black uppercase tracking-wider text-[#CEFF1A] hover:underline"
          >
            Leaderboard →
          </Link>
        </div>

        <div className="my-auto py-8 w-full max-w-md mx-auto z-10">
          <div className="rounded-[2.25rem] border-[4px] border-[#3E007A] bg-[#FFFDF5] p-7 sm:p-9 text-[#3E007A] shadow-[10px_10px_0px_#3E007A]">
            <div className="mb-7 flex p-1.5 rounded-2xl bg-[#EFE6FF] border-2 border-[#3E007A] gap-1.5">
              <Link
                href="/login"
                className="flex-1 py-2.5 px-4 rounded-xl text-center text-sm font-black text-[#3E007A]/70 hover:bg-white/50 transition"
              >
                Sign in
              </Link>
              <span className="flex-1 py-2.5 px-4 rounded-xl text-center text-sm font-black bg-[#CEFF1A] text-[#3E007A] border-2 border-[#3E007A] shadow-[2px_2px_0px_#3E007A] cursor-default">
                Create account
              </span>
            </div>

            <div>
              <h2 className="font-bauen-logo text-3xl font-black tracking-tight text-[#3E007A]">
                Join your class.
              </h2>
              <p className="mt-1 text-sm font-medium text-[#5A3D82]">
                Create your student profile to start competing.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-black uppercase tracking-wider text-[#3E007A] mb-1.5">
                      Full name *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Alex Morgan"
                      className="w-full px-3.5 py-3 rounded-xl border-2 border-[#3E007A] bg-white text-sm font-semibold text-[#3E007A] placeholder-[#3E007A]/40 focus:outline-none focus:ring-2 focus:ring-[#7B00E8] transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-black uppercase tracking-wider text-[#3E007A] mb-1.5">
                      Student ID
                    </label>
                    <input
                      type="text"
                      value={studentId}
                      onChange={(e) => setStudentId(e.target.value)}
                      placeholder="ST-2048"
                      className="w-full px-3.5 py-3 rounded-xl border-2 border-[#3E007A] bg-white text-sm font-semibold text-[#3E007A] placeholder-[#3E007A]/40 focus:outline-none focus:ring-2 focus:ring-[#7B00E8] transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-black uppercase tracking-wider text-[#3E007A] mb-1.5">
                    Email address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@school.edu"
                    className="w-full px-4 py-3 rounded-xl border-2 border-[#3E007A] bg-white text-sm font-semibold text-[#3E007A] placeholder-[#3E007A]/40 focus:outline-none focus:ring-2 focus:ring-[#7B00E8] transition-all"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-black uppercase tracking-wider text-[#3E007A] mb-1.5">
                      Password *
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="6+ chars"
                        className="w-full px-4 py-3 pr-10 rounded-xl border-2 border-[#3E007A] bg-white text-sm font-semibold text-[#3E007A] placeholder-[#3E007A]/40 focus:outline-none focus:ring-2 focus:ring-[#7B00E8] transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#5A3D82] hover:text-[#3E007A]"
                      >
                        {showPassword ? <FiEyeOff className="w-4 h-4" /> : <FiEye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-black uppercase tracking-wider text-[#3E007A] mb-1.5">
                      Confirm
                    </label>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Repeat"
                      className="w-full px-4 py-3 rounded-xl border-2 border-[#3E007A] bg-white text-sm font-semibold text-[#3E007A] placeholder-[#3E007A]/40 focus:outline-none focus:ring-2 focus:ring-[#7B00E8] transition-all"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full mt-3 py-3.5 px-6 rounded-full font-black text-sm text-[#3E007A] bg-[#CEFF1A] border-[3px] border-[#3E007A] shadow-[0_5px_0_#3E007A] hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none transition-all disabled:opacity-60"
                >
                  {submitting ? 'Creating account…' : 'Create student account'}
                </button>
              </form>
            </div>

            <p className="mt-6 text-center text-xs text-[#5A3D82] font-semibold">
              Administrator?{' '}
              <Link href="/admin/login" className="font-black text-[#7B00E8] underline underline-offset-4">
                Use the admin portal
              </Link>
            </p>
          </div>
        </div>

        <div className="w-full text-center text-xs text-[#FFFDF5]/75 font-semibold z-10">
          <span>© 2025 CloudQuest · Built for AWS Learners</span>
        </div>
      </section>
    </main>
  );
}
