'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../../context/AuthContext';
import { KawaiiCloud, KawaiiServerRack } from '../../../components/Caricatures';
import { LowPolyGemSpark } from '../../../components/landing/BauenIllustrations';
import { FiEye, FiEyeOff, FiShield, FiArrowRight } from 'react-icons/fi';
import toast from 'react-hot-toast';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Please enter administrator credentials');
      return;
    }

    try {
      setSubmitting(true);
      await login(email, password, true);
      toast.success('Admin authentication verified');
      router.push('/admin/dashboard');
    } catch (err) {
      console.error('Admin login error:', err);
      const msg = err.message || err.response?.data?.message || err.response?.data?.error || 'Invalid administrator credentials';
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="relative min-h-[calc(100vh-76px)] overflow-hidden bg-bauen-sunburst px-5 py-10 text-[#FFFDF5]">
      {/* Floating Bauen Illustrations */}
      <div className="pointer-events-none absolute left-6 bottom-8 hidden xl:block opacity-85">
        <KawaiiServerRack className="w-24 h-28" />
      </div>
      <div className="pointer-events-none absolute right-10 top-12 hidden lg:block">
        <LowPolyGemSpark className="w-12 h-12" color="#CEFF1A" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mx-auto grid min-h-[calc(100vh-160px)] max-w-6xl items-center gap-12 py-6 lg:grid-cols-2">
          {/* Left Hero */}
          <section className="space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#3E007A] bg-[#CEFF1A] px-3.5 py-1 text-[11px] font-black uppercase tracking-[0.16em] text-[#3E007A] shadow-[0_3px_0_#3E007A]">
              Instructor workspace
            </span>
            <h1 className="font-bauen text-5xl sm:text-6xl lg:text-7xl uppercase leading-[0.94] tracking-tight text-[#FFFDF5] text-shadow-bauen">
              RUN EVERY QUIZ<br />
              <span className="text-[#CEFF1A]">WITH CONFIDENCE.</span>
            </h1>
            <p className="max-w-lg text-base sm:text-lg leading-relaxed font-semibold text-[#FFFDF5]/85">
              Create question banks, schedule timed assessments, manage cohorts, and export live rankings from one protected console.
            </p>
            <div className="pt-2 flex items-center gap-4">
              <KawaiiCloud variant="professor" className="w-28 h-20" />
              <Link
                href="/login"
                className="rounded-full border-2 border-[#3E007A] bg-[#5A00B8] px-5 py-2.5 text-xs font-black text-[#FFFDF5] shadow-[0_4px_0_#3E007A] hover:text-[#CEFF1A] transition"
              >
                Student login →
              </Link>
            </div>
          </section>

          {/* Right Card */}
          <section className="rounded-[2.25rem] bg-[#FFFDF5] p-7 sm:p-10 text-[#3E007A] shadow-[12px_12px_0_#3E007A] border-[4px] border-[#3E007A]">
            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-[#CEFF1A] text-[#3E007A] border-2 border-[#3E007A] shadow-[0_4px_0_#3E007A]">
              <FiShield className="h-7 w-7" />
            </div>

            <h2 className="font-bauen-logo mt-6 text-3xl sm:text-4xl font-black text-[#3E007A]">
              Admin access
            </h2>
            <p className="mt-2 text-sm font-medium leading-relaxed text-[#5A3D82]">
              Administrator accounts are separate from student accounts and open the instructor console.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-4">
              <label className="block text-xs font-black uppercase tracking-wider text-[#3E007A]">
                Admin email
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@cloudquest.com"
                  className="mt-2 w-full rounded-xl border-2 border-[#3E007A] bg-white px-4 py-3.5 text-sm font-semibold text-[#3E007A] outline-none transition placeholder:text-[#3E007A]/40 focus:ring-2 focus:ring-[#7B00E8]"
                />
              </label>

              <label className="block text-xs font-black uppercase tracking-wider text-[#3E007A]">
                Admin password
                <div className="relative mt-2">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-xl border-2 border-[#3E007A] bg-white px-4 py-3.5 pr-11 text-sm font-semibold text-[#3E007A] outline-none transition placeholder:text-[#3E007A]/40 focus:ring-2 focus:ring-[#7B00E8]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[#5A3D82] hover:text-[#3E007A]"
                  >
                    {showPassword ? <FiEyeOff className="w-4 h-4" /> : <FiEye className="w-4 h-4" />}
                  </button>
                </div>
              </label>

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 flex w-full items-center justify-between rounded-full border-[3px] border-[#3E007A] bg-[#CEFF1A] px-6 py-4 text-sm font-black text-[#3E007A] transition hover:-translate-y-0.5 active:translate-y-0.5 shadow-[0_5px_0_#3E007A] active:shadow-none disabled:opacity-60"
              >
                <span>{submitting ? 'Authenticating…' : 'Open admin workspace'}</span>
                <FiArrowRight className="h-5 w-5 stroke-[3]" />
              </button>
            </form>

            <p className="mt-6 text-center text-xs font-semibold text-[#5A3D82]">
              New administrator?{' '}
              <Link href="/admin/register" className="font-black text-[#7B00E8] underline underline-offset-4">
                Register admin profile
              </Link>
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
