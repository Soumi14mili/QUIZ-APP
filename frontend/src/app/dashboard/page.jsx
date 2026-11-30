'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getLiveSessions, joinQuizSession } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';
import ProtectedRoute from '../../components/ProtectedRoute';
import LoadingSpinner from '../../components/LoadingSpinner';
import {
  KawaiiCloud,
  KawaiiServerRack,
  KawaiiS3Cup,
  StarSparkle,
} from '../../components/Caricatures';
import { LowPolyCloudIsland, LowPolyGemSpark } from '../../components/landing/BauenIllustrations';
import {
  FiHash,
  FiPlay,
  FiClock,
  FiHelpCircle,
  FiAward,
  FiRefreshCw,
  FiCheckCircle,
  FiArrowRight,
  FiZap,
} from 'react-icons/fi';
import toast from 'react-hot-toast';

function StudentDashboardContent() {
  const { user } = useAuth();
  const [joinCode, setJoinCode] = useState('');
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const router = useRouter();

  const fetchSessions = async (isManualRefresh = false) => {
    if (isManualRefresh) setRefreshing(true);
    try {
      const sessionList = await getLiveSessions();
      setSessions(sessionList || []);
    } catch (err) {
      console.error('Failed to fetch live quiz sessions:', err);
      toast.error('Failed to load available quizzes');
    } finally {
      setLoading(false);
      if (isManualRefresh) setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  const handleJoinQuiz = async (codeToJoin) => {
    const code = (codeToJoin || joinCode).trim().toUpperCase();
    if (!code) {
      toast.error('Please enter a 6-character quiz join code');
      return;
    }

    try {
      setJoining(true);
      const res = await joinQuizSession(code);
      const { attempt, session, questions } = res;

      const sessionId = session.id || session._id;
      if (typeof window !== 'undefined') {
        sessionStorage.setItem(
          `quiz_data_${sessionId}`,
          JSON.stringify({ attempt, session, questions })
        );
      }

      toast.success('Joined quiz successfully!');
      router.push(`/quiz/${sessionId}`);
    } catch (err) {
      console.error('Join quiz error:', err);
      const errorMsg =
        err.message || err.response?.data?.message || err.response?.data?.error || 'Unable to join quiz with this code';
      toast.error(errorMsg);
    } finally {
      setJoining(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#7B00E8] text-[#FFFDF5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
        {/* 1. WELCOME HERO BANNER */}
        <div className="relative overflow-hidden rounded-[2.5rem] bg-bauen-sunburst p-8 sm:p-12 text-[#FFFDF5] border-[4px] border-[#3E007A] shadow-[10px_10px_0_#CEFF1A]">
          <div className="absolute right-8 -bottom-3 hidden sm:flex items-end gap-5 pointer-events-none select-none z-0">
            <KawaiiServerRack className="w-24 h-28" />
            <LowPolyCloudIsland className="w-32 h-28 mb-3" />
          </div>

          <div className="relative max-w-2xl space-y-4 z-10">
            <span className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-[#CEFF1A] text-[#3E007A] rounded-full text-xs font-black uppercase tracking-wider border-2 border-[#3E007A] shadow-[2px_2px_0_#3E007A]">
              <FiZap className="w-3.5 h-3.5 text-[#7B00E8]" />
              <span>Learner Arena</span>
            </span>

            <h1 className="font-bauen text-4xl sm:text-5xl uppercase tracking-tight text-[#FFFDF5] text-shadow-bauen-sm leading-[0.98]">
              WELCOME BACK, <span className="text-[#CEFF1A]">{user?.full_name?.split(' ')[0] || 'ARCHITECT'}</span>!
            </h1>

            <p className="text-[#FFFDF5]/90 text-sm sm:text-base leading-relaxed max-w-xl font-semibold">
              Test your cloud architecture skills under pressure. Enter your room join code below or launch a live session to climb the class leaderboard.
            </p>
          </div>
        </div>

        {/* 2. JOIN QUIZ BY CODE CARD */}
        <section className="relative overflow-hidden rounded-[2.25rem] bg-[#FFFDF5] text-[#3E007A] p-6 sm:p-9 border-[4px] border-[#3E007A] shadow-[8px_8px_0_#3E007A]">
          <div className="absolute top-4 right-6 hidden md:flex items-center gap-3 pointer-events-none select-none">
            <LowPolyGemSpark className="w-10 h-10" color="#FFD600" />
            <KawaiiS3Cup className="w-16 h-20" />
          </div>

          <div className="max-w-xl z-10 relative">
            <div className="flex items-center space-x-2 text-[#7B00E8] mb-2">
              <FiHash className="w-5 h-5 stroke-[2.8]" />
              <h2 className="font-bauen-logo text-xl sm:text-2xl font-black text-[#3E007A]">
                Got a Quiz Join Code?
              </h2>
            </div>
            <p className="text-sm text-[#5A3D82] mb-6 font-semibold">
              Enter the 6-character room code provided by your instructor to jump straight in.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleJoinQuiz(joinCode);
              }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
            >
              <div className="relative flex-1">
                <input
                  type="text"
                  maxLength={10}
                  value={joinCode}
                  onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                  placeholder="e.g. QZ4892"
                  className="w-full px-5 py-3.5 rounded-2xl border-2 border-[#3E007A] bg-white text-[#3E007A] font-mono font-black tracking-widest uppercase text-base placeholder-[#3E007A]/40 focus:outline-none focus:ring-2 focus:ring-[#7B00E8] transition-all"
                />
              </div>
              <button
                type="submit"
                disabled={joining || !joinCode.trim()}
                className="py-3.5 px-8 rounded-full font-black text-sm text-[#3E007A] bg-[#CEFF1A] hover:-translate-y-0.5 active:translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed border-[3px] border-[#3E007A] shadow-[0_4px_0_#3E007A] active:shadow-none transition-all flex items-center justify-center space-x-2 flex-shrink-0"
              >
                {joining ? (
                  <div className="w-5 h-5 border-2 border-[#3E007A] border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Join Session</span>
                    <FiArrowRight className="w-4 h-4 stroke-[3]" />
                  </>
                )}
              </button>
            </form>
          </div>
        </section>

        {/* 3. AVAILABLE LIVE QUIZZES */}
        <section id="quizzes" className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-bauen text-2xl sm:text-3xl uppercase text-[#FFFDF5] text-shadow-bauen-sm">
                Available Live Quizzes
              </h2>
              <p className="text-sm text-[#FFFDF5]/80 font-semibold">
                Live sessions currently accepting student submissions
              </p>
            </div>

            <button
              onClick={() => fetchSessions(true)}
              disabled={refreshing || loading}
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-full text-xs font-black text-[#3E007A] bg-[#CEFF1A] hover:bg-[#DCFF54] border-2 border-[#3E007A] shadow-[0_3px_0_#3E007A] transition-all"
            >
              <FiRefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
          </div>

          {loading ? (
            <div className="py-20 bg-[#5A00B8] rounded-[2.25rem] border-[3px] border-[#3E007A] shadow-[8px_8px_0_#3E007A] flex flex-col items-center justify-center space-y-4">
              <KawaiiCloud className="w-24 h-16" />
              <LoadingSpinner message="Scanning active sessions..." />
            </div>
          ) : sessions.length === 0 ? (
            <div className="text-center py-16 px-6 bg-[#5A00B8] rounded-[2.25rem] border-[3px] border-[#3E007A] shadow-[8px_8px_0_#3E007A] space-y-6">
              <div className="flex items-center justify-center gap-6">
                <KawaiiCloud className="w-28 h-20" />
                <KawaiiServerRack className="w-16 h-22" />
              </div>

              <div className="max-w-md mx-auto space-y-2">
                <h3 className="font-bauen-logo text-2xl font-black text-[#FFFDF5]">
                  No active quizzes right now
                </h3>
                <p className="text-sm text-[#FFFDF5]/80 leading-relaxed font-medium">
                  There are no public quiz sessions open at the moment. Ask your instructor for a session join code or check back soon!
                </p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sessions.map((session) => {
                const sessionId = session.id || session._id;
                const hasAttempted = session.attempt_id || session.has_submitted || session.attempt?.is_submitted;
                const attemptId = session.attempt_id || session.attempt?.id;

                return (
                  <div
                    key={sessionId}
                    className="group bg-[#FFFDF5] text-[#3E007A] rounded-[2rem] p-6 sm:p-7 border-[3px] border-[#3E007A] shadow-[6px_6px_0_#3E007A] hover:shadow-[10px_10px_0_#CEFF1A] hover:-translate-y-1 transition-all flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-[#CEFF1A] text-[#3E007A] border-2 border-[#3E007A]">
                          <span className="w-2 h-2 rounded-full bg-[#7B00E8] mr-1.5 animate-pulse" />
                          Live Now
                        </span>
                        {session.join_code && (
                          <span className="text-xs font-mono font-black px-2.5 py-1 rounded-lg bg-[#FFD600] text-[#3E007A] border-2 border-[#3E007A]">
                            {session.join_code}
                          </span>
                        )}
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-bauen-logo text-xl font-black text-[#3E007A] line-clamp-1">
                            {session.title}
                          </h3>
                          <span className="animate-pulse">
                            <StarSparkle className="w-4 h-4 text-[#FF5A36]" />
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-[#5A3D82] mt-1.5 line-clamp-2 leading-relaxed font-medium">
                          {session.description || 'No description provided.'}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-3 border-t-2 border-[#3E007A]/10 text-xs font-bold text-[#3E007A]">
                        <div className="flex items-center space-x-1.5 bg-[#EFE6FF] p-2 rounded-xl border border-[#3E007A]/20">
                          <FiClock className="w-4 h-4 text-[#FF5A36]" />
                          <span>
                            {session.timer_mode === 'question'
                              ? `${session.duration_seconds || 30}s / Q`
                              : (session.duration_seconds && session.duration_seconds < 60
                                  ? `${session.duration_seconds}s`
                                  : `${session.duration_minutes || Math.ceil((session.duration_seconds || 600) / 60)} Mins`)}
                          </span>
                        </div>
                        <div className="flex items-center space-x-1.5 bg-[#EFE6FF] p-2 rounded-xl border border-[#3E007A]/20">
                          <FiHelpCircle className="w-4 h-4 text-[#7B00E8]" />
                          <span>{session.question_count || 0} Questions</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t-2 border-[#3E007A]/10 flex items-center gap-2.5">
                      {hasAttempted && attemptId ? (
                        <button
                          onClick={() => router.push(`/results/${attemptId}`)}
                          className="flex-1 py-2.5 px-4 rounded-full text-xs font-black text-[#3E007A] bg-[#26B4FF] hover:-translate-y-0.5 border-2 border-[#3E007A] shadow-[0_3px_0_#3E007A] transition-all flex items-center justify-center space-x-1.5"
                        >
                          <FiCheckCircle className="w-4 h-4" />
                          <span>View Results</span>
                        </button>
                      ) : (
                        <button
                          onClick={() => handleJoinQuiz(session.join_code)}
                          className="flex-1 py-2.5 px-4 rounded-full text-xs font-black text-[#3E007A] bg-[#CEFF1A] hover:-translate-y-0.5 active:translate-y-0 border-2 border-[#3E007A] shadow-[0_3px_0_#3E007A] transition-all flex items-center justify-center space-x-1.5"
                        >
                          <FiPlay className="w-3.5 h-3.5 stroke-[3]" />
                          <span>Start Quiz</span>
                        </button>
                      )}

                      <button
                        onClick={() => router.push(`/leaderboard/${sessionId}`)}
                        title="View Leaderboard"
                        className="w-10 h-10 rounded-full border-2 border-[#3E007A] bg-[#FFD600] text-[#3E007A] hover:-translate-y-0.5 shadow-[2px_2px_0_#3E007A] flex items-center justify-center transition-all flex-shrink-0"
                      >
                        <FiAward className="w-4 h-4 stroke-[2.5]" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default function StudentDashboardPage() {
  return (
    <ProtectedRoute requiredRole="student">
      <StudentDashboardContent />
    </ProtectedRoute>
  );
}
