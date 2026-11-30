'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getLiveSessions, getSessionLeaderboard } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';
import LoadingSpinner from '../../components/LoadingSpinner';
import {
  KawaiiCloud,
  KawaiiServerRack,
  KawaiiS3Cup,
  QuestionMarkDoodle,
  SquigglyWave,
  Starburst,
  StarSparkle,
} from '../../components/Caricatures';
import { LowPolyTrophyCrownIllustration } from '../../components/landing/BauenIllustrations';
import { FiAward, FiArrowLeft, FiRefreshCw } from 'react-icons/fi';
import toast from 'react-hot-toast';

const formatTimeTaken = (ms) => {
  if (ms === null || ms === undefined) return '--:--';
  const totalSeconds = Math.round(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
};

export default function GeneralLeaderboardPage() {
  const { user, isAdmin } = useAuth();
  const router = useRouter();

  const [leaderboard, setLeaderboard] = useState([]);
  const [sessionTitle, setSessionTitle] = useState('');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchGlobalOrLatestLeaderboard = async (isManual = false) => {
    if (isManual) setRefreshing(true);
    try {
      const liveSessions = await getLiveSessions();
      if (liveSessions && liveSessions.length > 0) {
        const activeSession = liveSessions[0];
        const sId = activeSession.id || activeSession._id;
        setSessionTitle(activeSession.title);
        const data = await getSessionLeaderboard(sId);
        const list = Array.isArray(data)
          ? data
          : data.leaderboard || data.participants || [];
        setLeaderboard(list);
      } else {
        setLeaderboard([]);
      }
    } catch (err) {
      console.error('Failed to load global leaderboard:', err);
      toast.error('Failed to load leaderboard data');
    } finally {
      setLoading(false);
      if (isManual) setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchGlobalOrLatestLeaderboard();
  }, []);

  return (
    <main className="relative min-h-screen overflow-hidden bg-bauen-sunburst px-5 py-8 text-[#FFFDF5]">
      {/* Floating Bauen Illustrations */}
      <div className="animate-float-slow absolute left-6 top-20 hidden w-32 pointer-events-none select-none lg:block z-0">
        <KawaiiCloud className="w-32 h-24" />
      </div>
      <div className="animate-float-reverse absolute right-8 top-32 hidden w-24 pointer-events-none select-none lg:block z-0">
        <KawaiiS3Cup className="w-24 h-28" />
      </div>
      <div className="animate-float-bob absolute bottom-12 left-8 hidden w-20 pointer-events-none select-none lg:block z-0">
        <KawaiiServerRack className="w-20 h-28" />
      </div>
      <div className="absolute bottom-24 right-[12%] hidden pointer-events-none select-none lg:block z-0 opacity-85">
        <Starburst className="w-10 h-10 text-[#CEFF1A]" />
      </div>
      <div className="absolute left-[15%] top-[52%] hidden pointer-events-none select-none lg:block z-0 opacity-60">
        <SquigglyWave className="w-28 text-[#CEFF1A]" />
      </div>
      <div className="absolute right-[8%] bottom-16 hidden pointer-events-none select-none lg:block z-0 opacity-75">
        <QuestionMarkDoodle className="w-8 h-12 text-[#FFD600]" />
      </div>

      <section className="relative mx-auto max-w-5xl py-4 z-10">
        {/* Navigation & Controls */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => router.push(user ? (isAdmin ? '/admin/dashboard' : '/dashboard') : '/')}
            className="flex items-center gap-2 rounded-full border-2 border-[#3E007A] bg-[#5A00B8] px-4 py-2 text-xs font-black text-[#FFFDF5] shadow-[0_3px_0_#3E007A] hover:text-[#CEFF1A] hover:-translate-y-0.5 transition-all"
          >
            <FiArrowLeft className="h-4 w-4 stroke-[2.5]" />
            <span>Back to {user ? 'Dashboard' : 'Home'}</span>
          </button>

          <button
            onClick={() => fetchGlobalOrLatestLeaderboard(true)}
            disabled={refreshing || loading}
            className="flex items-center gap-2 rounded-full border-2 border-[#3E007A] bg-[#CEFF1A] px-4 py-2 text-xs font-black text-[#3E007A] shadow-[0_3px_0_#3E007A] hover:-translate-y-0.5 transition-all disabled:opacity-50"
          >
            <FiRefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
            <span>Refresh ranks</span>
          </button>
        </div>

        {/* Hero Header */}
        <div className="text-center space-y-3">
          <div className="mx-auto w-fit animate-float-bob">
            <LowPolyTrophyCrownIllustration className="w-24 h-20 drop-shadow-[0_6px_0_#3E007A]" />
          </div>

          <p className="inline-block rounded-full border-2 border-[#3E007A] bg-[#FFD600] px-4 py-1 text-xs font-black uppercase tracking-[.16em] text-[#3E007A] shadow-[0_3px_0_#3E007A]">
            {sessionTitle ? `${sessionTitle} rankings` : 'AWS Class Rankings'}
          </p>

          <h1 className="font-bauen text-5xl sm:text-7xl uppercase tracking-tight text-[#FFFDF5] text-shadow-bauen">
            LEADERBOARD
          </h1>

          <p className="mx-auto max-w-lg text-sm sm:text-base leading-relaxed text-[#FFFDF5]/85 font-semibold">
            Accuracy takes the podium. Faster completion time breaks a tie.
          </p>
        </div>

        {loading ? (
          <div className="mt-12 py-20 bg-[#5A00B8] rounded-[2rem] border-[3px] border-[#3E007A] shadow-[8px_8px_0_#3E007A] flex flex-col items-center justify-center space-y-4">
            <KawaiiCloud className="w-24 h-16" />
            <LoadingSpinner message="Calculating rankings and scores..." />
          </div>
        ) : leaderboard.length === 0 ? (
          <div className="mt-12 overflow-hidden rounded-[2rem] bg-[#FFFDF5] text-[#3E007A] shadow-[10px_10px_0_#CEFF1A] border-[4px] border-[#3E007A]">
            <div className="grid grid-cols-[48px_1fr_80px_90px] gap-3 border-b-2 border-[#3E007A]/15 bg-[#EFE6FF] px-6 py-4 text-[10px] font-black uppercase tracking-wider text-[#5A3D82] sm:grid-cols-[70px_1fr_120px_130px]">
              <span>Rank</span>
              <span>Student</span>
              <span>Score</span>
              <span>Time</span>
            </div>

            <div className="p-14 text-center space-y-4">
              <div className="flex items-center justify-center gap-5">
                <KawaiiCloud className="w-24 h-18" />
                <KawaiiServerRack className="w-14 h-20" />
              </div>
              <h2 className="font-bauen-logo font-black text-2xl text-[#3E007A]">
                The board is ready.
              </h2>
              <p className="text-sm text-[#5A3D82] font-medium max-w-md mx-auto">
                Completed quiz sessions will appear here. Start a quiz session to claim #1!
              </p>
              <button
                onClick={() => router.push(user ? '/dashboard' : '/login')}
                className="inline-block mt-4 rounded-full bg-[#CEFF1A] px-7 py-3 text-xs font-black text-[#3E007A] border-2 border-[#3E007A] shadow-[0_4px_0_#3E007A] hover:-translate-y-0.5 transition-all"
              >
                {user ? 'Go to Dashboard' : 'Sign In to Play'}
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-12 space-y-8">
            {/* Top 3 Podium */}
            {leaderboard.length >= 2 && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
                {/* Rank 2 */}
                <div className="rounded-[2rem] border-[3px] border-[#3E007A] bg-[#FFFDF5] p-6 text-[#3E007A] shadow-[6px_6px_0_#3E007A] order-2 sm:order-1 sm:h-52 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">🥈</span>
                    <span className="rounded-full bg-[#EFE6FF] px-3 py-1 text-[10px] font-black uppercase tracking-wider">
                      2nd Place
                    </span>
                  </div>
                  <div>
                    <h3 className="font-bauen-logo text-xl truncate font-black">
                      {leaderboard[1]?.student_name}
                    </h3>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="text-3xl font-black">{leaderboard[1]?.score}</span>
                      <span className="text-xs font-bold opacity-75">pts</span>
                      <span className="ml-auto font-mono text-xs font-black">
                        ⏱ {formatTimeTaken(leaderboard[1]?.time_taken_ms)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Rank 1 Champion */}
                <div className="rounded-[2.25rem] border-[4px] border-[#3E007A] bg-[#CEFF1A] p-7 text-[#3E007A] shadow-[8px_8px_0_#3E007A] order-1 sm:order-2 sm:h-60 flex flex-col justify-between relative">
                  <div className="absolute -top-4 -right-2">
                    <StarSparkle className="w-7 h-7 text-[#FF5A36]" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-3xl">👑</span>
                    <span className="rounded-full bg-[#3E007A] text-[#CEFF1A] px-3.5 py-1 text-[10px] font-black uppercase tracking-widest">
                      Champion
                    </span>
                  </div>
                  <div>
                    <h3 className="font-bauen-logo text-2xl truncate font-black">
                      {leaderboard[0]?.student_name}
                    </h3>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="text-4xl font-black">{leaderboard[0]?.score}</span>
                      <span className="text-sm font-bold opacity-75">pts</span>
                      <span className="ml-auto font-mono text-xs font-black">
                        ⏱ {formatTimeTaken(leaderboard[0]?.time_taken_ms)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Rank 3 */}
                <div className="rounded-[2rem] border-[3px] border-[#3E007A] bg-[#B678FF] p-6 text-[#24004A] shadow-[6px_6px_0_#3E007A] order-3 sm:h-48 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">🥉</span>
                    <span className="rounded-full bg-white/40 px-3 py-1 text-[10px] font-black uppercase tracking-wider">
                      3rd Place
                    </span>
                  </div>
                  <div>
                    <h3 className="font-bauen-logo text-xl truncate font-black">
                      {leaderboard[2]?.student_name || 'Contender'}
                    </h3>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="text-3xl font-black">{leaderboard[2]?.score || 0}</span>
                      <span className="text-xs font-bold opacity-75">pts</span>
                      <span className="ml-auto font-mono text-xs font-black">
                        ⏱ {formatTimeTaken(leaderboard[2]?.time_taken_ms)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Official Rankings Table */}
            <div className="overflow-hidden rounded-[2.25rem] bg-[#FFFDF5] text-[#3E007A] shadow-[10px_10px_0_#CEFF1A] border-[4px] border-[#3E007A]">
              <div className="grid grid-cols-[60px_1fr_90px_100px] sm:grid-cols-[80px_1fr_120px_130px] gap-3 border-b-2 border-[#3E007A]/15 bg-[#EFE6FF] px-6 py-4 text-[10px] font-black uppercase tracking-wider text-[#5A3D82]">
                <span>Rank</span>
                <span>Student</span>
                <span>Score</span>
                <span>Time</span>
              </div>

              <div className="divide-y divide-[#3E007A]/10">
                {leaderboard.map((row, index) => {
                  const rank = row.rank || index + 1;
                  const isCurrentUser =
                    user &&
                    (row.student_name === user.full_name ||
                      row.user_id === user.id ||
                      row.student_id === user.id);

                  return (
                    <div
                      key={index}
                      className={`grid grid-cols-[60px_1fr_90px_100px] sm:grid-cols-[80px_1fr_120px_130px] items-center gap-3 px-6 py-4 transition ${
                        isCurrentUser
                          ? 'bg-[#F4FFCC] font-black text-[#3E007A] border-l-4 border-[#7B00E8]'
                          : 'hover:bg-[#F7F1FF]'
                      }`}
                    >
                      <div className="flex items-center">
                        <span
                          className={`grid h-8 w-8 place-items-center rounded-xl text-xs font-black border border-[#3E007A] ${
                            rank === 1
                              ? 'bg-[#CEFF1A] text-[#3E007A] shadow-[2px_2px_0_#3E007A]'
                              : rank === 2
                              ? 'bg-[#FFD600] text-[#3E007A]'
                              : rank === 3
                              ? 'bg-[#B678FF] text-[#FFFDF5]'
                              : 'bg-[#EFE6FF] text-[#3E007A]'
                          }`}
                        >
                          #{rank}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 truncate">
                        <span className="font-extrabold text-sm truncate">{row.student_name}</span>
                        {isCurrentUser && (
                          <span className="rounded-full bg-[#7B00E8] px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-[#CEFF1A]">
                            You
                          </span>
                        )}
                      </div>

                      <div className="font-black text-sm">
                        <span className="text-[#7B00E8]">{row.score}</span>
                        {row.total_questions && (
                          <span className="text-xs font-medium text-[#5A3D82]">
                            {' '}
                            / {row.total_questions}
                          </span>
                        )}
                      </div>

                      <div className="font-mono text-xs font-bold text-[#5A3D82]">
                        {formatTimeTaken(row.time_taken_ms)}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        <p className="mt-8 text-center text-xs font-semibold text-[#FFFDF5]/75">
          Leaderboard updates whenever a student completes a quiz.
        </p>
      </section>
    </main>
  );
}
