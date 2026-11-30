'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getAdminSessions, updateQuizSession, deleteQuizSession, getSessionLeaderboard } from '../../../lib/supabase';
import ProtectedRoute from '../../../components/ProtectedRoute';
import SessionForm from '../../../components/SessionForm';
import LoadingSpinner from '../../../components/LoadingSpinner';
import {
  KawaiiCloud,
  KawaiiServerRack,
  KawaiiS3Cup,
  StarSparkle,
} from '../../../components/Caricatures';
import {
  FiPlus,
  FiEdit,
  FiTrash2,
  FiHelpCircle,
  FiUsers,
  FiAward,
  FiDownload,
  FiSearch,
  FiLayers,
  FiCheckCircle,
  FiShare2,
} from 'react-icons/fi';
import toast from 'react-hot-toast';

function AdminDashboardContent() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSessionForEdit, setSelectedSessionForEdit] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [filterStatus, setFilterStatus] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const router = useRouter();

  const fetchSessions = async () => {
    try {
      setLoading(true);
      const list = await getAdminSessions();
      setSessions(list || []);
    } catch (err) {
      console.error('Failed to load admin sessions:', err);
      toast.error('Failed to load sessions');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Are you sure you want to delete session "${title}"? This cannot be undone.`)) {
      return;
    }

    try {
      await deleteQuizSession(id);
      toast.success('Session deleted successfully');
      setSessions((prev) => prev.filter((s) => (s.id || s._id) !== id));
    } catch (err) {
      console.error('Failed to delete session:', err);
      toast.error('Failed to delete session');
    }
  };

  const handleStatusChange = async (session, newStatus) => {
    const sessionId = session.id || session._id;
    const normalized = newStatus.toLowerCase();
    try {
      await updateQuizSession(sessionId, {
        status: normalized,
      });
      toast.success(`Session status changed to ${normalized}`);
      setSessions((prev) =>
        prev.map((s) => ((s.id || s._id) === sessionId ? { ...s, status: normalized } : s))
      );
    } catch (err) {
      console.error('Failed to update status:', err);
      const msg = err.message || 'Failed to update session status';
      toast.error(msg);
    }
  };

  const handleExportCSV = async (sessionId, sessionTitle) => {
    try {
      toast.loading('Preparing CSV export...', { id: 'export-csv' });
      const data = await getSessionLeaderboard(sessionId);
      const rows = data.leaderboard || [];

      const csvContent = [
        ['Rank', 'Student Name', 'Score', 'Total Questions', 'Time Taken (s)'].join(','),
        ...rows.map((r) => [
          r.rank,
          `"${(r.student_name || '').replace(/"/g, '""')}"`,
          r.score,
          r.total_questions || '',
          (r.time_taken_ms ? (r.time_taken_ms / 1000).toFixed(1) : '0'),
        ].join(',')),
      ].join('\r\n');

      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `session-${sessionTitle || sessionId}-export.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      toast.success('CSV downloaded successfully', { id: 'export-csv' });
    } catch (err) {
      console.error('Export error:', err);
      toast.error('Failed to export CSV report', { id: 'export-csv' });
    }
  };

  const filteredSessions = sessions.filter((s) => {
    const matchesFilter = filterStatus === 'All' || s.status?.toLowerCase() === filterStatus.toLowerCase();
    const matchesSearch =
      s.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.join_code?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const liveCount = sessions.filter((s) => s.status?.toLowerCase() === 'live').length;
  const draftCount = sessions.filter((s) => s.status?.toLowerCase() === 'draft').length;
  const totalParticipants = sessions.reduce((acc, curr) => acc + (curr.participant_count || 0), 0);

  return (
    <div className="min-h-screen bg-[#7B00E8] text-[#FFFDF5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
        {/* 1. TOP HERO BANNER */}
        <div className="relative rounded-[2.5rem] bg-[#FFFDF5] text-[#3E007A] p-6 sm:p-8 border-[4px] border-[#3E007A] shadow-[10px_10px_0_#CEFF1A] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 overflow-hidden">
          <div className="absolute -right-4 -bottom-6 opacity-15 pointer-events-none select-none">
            <KawaiiServerRack className="w-40 h-48" />
          </div>

          <div className="flex items-center gap-5 z-10">
            <div className="flex-shrink-0">
              <KawaiiCloud variant="professor" className="w-24 h-20 sm:w-28 sm:h-22" />
            </div>

            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-block px-3.5 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-[#CEFF1A] text-[#3E007A] border-2 border-[#3E007A] shadow-[2px_2px_0_#3E007A]">
                  Instructor Console
                </span>
                <span className="text-xs font-black text-[#7B00E8] flex items-center gap-1">
                  <StarSparkle className="w-3.5 h-3.5 text-[#FFD600]" />
                  <span>Live Arena</span>
                </span>
              </div>
              <h1 className="font-bauen-logo text-3xl sm:text-4xl font-black text-[#3E007A] tracking-tight">
                Session &amp; Question Manager
              </h1>
              <p className="text-sm font-medium text-[#5A3D82] mt-1 max-w-xl">
                Author and orchestrate live quiz arenas, manage question pools, and inspect real-time student rankings.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-shrink-0 z-10">
            <button
              onClick={() => {
                setSelectedSessionForEdit(null);
                setIsFormOpen(true);
              }}
              className="inline-flex items-center space-x-2 px-6 py-3 rounded-full font-black text-xs uppercase tracking-wider text-[#3E007A] bg-[#CEFF1A] hover:-translate-y-0.5 active:translate-y-0 border-[3px] border-[#3E007A] shadow-[0_4px_0_#3E007A] transition-all"
            >
              <FiPlus className="w-4 h-4 stroke-[3]" />
              <span>Create New Session</span>
            </button>
          </div>
        </div>

        {/* 2. METRICS ROW */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="relative bg-[#FFFDF5] text-[#3E007A] rounded-[2rem] p-6 border-[3px] border-[#3E007A] shadow-[6px_6px_0_#3E007A] flex items-center justify-between overflow-hidden group">
            <div className="absolute -right-2 -bottom-2 opacity-20 group-hover:opacity-35 transition-opacity pointer-events-none">
              <KawaiiServerRack className="w-16 h-20" />
            </div>

            <div className="z-10">
              <p className="text-[11px] font-black uppercase tracking-wider text-[#5A3D82]">Total Sessions</p>
              <p className="font-bauen text-3xl sm:text-4xl text-[#3E007A] mt-1">{sessions.length}</p>
              <p className="text-xs text-[#5A3D82] mt-1 font-bold">{draftCount} in draft</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-[#EFE6FF] border-2 border-[#3E007A] text-[#7B00E8] flex items-center justify-center shadow-[2px_2px_0_#3E007A] z-10">
              <FiLayers className="w-6 h-6" />
            </div>
          </div>

          <div className="relative bg-[#CEFF1A] rounded-[2rem] p-6 border-[3px] border-[#3E007A] shadow-[6px_6px_0_#3E007A] text-[#3E007A] flex items-center justify-between overflow-hidden group">
            <div className="absolute right-12 -top-2 opacity-30 group-hover:opacity-55 transition-opacity pointer-events-none">
              <KawaiiCloud className="w-18 h-12" />
            </div>

            <div className="z-10">
              <p className="text-[11px] font-black uppercase tracking-wider opacity-80">Live Now</p>
              <p className="font-bauen text-3xl sm:text-4xl mt-1">{liveCount}</p>
              <p className="text-xs font-bold opacity-80 mt-1">Accepting answers</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-[#FFFDF5] border-2 border-[#3E007A] text-[#3E007A] flex items-center justify-center shadow-[2px_2px_0_#3E007A] z-10">
              <FiCheckCircle className="w-6 h-6 text-[#7B00E8]" />
            </div>
          </div>

          <div className="relative bg-[#FFD600] rounded-[2rem] p-6 border-[3px] border-[#3E007A] shadow-[6px_6px_0_#3E007A] text-[#3E007A] flex items-center justify-between overflow-hidden group">
            <div className="absolute right-14 -bottom-1 opacity-25 group-hover:opacity-50 transition-opacity pointer-events-none">
              <KawaiiS3Cup className="w-14 h-18" />
            </div>

            <div className="z-10">
              <p className="text-[11px] font-black uppercase tracking-wider opacity-80">Total Submissions</p>
              <p className="font-bauen text-3xl sm:text-4xl mt-1">{totalParticipants}</p>
              <p className="text-xs font-bold opacity-80 mt-1">Across all cohorts</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-[#FFFDF5] border-2 border-[#3E007A] text-[#3E007A] flex items-center justify-center shadow-[2px_2px_0_#3E007A] z-10">
              <FiUsers className="w-6 h-6 text-[#3E007A]" />
            </div>
          </div>
        </div>

        {/* 3. CONTROLS & SEARCH */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#FFFDF5] text-[#3E007A] p-4 rounded-2xl border-[3px] border-[#3E007A] shadow-[6px_6px_0_#3E007A]">
          <div className="relative w-full sm:w-80">
            <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5A3D82]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title or code..."
              className="w-full pl-9 pr-4 py-2 rounded-xl border-2 border-[#3E007A] bg-white text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#7B00E8] text-[#3E007A] placeholder-[#3E007A]/45 transition-all"
            />
          </div>

          <div className="flex items-center space-x-1.5 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
            {['All', 'Live', 'Draft', 'Ended'].map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-4 py-1.5 rounded-full text-xs font-black transition-all border-2 flex-shrink-0 ${
                  filterStatus === status
                    ? 'bg-[#CEFF1A] text-[#3E007A] border-[#3E007A] shadow-[2px_2px_0_#3E007A]'
                    : 'bg-white text-[#3E007A] border-[#3E007A]/30 hover:bg-[#EFE6FF]'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* 4. SESSIONS GRID / EMPTY STATE */}
        {loading ? (
          <div className="py-20 bg-[#5A00B8] rounded-[2rem] border-[3px] border-[#3E007A] shadow-[8px_8px_0_#3E007A] flex flex-col items-center justify-center space-y-4">
            <KawaiiCloud className="w-24 h-16" />
            <LoadingSpinner message="Scanning sessions repository..." />
          </div>
        ) : filteredSessions.length === 0 ? (
          <div className="text-center py-16 px-6 bg-[#5A00B8] rounded-[2rem] border-[3px] border-[#3E007A] shadow-[8px_8px_0_#3E007A] space-y-6">
            <div className="flex items-center justify-center gap-6">
              <KawaiiCloud variant="professor" className="w-28 h-20" />
              <KawaiiServerRack className="w-16 h-22" />
            </div>

            <div className="max-w-md mx-auto space-y-2">
              <h3 className="font-bauen-logo text-2xl font-black text-[#FFFDF5]">
                {searchQuery || filterStatus !== 'All' ? 'No matching sessions' : 'Ready to launch your first quiz?'}
              </h3>
              <p className="text-xs sm:text-sm text-[#FFFDF5]/80 leading-relaxed font-medium">
                {searchQuery || filterStatus !== 'All'
                  ? 'No quiz sessions matched your search or status filter. Try clearing filters.'
                  : 'Welcome, Quiz Master! Create a quiz session, add questions, set the countdown timer, and watch your students climb the live leaderboard!'}
              </p>
            </div>

            {!searchQuery && filterStatus === 'All' && (
              <button
                onClick={() => {
                  setSelectedSessionForEdit(null);
                  setIsFormOpen(true);
                }}
                className="inline-flex items-center space-x-2 px-7 py-3 rounded-full text-xs font-black text-[#3E007A] bg-[#CEFF1A] border-2 border-[#3E007A] shadow-[0_4px_0_#3E007A] hover:-translate-y-0.5 active:translate-y-0 transition-all"
              >
                <FiPlus className="w-4 h-4 stroke-[3]" />
                <span>Create Your First Session</span>
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSessions.map((session) => {
              const sessionId = session.id || session._id;
              const curStatus = (session.status || 'draft').toLowerCase();
              const statusColor =
                curStatus === 'live'
                  ? 'bg-[#CEFF1A] text-[#3E007A] border-[#3E007A]'
                  : curStatus === 'draft'
                  ? 'bg-[#FFD600] text-[#3E007A] border-[#3E007A]'
                  : 'bg-[#EFE6FF] text-[#3E007A] border-[#3E007A]';

              return (
                <div
                  key={sessionId}
                  className="group relative bg-[#FFFDF5] text-[#3E007A] rounded-[2rem] p-6 border-[3px] border-[#3E007A] shadow-[6px_6px_0_#3E007A] hover:shadow-[10px_10px_0_#CEFF1A] hover:-translate-y-1 transition-all flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <select
                        value={curStatus}
                        onChange={(e) => handleStatusChange(session, e.target.value)}
                        className={`text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full border-2 cursor-pointer focus:outline-none transition-all ${statusColor}`}
                      >
                        <option value="draft">Draft</option>
                        <option value="live">Live</option>
                        <option value="ended">Ended</option>
                      </select>

                      {session.join_code && (
                        <button
                          onClick={() => {
                            navigator.clipboard?.writeText(session.join_code);
                            toast.success(`Copied join code: ${session.join_code}`);
                          }}
                          title="Click to copy join code"
                          className="inline-flex items-center space-x-1.5 text-xs font-mono font-black px-2.5 py-1 rounded-lg bg-[#EFE6FF] hover:bg-[#CEFF1A] text-[#3E007A] border-2 border-[#3E007A] transition-colors"
                        >
                          <span>{session.join_code}</span>
                          <FiShare2 className="w-3 h-3 text-[#7B00E8]" />
                        </button>
                      )}
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bauen-logo text-xl font-black text-[#3E007A] line-clamp-1">
                          {session.title}
                        </h3>
                        {curStatus === 'live' && (
                          <span className="flex-shrink-0 animate-pulse" title="Live session">
                            <StarSparkle className="w-4 h-4 text-[#FF5A36]" />
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#5A3D82] mt-1 line-clamp-2 leading-relaxed font-medium">
                        {session.description || 'No description provided.'}
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-2 pt-3 border-t-2 border-[#3E007A]/10 text-xs text-[#3E007A]">
                      <div className="flex flex-col items-center bg-[#EFE6FF] p-2 rounded-xl border border-[#3E007A]/20">
                        <span className="text-[10px] uppercase font-black text-[#5A3D82]">
                          {session.timer_mode === 'question' ? 'Per-Q Timer' : 'Duration'}
                        </span>
                        <span className="font-bauen-logo font-black text-sm text-[#3E007A] mt-0.5">
                          {session.timer_mode === 'question'
                            ? `${session.duration_seconds || 30}s / Q`
                            : (session.duration_seconds && session.duration_seconds < 60
                                ? `${session.duration_seconds}s`
                                : `${session.duration_minutes || Math.ceil((session.duration_seconds || 900) / 60)}m`)}
                        </span>
                      </div>
                      <div className="flex flex-col items-center bg-[#EFE6FF] p-2 rounded-xl border border-[#3E007A]/20">
                        <span className="text-[10px] uppercase font-black text-[#5A3D82]">Questions</span>
                        <span className="font-bauen-logo font-black text-sm text-[#3E007A] mt-0.5">{session.question_count || 0}</span>
                      </div>
                      <div className="flex flex-col items-center bg-[#EFE6FF] p-2 rounded-xl border border-[#3E007A]/20">
                        <span className="text-[10px] uppercase font-black text-[#5A3D82]">Students</span>
                        <span className="font-bauen-logo font-black text-sm text-[#3E007A] mt-0.5">{session.participant_count || 0}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t-2 border-[#3E007A]/10 space-y-2">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => router.push(`/admin/sessions/${sessionId}/questions`)}
                        className="flex-1 py-2 px-3 rounded-full text-xs font-black text-[#FFFDF5] bg-[#3E007A] hover:-translate-y-0.5 border-2 border-[#3E007A] shadow-[0_3px_0_#210045] transition-all flex items-center justify-center space-x-1.5"
                      >
                        <FiHelpCircle className="w-3.5 h-3.5" />
                        <span>Manage Questions</span>
                      </button>

                      <button
                        onClick={() => router.push(`/leaderboard/${sessionId}`)}
                        title="View Leaderboard"
                        className="w-9 h-9 rounded-full border-2 border-[#3E007A] bg-[#FFD600] text-[#3E007A] hover:-translate-y-0.5 shadow-[2px_2px_0_#3E007A] flex items-center justify-center transition-all flex-shrink-0"
                      >
                        <FiAward className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => handleExportCSV(sessionId, session.title)}
                        title="Export CSV Report"
                        className="w-9 h-9 rounded-full border-2 border-[#3E007A] bg-[#CEFF1A] text-[#3E007A] hover:-translate-y-0.5 shadow-[2px_2px_0_#3E007A] flex items-center justify-center transition-all flex-shrink-0"
                      >
                        <FiDownload className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setSelectedSessionForEdit(session);
                          setIsFormOpen(true);
                        }}
                        className="flex-1 py-1.5 px-3 rounded-full text-xs font-black text-[#3E007A] bg-white hover:bg-[#EFE6FF] border-2 border-[#3E007A] shadow-[1px_1px_0_#3E007A] transition-all flex items-center justify-center space-x-1"
                      >
                        <FiEdit className="w-3 h-3" />
                        <span>Edit</span>
                      </button>

                      <button
                        onClick={() => handleDelete(sessionId, session.title)}
                        className="flex-1 py-1.5 px-3 rounded-full text-xs font-black text-[#FF5A36] bg-[#FFE4DC] hover:bg-[#FF5A36] hover:text-[#FFFDF5] border-2 border-[#FF5A36] shadow-[1px_1px_0_#FF5A36] transition-all flex items-center justify-center space-x-1"
                      >
                        <FiTrash2 className="w-3 h-3" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <SessionForm
          isOpen={isFormOpen}
          initialData={selectedSessionForEdit}
          onClose={() => setIsFormOpen(false)}
          onSuccess={fetchSessions}
        />
      </div>
    </div>
  );
}

export default function AdminDashboardPage() {
  return (
    <ProtectedRoute requiredRole="admin">
      <AdminDashboardContent />
    </ProtectedRoute>
  );
}
