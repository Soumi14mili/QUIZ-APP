'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signUpAdmin } from '../../../lib/supabase';
import { KawaiiCloud } from '../../../components/Caricatures';
import { LowPolyPortalIllustration } from '../../../components/landing/BauenIllustrations';
import { FiShield, FiEye, FiEyeOff, FiArrowRight, FiKey } from 'react-icons/fi';
import toast from 'react-hot-toast';

export default function AdminRegisterPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [secretKey, setSecretKey] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!fullName.trim() || !email.trim() || !password || !secretKey) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    try {
      setSubmitting(true);
      const res = await signUpAdmin(email.trim(), password, fullName.trim(), secretKey.trim());
      if (res?.session) {
        toast.success('Admin account created successfully!');
        router.push('/admin/dashboard');
      } else {
        toast.success('Admin account created! Check email to confirm registration before logging in.', {
          duration: 6000,
        });
        router.push('/admin/login');
      }
    } catch (err) {
      console.error('Admin registration error:', err);
      const msg = err.message || 'Failed to create administrator account';
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="relative min-h-[calc(100vh-76px)] overflow-hidden bg-bauen-sunburst px-5 py-10 text-[#FFFDF5]">
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mx-auto grid min-h-[calc(100vh-160px)] max-w-6xl items-center gap-12 py-6 lg:grid-cols-2">
          {/* Left Hero */}
          <section className="space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#3E007A] bg-[#FFD600] px-3.5 py-1 text-[11px] font-black uppercase tracking-[0.16em] text-[#3E007A] shadow-[0_3px_0_#3E007A]">
              Privileged setup
            </span>
            <h1 className="font-bauen text-5xl sm:text-6xl lg:text-7xl uppercase leading-[0.94] tracking-tight text-[#FFFDF5] text-shadow-bauen">
              CREATE ADMIN<br />
              <span className="text-[#CEFF1A]">CONSOLE.</span>
            </h1>
            <p className="max-w-lg text-base sm:text-lg leading-relaxed font-semibold text-[#FFFDF5]/85">
              Register an instructor profile to create quizzes, manage questions, and oversee student rankings using your institution&apos;s Admin Secret Key.
            </p>
            <div className="flex items-center gap-5 pt-2">
              <KawaiiCloud variant="professor" className="w-28 h-20" />
              <LowPolyPortalIllustration className="w-24 h-20" />
            </div>
          </section>

          {/* Right Card */}
          <section className="rounded-[2.25rem] bg-[#FFFDF5] p-7 sm:p-10 text-[#3E007A] shadow-[12px_12px_0_#3E007A] border-[4px] border-[#3E007A]">
            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-[#CEFF1A] text-[#3E007A] border-2 border-[#3E007A] shadow-[0_4px_0_#3E007A]">
              <FiShield className="h-7 w-7" />
            </div>

            <h2 className="font-bauen-logo mt-6 text-3xl sm:text-4xl font-black text-[#3E007A]">
              Register Admin
            </h2>
            <p className="mt-2 text-sm font-medium leading-relaxed text-[#5A3D82]">
              Enter your credentials and the Admin Secret Key.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-3.5">
              <label className="block text-xs font-black uppercase tracking-wider text-[#3E007A]">
                Full name
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Prof. Jane Doe"
                  className="mt-1.5 w-full rounded-xl border-2 border-[#3E007A] bg-white px-4 py-3 text-sm font-semibold text-[#3E007A] outline-none transition placeholder:text-[#3E007A]/40 focus:ring-2 focus:ring-[#7B00E8]"
                />
              </label>

              <label className="block text-xs font-black uppercase tracking-wider text-[#3E007A]">
                Admin email
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="instructor@cloudquest.com"
                  className="mt-1.5 w-full rounded-xl border-2 border-[#3E007A] bg-white px-4 py-3 text-sm font-semibold text-[#3E007A] outline-none transition placeholder:text-[#3E007A]/40 focus:ring-2 focus:ring-[#7B00E8]"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block text-xs font-black uppercase tracking-wider text-[#3E007A]">
                  Password
                  <div className="relative mt-1.5">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full rounded-xl border-2 border-[#3E007A] bg-white px-4 py-3 pr-10 text-sm font-semibold text-[#3E007A] outline-none transition placeholder:text-[#3E007A]/40 focus:ring-2 focus:ring-[#7B00E8]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#5A3D82] hover:text-[#3E007A]"
                    >
                      {showPassword ? <FiEyeOff className="w-3.5 h-3.5" /> : <FiEye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </label>

                <label className="block text-xs font-black uppercase tracking-wider text-[#3E007A]">
                  Confirm password
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="mt-1.5 w-full rounded-xl border-2 border-[#3E007A] bg-white px-4 py-3 text-sm font-semibold text-[#3E007A] outline-none transition placeholder:text-[#3E007A]/40 focus:ring-2 focus:ring-[#7B00E8]"
                  />
                </label>
              </div>

              <label className="block text-xs font-black uppercase tracking-wider text-[#7B00E8]">
                <span className="flex items-center gap-1.5">
                  <FiKey className="w-3.5 h-3.5" />
                  <span>Admin Secret Key</span>
                </span>
                <input
                  type="password"
                  required
                  value={secretKey}
                  onChange={(e) => setSecretKey(e.target.value)}
                  placeholder="Enter administrator passcode"
                  className="mt-1.5 w-full rounded-xl border-2 border-[#7B00E8] bg-white px-4 py-3 text-sm font-semibold text-[#3E007A] outline-none transition placeholder:text-[#3E007A]/40 focus:ring-2 focus:ring-[#7B00E8]"
                />
              </label>

              <button
                type="submit"
                disabled={submitting}
                className="mt-4 flex w-full items-center justify-between rounded-full border-[3px] border-[#3E007A] bg-[#CEFF1A] px-6 py-3.5 text-sm font-black text-[#3E007A] transition hover:-translate-y-0.5 active:translate-y-0.5 shadow-[0_5px_0_#3E007A] active:shadow-none disabled:opacity-60"
              >
                <span>{submitting ? 'Registering…' : 'Create Admin Account'}</span>
                <FiArrowRight className="h-5 w-5 stroke-[3]" />
              </button>
            </form>

            <p className="mt-5 text-center text-xs font-semibold text-[#5A3D82]">
              Already an administrator?{' '}
              <Link href="/admin/login" className="font-black text-[#7B00E8] underline underline-offset-4">
                Sign in to admin workspace
              </Link>
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
