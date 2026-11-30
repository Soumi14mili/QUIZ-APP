'use client';

import React, { useState, useEffect } from 'react';
import { createQuizSession, updateQuizSession } from '../lib/supabase';
import { KawaiiCloud } from './Caricatures';
import { FiX, FiClock, FiCheck, FiZap } from 'react-icons/fi';
import toast from 'react-hot-toast';

const SessionForm = ({ isOpen, onClose, onSuccess, initialData = null }) => {
  const isEdit = Boolean(initialData && (initialData.id || initialData._id));

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [timerMode, setTimerMode] = useState('quiz');
  const [durationSeconds, setDurationSeconds] = useState(900);
  const [status, setStatus] = useState('draft');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title || '');
      setDescription(initialData.description || '');
      const mode = initialData.timer_mode || 'quiz';
      setTimerMode(mode);
      const secs = initialData.duration_seconds || (initialData.duration_minutes ? initialData.duration_minutes * 60 : (mode === 'question' ? 30 : 900));
      setDurationSeconds(secs);
      setStatus((initialData.status || 'draft').toLowerCase());
    } else {
      setTitle('');
      setDescription('');
      setTimerMode('quiz');
      setDurationSeconds(900);
      setStatus('draft');
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const formatSecondsHelper = (totalSec) => {
    const s = parseInt(totalSec, 10);
    if (isNaN(s) || s <= 0) return '0 seconds';
    if (s < 60) return `${s} second${s > 1 ? 's' : ''}`;
    const m = Math.floor(s / 60);
    const rem = s % 60;
    if (rem === 0) return `${m} minute${m > 1 ? 's' : ''} (${s}s)`;
    return `${m}m ${rem}s (${s}s)`;
  };

  const handleModeChange = (newMode) => {
    setTimerMode(newMode);
    if (newMode === 'question') {
      if (durationSeconds > 180) {
        setDurationSeconds(30);
      }
    } else {
      if (durationSeconds < 120) {
        setDurationSeconds(900);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      toast.error('Session title is required');
      return;
    }

    const secs = parseInt(durationSeconds, 10);
    if (isNaN(secs) || secs <= 0) {
      toast.error('Duration must be at least 1 second');
      return;
    }

    try {
      setLoading(true);
      const mins = Math.max(1, Math.ceil(secs / 60));
      const payload = {
        title: title.trim(),
        description: description.trim(),
        timer_mode: timerMode,
        duration_seconds: secs,
        duration_minutes: mins,
      };

      if (isEdit) {
        payload.status = status.toLowerCase();
        const sessionId = initialData.id || initialData._id;
        await updateQuizSession(sessionId, payload);
        toast.success('Session updated successfully');
      } else {
        await createQuizSession(payload);
        toast.success('New quiz session created');
      }

      onSuccess?.();
      onClose();
    } catch (err) {
      console.error('Save session error:', err);
      const msg = err.message || err.response?.data?.message || err.response?.data?.error || 'Failed to save session';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const quizPresets = [
    { label: '60s (1m)', val: 60 },
    { label: '120s (2m)', val: 120 },
    { label: '300s (5m)', val: 300 },
    { label: '600s (10m)', val: 600 },
    { label: '900s (15m)', val: 900 },
    { label: '1800s (30m)', val: 1800 },
  ];

  const questionPresets = [
    { label: '15s', val: 15 },
    { label: '30s', val: 30 },
    { label: '45s', val: 45 },
    { label: '60s', val: 60 },
    { label: '90s', val: 90 },
    { label: '120s', val: 120 },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#24004A]/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative bg-[#FFFDF5] rounded-[2.25rem] max-w-lg w-full p-6 sm:p-8 border-[4px] border-[#3E007A] shadow-[12px_12px_0_#CEFF1A] text-[#3E007A]">
        <div className="absolute -top-10 -left-4 pointer-events-none z-20">
          <KawaiiCloud variant="professor" className="w-20 h-16" />
        </div>

        <div className="flex items-center justify-between pb-5 border-b-2 border-[#3E007A]/15">
          <div>
            <span className="inline-block px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-[#CEFF1A] text-[#3E007A] border-2 border-[#3E007A] mb-2 shadow-[2px_2px_0_#3E007A]">
              Instructor Session
            </span>
            <h3 className="font-bauen-logo text-2xl font-black text-[#3E007A]">
              {isEdit ? 'Edit Quiz Session' : 'Create New Session'}
            </h3>
            <p className="text-xs font-medium text-[#5A3D82] mt-1">
              {isEdit ? 'Update session parameters and timer settings' : 'Configure details & timing options for the upcoming quiz'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full border-2 border-[#3E007A] bg-white text-[#3E007A] hover:bg-[#CEFF1A] flex items-center justify-center transition-all shadow-[2px_2px_0_#3E007A]"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-black uppercase tracking-wider text-[#3E007A] mb-2" htmlFor="title">
              Session Title *
            </label>
            <input
              id="title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. AWS Solutions Architect Associate Quiz"
              className="w-full px-4 py-3 rounded-xl border-2 border-[#3E007A] bg-white text-[#3E007A] font-semibold placeholder-[#3E007A]/40 focus:outline-none focus:ring-2 focus:ring-[#7B00E8] transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-black uppercase tracking-wider text-[#3E007A] mb-2" htmlFor="description">
              Description
            </label>
            <textarea
              id="description"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief overview of topics covered, difficulty level, rules..."
              className="w-full px-4 py-3 rounded-xl border-2 border-[#3E007A] bg-white text-[#3E007A] font-semibold placeholder-[#3E007A]/40 focus:outline-none focus:ring-2 focus:ring-[#7B00E8] transition-all resize-none"
            />
          </div>

          <div className="p-3.5 rounded-2xl bg-[#EFE6FF] border-2 border-[#3E007A] shadow-[3px_3px_0_#3E007A] space-y-3">
            <label className="block text-xs font-black uppercase tracking-wider text-[#3E007A]">
              Timing Mode *
            </label>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => handleModeChange('quiz')}
                className={`p-3 rounded-xl border-2 text-left transition-all ${
                  timerMode === 'quiz'
                    ? 'border-[#3E007A] bg-[#CEFF1A] text-[#3E007A] font-black shadow-[3px_3px_0_#3E007A]'
                    : 'border-[#3E007A]/25 bg-white text-[#5A3D82] hover:border-[#3E007A]'
                }`}
              >
                <div className="flex items-center space-x-1.5 mb-1">
                  <FiClock className="w-3.5 h-3.5" />
                  <span className="text-xs font-black">Whole Quiz</span>
                </div>
                <p className="text-[10px] leading-tight opacity-85 font-medium">
                  One total countdown for all questions combined.
                </p>
              </button>

              <button
                type="button"
                onClick={() => handleModeChange('question')}
                className={`p-3 rounded-xl border-2 text-left transition-all ${
                  timerMode === 'question'
                    ? 'border-[#3E007A] bg-[#FFD600] text-[#3E007A] font-black shadow-[3px_3px_0_#3E007A]'
                    : 'border-[#3E007A]/25 bg-white text-[#5A3D82] hover:border-[#3E007A]'
                }`}
              >
                <div className="flex items-center space-x-1.5 mb-1">
                  <FiZap className="w-3.5 h-3.5" />
                  <span className="text-xs font-black">Each Question</span>
                </div>
                <p className="text-[10px] leading-tight opacity-85 font-medium">
                  Individual timer resets per question. Auto-advances!
                </p>
              </button>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-black uppercase tracking-wider text-[#3E007A]" htmlFor="duration">
                {timerMode === 'quiz' ? 'Total Quiz Duration (in Seconds) *' : 'Per-Question Duration (in Seconds) *'}
              </label>
              <span className="text-xs font-black font-mono text-[#7B00E8]">
                {formatSecondsHelper(durationSeconds)}
              </span>
            </div>

            <div className="relative">
              <input
                id="duration"
                type="number"
                min="5"
                max="86400"
                required
                value={durationSeconds}
                onChange={(e) => setDurationSeconds(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl border-2 border-[#3E007A] bg-white text-[#3E007A] font-bold focus:outline-none focus:ring-2 focus:ring-[#7B00E8] transition-all"
                placeholder={timerMode === 'quiz' ? 'e.g. 900 for 15 min' : 'e.g. 30 seconds'}
              />
              <FiClock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7B00E8]" />
            </div>

            <div className="flex flex-wrap items-center gap-1.5 mt-2">
              <span className="text-[10px] uppercase font-black text-[#5A3D82] mr-1">Presets:</span>
              {(timerMode === 'quiz' ? quizPresets : questionPresets).map((preset) => (
                <button
                  key={preset.val}
                  type="button"
                  onClick={() => setDurationSeconds(preset.val)}
                  className={`text-[11px] font-black px-2.5 py-1 rounded-lg border transition-all ${
                    parseInt(durationSeconds, 10) === preset.val
                      ? 'bg-[#3E007A] text-[#CEFF1A] border-[#3E007A]'
                      : 'bg-white text-[#3E007A] border-[#3E007A]/30 hover:bg-[#CEFF1A]'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
            <p className="text-[11px] text-[#5A3D82] mt-1 font-medium">
              {timerMode === 'quiz'
                ? 'Countdown starts immediately when a student begins and spans the entire quiz.'
                : 'Each question starts its own countdown and auto-advances to the next question on 00:00.'}
            </p>
          </div>

          {isEdit && (
            <div>
              <label className="block text-xs font-black uppercase tracking-wider text-[#3E007A] mb-2" htmlFor="status">
                Session Status
              </label>
              <select
                id="status"
                value={status.toLowerCase()}
                onChange={(e) => setStatus(e.target.value.toLowerCase())}
                className="w-full px-4 py-3 rounded-xl border-2 border-[#3E007A] bg-white text-[#3E007A] font-bold focus:outline-none focus:ring-2 focus:ring-[#7B00E8] transition-all cursor-pointer"
              >
                <option value="draft">Draft (Only Admin can see & edit)</option>
                <option value="live">Live (Open for student joins)</option>
                <option value="ended">Ended (Submissions closed, results visible)</option>
              </select>
            </div>
          )}

          <div className="flex items-center justify-end space-x-3 pt-4 border-t-2 border-[#3E007A]/15">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="px-5 py-2.5 rounded-full border-2 border-[#3E007A] bg-white text-[#3E007A] font-black text-sm hover:bg-[#EFE6FF] transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center space-x-2 px-6 py-2.5 rounded-full bg-[#CEFF1A] text-[#3E007A] font-black text-sm border-2 border-[#3E007A] shadow-[0_4px_0_#3E007A] hover:-translate-y-0.5 active:translate-y-0 transition-all disabled:opacity-50"
            >
              {loading ? (
                <span>Saving...</span>
              ) : (
                <>
                  <FiCheck className="w-4 h-4 stroke-[3]" />
                  <span>{isEdit ? 'Update Session' : 'Create Session'}</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SessionForm;
