'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { supabase, getSessionQuestions, addQuestion, updateQuestion, deleteQuestion, updateQuizSession } from '../../../../../lib/supabase';
import ProtectedRoute from '../../../../../components/ProtectedRoute';
import LoadingSpinner from '../../../../../components/LoadingSpinner';
import {
  KawaiiCloud,
  KawaiiServerRack,
} from '../../../../../components/Caricatures';
import {
  FiArrowLeft,
  FiArrowUp,
  FiArrowDown,
  FiPlus,
  FiEdit,
  FiTrash2,
  FiCheck,
  FiX,
  FiClock,
  FiZap,
} from 'react-icons/fi';
import toast from 'react-hot-toast';

function QuestionManagerContent() {
  const params = useParams();
  const sessionId = params?.id;
  const router = useRouter();

  const [session, setSession] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState(null);
  const [formLoading, setFormLoading] = useState(false);

  const [questionText, setQuestionText] = useState('');
  const [optionA, setOptionA] = useState('');
  const [optionB, setOptionB] = useState('');
  const [optionC, setOptionC] = useState('');
  const [optionD, setOptionD] = useState('');
  const [correctOption, setCorrectOption] = useState('A');

  const [timingChoice, setTimingChoice] = useState('quiz');
  const [questionDurationSeconds, setQuestionDurationSeconds] = useState(30);
  const [wholeQuizDurationSeconds, setWholeQuizDurationSeconds] = useState(900);
  const [updatingSessionTiming, setUpdatingSessionTiming] = useState(false);

  const formatSecondsHelper = (totalSec) => {
    const s = parseInt(totalSec, 10);
    if (isNaN(s) || s <= 0) return '0 seconds';
    if (s < 60) return `${s} second${s > 1 ? 's' : ''}`;
    const m = Math.floor(s / 60);
    const rem = s % 60;
    if (rem === 0) return `${m} min${m > 1 ? 's' : ''} (${s}s)`;
    return `${m}m ${rem}s (${s}s)`;
  };

  const fetchSessionAndQuestions = async () => {
    if (!sessionId) return;
    try {
      setLoading(true);
      const [{ data: sessionData, error: sErr }, qList] = await Promise.all([
        supabase.from('quiz_sessions').select('*').eq('id', sessionId).single(),
        getSessionQuestions(sessionId),
      ]);

      if (sErr) throw sErr;

      const durSec = sessionData?.duration_seconds || (sessionData?.duration_minutes ? sessionData.duration_minutes * 60 : 900);
      const enrichedSession = {
        ...sessionData,
        duration_seconds: durSec,
        timer_mode: sessionData?.timer_mode || 'quiz',
      };

      setSession(enrichedSession);
      setWholeQuizDurationSeconds(durSec);
      setQuestions(qList || []);
    } catch (err) {
      console.error('Failed to load questions:', err);
      toast.error('Failed to load session details and questions');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSessionAndQuestions();
  }, [sessionId]);

  const openAddModal = () => {
    setEditingQuestion(null);
    setQuestionText('');
    setOptionA('');
    setOptionB('');
    setOptionC('');
    setOptionD('');
    setCorrectOption('A');

    const mode = session?.timer_mode || 'quiz';
    setTimingChoice(mode);
    setQuestionDurationSeconds(mode === 'question' ? (session?.duration_seconds || 30) : 30);
    setWholeQuizDurationSeconds(session?.duration_seconds || 900);
    setIsModalOpen(true);
  };

  const openEditModal = (q) => {
    setEditingQuestion(q);
    setQuestionText(q.question_text || '');
    setOptionA(q.option_a || '');
    setOptionB(q.option_b || '');
    setOptionC(q.option_c || '');
    setOptionD(q.option_d || '');
    setCorrectOption(q.correct_option || 'A');

    const mode = session?.timer_mode || 'quiz';
    setTimingChoice(mode);
    setQuestionDurationSeconds(q.time_limit_seconds || 30);
    setWholeQuizDurationSeconds(session?.duration_seconds || 900);
    setIsModalOpen(true);
  };

  const handleDelete = async (questionId) => {
    if (!window.confirm('Are you sure you want to delete this question?')) return;
    try {
      await deleteQuestion(questionId);
      setQuestions((prev) => prev.filter((q) => (q.id || q._id) !== questionId));
      toast.success('Question deleted successfully');
    } catch (err) {
      console.error('Delete error:', err);
      toast.error('Failed to delete question');
    }
  };

  const handleMoveQuestion = async (idx, direction) => {
    const newQuestions = [...questions];
    const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (targetIdx < 0 || targetIdx >= newQuestions.length) return;

    const qA = newQuestions[idx];
    const qB = newQuestions[targetIdx];
    const orderA = qA.sort_order ?? idx;
    const orderB = qB.sort_order ?? targetIdx;

    try {
      await Promise.all([
        updateQuestion(qA.id || qA._id, { sort_order: orderB }),
        updateQuestion(qB.id || qB._id, { sort_order: orderA }),
      ]);

      newQuestions[idx] = { ...qA, sort_order: orderB };
      newQuestions[targetIdx] = { ...qB, sort_order: orderA };
      newQuestions.sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));
      setQuestions(newQuestions);
      toast.success('Question order updated');
    } catch (err) {
      console.error('Reorder error:', err);
      toast.error('Failed to reorder question');
    }
  };

  const handleToggleSessionMode = async (newMode) => {
    if (!sessionId) return;
    try {
      setUpdatingSessionTiming(true);
      const defaultSecs = newMode === 'question' ? 30 : 900;
      await updateQuizSession(sessionId, {
        timer_mode: newMode,
        duration_seconds: defaultSecs,
      });

      setSession((prev) => ({
        ...prev,
        timer_mode: newMode,
        duration_seconds: defaultSecs,
      }));
      setWholeQuizDurationSeconds(defaultSecs);
      toast.success(`Session timing set to ${newMode === 'question' ? 'Each Question' : 'Whole Quiz'}`);
    } catch (err) {
      console.error('Failed to update session mode:', err);
      toast.error('Failed to update session timing mode');
    } finally {
      setUpdatingSessionTiming(false);
    }
  };

  const handleSubmitQuestion = async (e) => {
    e.preventDefault();

    if (!questionText.trim()) {
      toast.error('Question prompt cannot be empty');
      return;
    }
    if (!optionA.trim() || !optionB.trim() || !optionC.trim() || !optionD.trim()) {
      toast.error('All 4 answer options are required');
      return;
    }

    const qSecs = parseInt(questionDurationSeconds, 10);
    if (timingChoice === 'question' && (isNaN(qSecs) || qSecs <= 0)) {
      toast.error('Question duration must be a positive number of seconds');
      return;
    }

    const payload = {
      session_id: sessionId,
      question_text: questionText.trim(),
      option_a: optionA.trim(),
      option_b: optionB.trim(),
      option_c: optionC.trim(),
      option_d: optionD.trim(),
      correct_option: correctOption,
      time_limit_seconds: qSecs || 30,
    };

    try {
      setFormLoading(true);

      if (timingChoice !== session?.timer_mode) {
        const syncSecs = timingChoice === 'quiz' ? wholeQuizDurationSeconds : qSecs;
        await updateQuizSession(sessionId, {
          timer_mode: timingChoice,
          duration_seconds: syncSecs,
        });
        setSession((prev) => ({
          ...prev,
          timer_mode: timingChoice,
          duration_seconds: syncSecs,
        }));
      }

      if (editingQuestion) {
        const qId = editingQuestion.id || editingQuestion._id;
        const updated = await updateQuestion(qId, payload);
        setQuestions((prev) =>
          prev.map((q) => ((q.id || q._id) === qId ? { ...q, ...payload, ...updated } : q))
        );
        toast.success('Question updated successfully');
      } else {
        const created = await addQuestion(sessionId, payload);
        setQuestions((prev) => [...prev, created]);
        toast.success('Question added successfully');
      }

      setIsModalOpen(false);
    } catch (err) {
      console.error('Save question error:', err);
      const msg = err.message || err.response?.data?.message || err.response?.data?.error || 'Failed to save question';
      toast.error(msg);
    } finally {
      setFormLoading(false);
    }
  };

  const questionPresets = [15, 30, 45, 60, 90, 120];
  const quizPresets = [60, 120, 300, 600, 900, 1800];

  return (
    <div className="min-h-screen bg-[#7B00E8] text-[#FFFDF5]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
        {/* Navigation & Header */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push('/admin/dashboard')}
              className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full text-xs font-black text-[#FFFDF5] bg-[#5A00B8] hover:text-[#CEFF1A] border-2 border-[#3E007A] shadow-[0_3px_0_#3E007A] transition-all"
            >
              <FiArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Console</span>
            </button>
          </div>

          <div className="relative rounded-[2rem] bg-[#FFFDF5] text-[#3E007A] p-6 sm:p-7 border-[3px] border-[#3E007A] shadow-[8px_8px_0_#CEFF1A] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 overflow-hidden">
            <div className="flex items-center gap-4 z-10">
              <KawaiiCloud variant="professor" className="w-20 h-16 sm:w-24 sm:h-18 flex-shrink-0" />
              <div>
                <div className="flex items-center space-x-3">
                  <h1 className="font-bauen-logo text-2xl sm:text-3xl font-black text-[#3E007A] tracking-tight">
                    {session?.title || 'Session Questions'}
                  </h1>
                  {session?.status && (
                    <span
                      className={`text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full border-2 border-[#3E007A] ${
                        session.status === 'live' || session.status === 'Live'
                          ? 'bg-[#CEFF1A] text-[#3E007A]'
                          : 'bg-[#FFD600] text-[#3E007A]'
                      }`}
                    >
                      {session.status}
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm font-semibold text-[#5A3D82] mt-1.5">
                  {questions.length} total questions configured for this quiz session
                </p>
              </div>
            </div>

            <button
              onClick={openAddModal}
              className="inline-flex items-center space-x-2 px-6 py-2.5 rounded-full font-black text-xs uppercase tracking-wider text-[#3E007A] bg-[#CEFF1A] hover:-translate-y-0.5 active:translate-y-0 border-2 border-[#3E007A] shadow-[0_4px_0_#3E007A] transition-all flex-shrink-0 z-10"
            >
              <FiPlus className="w-4 h-4 stroke-[3]" />
              <span>Add Question</span>
            </button>
          </div>
        </div>

        {/* TIMING CONFIGURATION BANNER */}
        <div className="p-5 rounded-[2rem] bg-[#FFFDF5] text-[#3E007A] border-[3px] border-[#3E007A] shadow-[6px_6px_0_#3E007A] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center space-x-3.5">
            <div className={`w-11 h-11 rounded-2xl flex items-center justify-center border-2 border-[#3E007A] shadow-[2px_2px_0_#3E007A] ${
              session?.timer_mode === 'question'
                ? 'bg-[#FFD600] text-[#3E007A]'
                : 'bg-[#CEFF1A] text-[#3E007A]'
            }`}>
              {session?.timer_mode === 'question' ? (
                <FiZap className="w-5 h-5 stroke-[2.5]" />
              ) : (
                <FiClock className="w-5 h-5 stroke-[2.5]" />
              )}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-wider text-[#5A3D82]">
                  Current Session Timing Mode
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase bg-[#3E007A] text-[#CEFF1A]">
                  {session?.timer_mode === 'question' ? 'Each Question Timer' : 'Whole Quiz Timer'}
                </span>
              </div>
              <p className="text-sm font-black text-[#3E007A] mt-0.5">
                {session?.timer_mode === 'question'
                  ? `Each question counts down in seconds (default: ${session?.duration_seconds || 30}s)`
                  : `Total quiz countdown: ${session?.duration_seconds || 900} seconds (${formatSecondsHelper(session?.duration_seconds || 900)})`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto">
            <button
              type="button"
              disabled={updatingSessionTiming}
              onClick={() => handleToggleSessionMode(session?.timer_mode === 'question' ? 'quiz' : 'question')}
              className="flex-1 md:flex-initial inline-flex items-center justify-center space-x-1.5 px-4 py-2 rounded-full text-xs font-black border-2 border-[#3E007A] bg-[#EFE6FF] text-[#3E007A] hover:bg-[#CEFF1A] shadow-[2px_2px_0_#3E007A] transition-all"
            >
              <span>Switch to {session?.timer_mode === 'question' ? 'Whole Quiz' : 'Each Question'} Mode</span>
            </button>
          </div>
        </div>

        {/* Questions list */}
        {loading ? (
          <div className="py-16 bg-[#5A00B8] rounded-[2rem] border-[3px] border-[#3E007A] shadow-[6px_6px_0_#3E007A] flex flex-col items-center justify-center space-y-4">
            <KawaiiCloud className="w-20 h-14" />
            <LoadingSpinner message="Loading question bank..." />
          </div>
        ) : questions.length === 0 ? (
          <div className="text-center py-16 px-6 bg-[#5A00B8] rounded-[2rem] border-[3px] border-[#3E007A] shadow-[8px_8px_0_#3E007A] space-y-6">
            <div className="flex items-center justify-center gap-5">
              <KawaiiCloud className="w-24 h-16" />
              <KawaiiServerRack className="w-14 h-18" />
            </div>
            <div className="max-w-md mx-auto space-y-2">
              <h3 className="font-bauen-logo text-xl sm:text-2xl font-black text-[#FFFDF5]">No questions added yet</h3>
              <p className="text-xs sm:text-sm text-[#FFFDF5]/80 leading-relaxed font-medium">
                Build your multiple-choice questions with 4 options, designated correct answer, and custom timing options in seconds.
              </p>
            </div>
            <button
              onClick={openAddModal}
              className="inline-flex items-center space-x-2 px-6 py-2.5 rounded-full text-xs font-black text-[#3E007A] bg-[#CEFF1A] border-2 border-[#3E007A] shadow-[0_4px_0_#3E007A] transition-all"
            >
              <FiPlus className="w-4 h-4 stroke-[3]" />
              <span>Add First Question</span>
            </button>
          </div>
        ) : (
          <div className="space-y-5">
            {questions.map((q, idx) => {
              const qId = q.id || q._id;
              const options = [
                { key: 'A', text: q.option_a },
                { key: 'B', text: q.option_b },
                { key: 'C', text: q.option_c },
                { key: 'D', text: q.option_d },
              ];
              const qSeconds = q.time_limit_seconds || 30;

              return (
                <div
                  key={qId || idx}
                  className="bg-[#FFFDF5] text-[#3E007A] rounded-[2rem] p-6 sm:p-7 border-[3px] border-[#3E007A] shadow-[6px_6px_0_#3E007A] hover:shadow-[8px_8px_0_#CEFF1A] transition-all space-y-4"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start space-x-3.5">
                      <span className="w-8 h-8 rounded-xl bg-[#CEFF1A] border-2 border-[#3E007A] text-[#3E007A] text-xs font-black font-bauen-logo flex items-center justify-center flex-shrink-0 mt-0.5 shadow-[2px_2px_0_#3E007A]">
                        {idx + 1}
                      </span>
                      <div className="space-y-1.5">
                        <h3 className="font-bauen-logo text-base sm:text-lg font-black text-[#3E007A] leading-snug">
                          {q.question_text}
                        </h3>

                        <div className="flex items-center gap-2">
                          {session?.timer_mode === 'question' ? (
                            <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[11px] font-black bg-[#FFD600] text-[#3E007A] border border-[#3E007A]">
                              <FiZap className="w-3 h-3" />
                              <span>{qSeconds}s question timer</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[11px] font-black bg-[#EFE6FF] text-[#3E007A] border border-[#3E007A]/30">
                              <FiClock className="w-3 h-3 text-[#7B00E8]" />
                              <span>Whole Quiz Timer ({session?.duration_seconds || 900}s)</span>
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 flex-shrink-0">
                      <button
                        onClick={() => handleMoveQuestion(idx, 'up')}
                        disabled={idx === 0}
                        className="w-9 h-9 rounded-full border-2 border-[#3E007A] bg-white text-[#3E007A] hover:bg-[#CEFF1A] shadow-[2px_2px_0_#3E007A] flex items-center justify-center transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                        title="Move question up"
                      >
                        <FiArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleMoveQuestion(idx, 'down')}
                        disabled={idx === questions.length - 1}
                        className="w-9 h-9 rounded-full border-2 border-[#3E007A] bg-white text-[#3E007A] hover:bg-[#CEFF1A] shadow-[2px_2px_0_#3E007A] flex items-center justify-center transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                        title="Move question down"
                      >
                        <FiArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => openEditModal(q)}
                        className="w-9 h-9 rounded-full border-2 border-[#3E007A] bg-white text-[#3E007A] hover:bg-[#EFE6FF] shadow-[2px_2px_0_#3E007A] flex items-center justify-center transition-all"
                        title="Edit question"
                      >
                        <FiEdit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(qId)}
                        className="w-9 h-9 rounded-full border-2 border-[#FF5A36] bg-[#FFE4DC] text-[#FF5A36] hover:bg-[#FF5A36] hover:text-[#FFFDF5] shadow-[2px_2px_0_#FF5A36] flex items-center justify-center transition-all"
                        title="Delete question"
                      >
                        <FiTrash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                    {options.map((opt) => {
                      const isCorrect = q.correct_option === opt.key;
                      return (
                        <div
                          key={opt.key}
                          className={`flex items-center p-3 rounded-xl border-2 text-xs sm:text-sm transition-all ${
                            isCorrect
                              ? 'bg-[#CEFF1A] border-[#3E007A] text-[#3E007A] font-black shadow-[2px_2px_0_#3E007A]'
                              : 'bg-white border-[#3E007A]/20 text-[#3E007A] font-semibold'
                          }`}
                        >
                          <span
                            className={`w-6 h-6 rounded-lg font-black text-xs flex items-center justify-center mr-2.5 flex-shrink-0 border ${
                              isCorrect
                                ? 'bg-[#3E007A] text-[#CEFF1A] border-[#3E007A]'
                                : 'bg-[#EFE6FF] text-[#3E007A] border-[#3E007A]/30'
                            }`}
                          >
                            {opt.key}
                          </span>
                          <span className="flex-1 truncate">{opt.text}</span>
                          {isCorrect && (
                            <span className="ml-2 text-xs font-black text-[#3E007A] flex items-center space-x-1 flex-shrink-0">
                              <FiCheck className="w-3.5 h-3.5 stroke-[3]" />
                              <span>Correct</span>
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Add / Edit Question Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-[#24004A]/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="relative bg-[#FFFDF5] rounded-[2.25rem] max-w-xl w-full p-6 sm:p-8 border-[4px] border-[#3E007A] shadow-[12px_12px_0_#CEFF1A] text-[#3E007A]">
              <div className="absolute -top-10 -left-3 pointer-events-none z-20">
                <KawaiiCloud variant="professor" className="w-20 h-16" />
              </div>

              <div className="flex items-center justify-between pb-4 border-b-2 border-[#3E007A]/15">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-[#CEFF1A] text-[#3E007A] border-2 border-[#3E007A] mb-2 shadow-[2px_2px_0_#3E007A]">
                    Question Builder
                  </span>
                  <h3 className="font-bauen-logo text-2xl font-black text-[#3E007A]">
                    {editingQuestion ? 'Edit Question' : 'Add New Question'}
                  </h3>
                </div>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="w-10 h-10 rounded-full border-2 border-[#3E007A] bg-white text-[#3E007A] hover:bg-[#CEFF1A] flex items-center justify-center transition-all shadow-[2px_2px_0_#3E007A]"
                >
                  <FiX className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmitQuestion} className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs font-black uppercase tracking-wider text-[#3E007A] mb-2" htmlFor="q-text">
                    Question Text *
                  </label>
                  <textarea
                    id="q-text"
                    rows={3}
                    required
                    value={questionText}
                    onChange={(e) => setQuestionText(e.target.value)}
                    placeholder="Enter the question prompt here..."
                    className="w-full px-4 py-3 rounded-xl border-2 border-[#3E007A] bg-white text-[#3E007A] font-semibold placeholder-[#3E007A]/40 focus:outline-none focus:ring-2 focus:ring-[#7B00E8] transition-all resize-none text-sm"
                  />
                </div>

                <div className="space-y-3">
                  <label className="block text-xs font-black uppercase tracking-wider text-[#3E007A]">
                    Answer Options &amp; Correct Choice *
                  </label>
                  <p className="text-xs text-[#5A3D82] -mt-1.5 mb-2 font-medium">
                    Fill in all 4 options, and click the letter badge to designate the correct answer.
                  </p>

                  {[
                    { key: 'A', value: optionA, setter: setOptionA },
                    { key: 'B', value: optionB, setter: setOptionB },
                    { key: 'C', value: optionC, setter: setOptionC },
                    { key: 'D', value: optionD, setter: setOptionD },
                  ].map(({ key, value, setter }) => (
                    <div key={key} className="flex items-center space-x-3">
                      <label
                        className={`flex items-center justify-center w-9 h-9 rounded-xl font-bauen-logo font-black text-xs cursor-pointer border-2 transition-all ${
                          correctOption === key
                            ? 'bg-[#3E007A] border-[#3E007A] text-[#CEFF1A] shadow-[2px_2px_0_#7B00E8]'
                            : 'bg-white border-[#3E007A] text-[#3E007A] hover:bg-[#CEFF1A]'
                        }`}
                        title={`Mark ${key} as correct answer`}
                      >
                        <input
                          type="radio"
                          name="correct_option"
                          value={key}
                          checked={correctOption === key}
                          onChange={() => setCorrectOption(key)}
                          className="sr-only"
                        />
                        {key}
                      </label>

                      <input
                        type="text"
                        required
                        value={value}
                        onChange={(e) => setter(e.target.value)}
                        placeholder={`Option ${key} text`}
                        className={`flex-1 px-4 py-2.5 rounded-xl border-2 text-xs sm:text-sm font-semibold transition-all ${
                          correctOption === key
                            ? 'border-[#3E007A] bg-[#F4FFCC] text-[#3E007A] font-black'
                            : 'border-[#3E007A]/35 bg-white text-[#3E007A]'
                        }`}
                      />
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t-2 border-[#3E007A]/15 space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-black uppercase tracking-wider text-[#3E007A]">
                      Question Timing Mode *
                    </label>
                    <span className="text-xs font-black font-mono text-[#7B00E8]">
                      {timingChoice === 'question'
                        ? formatSecondsHelper(questionDurationSeconds)
                        : formatSecondsHelper(wholeQuizDurationSeconds)}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setTimingChoice('quiz')}
                      className={`p-3 rounded-xl border-2 text-left transition-all ${
                        timingChoice === 'quiz'
                          ? 'border-[#3E007A] bg-[#CEFF1A] text-[#3E007A] font-black shadow-[3px_3px_0_#3E007A]'
                          : 'border-[#3E007A]/25 bg-white text-[#5A3D82] hover:border-[#3E007A]'
                      }`}
                    >
                      <div className="flex items-center space-x-1.5 mb-1">
                        <FiClock className="w-3.5 h-3.5" />
                        <span className="text-xs font-black">Whole Quiz Timer</span>
                      </div>
                      <p className="text-[10px] leading-tight opacity-85 font-medium">
                        Spans entire quiz session ({wholeQuizDurationSeconds}s total).
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setTimingChoice('question')}
                      className={`p-3 rounded-xl border-2 text-left transition-all ${
                        timingChoice === 'question'
                          ? 'border-[#3E007A] bg-[#FFD600] text-[#3E007A] font-black shadow-[3px_3px_0_#3E007A]'
                          : 'border-[#3E007A]/25 bg-white text-[#5A3D82] hover:border-[#3E007A]'
                      }`}
                    >
                      <div className="flex items-center space-x-1.5 mb-1">
                        <FiZap className="w-3.5 h-3.5" />
                        <span className="text-xs font-black">Each Question Timer</span>
                      </div>
                      <p className="text-[10px] leading-tight opacity-85 font-medium">
                        Independent timer per question in seconds.
                      </p>
                    </button>
                  </div>

                  {timingChoice === 'question' ? (
                    <div className="p-3 bg-[#EFE6FF] rounded-xl border-2 border-[#3E007A]/25 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-[#3E007A]">
                          Question Duration (Seconds):
                        </span>
                        <div className="w-32 relative">
                          <input
                            type="number"
                            min="5"
                            max="3600"
                            required
                            value={questionDurationSeconds}
                            onChange={(e) => setQuestionDurationSeconds(e.target.value)}
                            className="w-full px-3 py-1.5 rounded-lg border-2 border-[#3E007A] bg-white text-xs font-black text-[#3E007A] text-right focus:outline-none"
                          />
                          <span className="absolute right-7 top-1/2 -translate-y-1/2 text-xs font-bold text-[#5A3D82]">
                            sec
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        <span className="text-[10px] font-black text-[#5A3D82] mr-1">Presets:</span>
                        {questionPresets.map((val) => (
                          <button
                            key={val}
                            type="button"
                            onClick={() => setQuestionDurationSeconds(val)}
                            className={`text-[11px] font-black px-2 py-0.5 rounded-md border transition-all ${
                              parseInt(questionDurationSeconds, 10) === val
                                ? 'bg-[#3E007A] text-[#CEFF1A] border-[#3E007A]'
                                : 'bg-white text-[#3E007A] border-[#3E007A]/30'
                            }`}
                          >
                            {val}s
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="p-3 bg-[#EFE6FF] rounded-xl border-2 border-[#3E007A]/25 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-[#3E007A]">
                          Whole Quiz Duration (Seconds):
                        </span>
                        <div className="w-32 relative">
                          <input
                            type="number"
                            min="30"
                            max="86400"
                            required
                            value={wholeQuizDurationSeconds}
                            onChange={(e) => setWholeQuizDurationSeconds(e.target.value)}
                            className="w-full px-3 py-1.5 rounded-lg border-2 border-[#3E007A] bg-white text-xs font-black text-[#3E007A] text-right focus:outline-none"
                          />
                          <span className="absolute right-7 top-1/2 -translate-y-1/2 text-xs font-bold text-[#5A3D82]">
                            sec
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        <span className="text-[10px] font-black text-[#5A3D82] mr-1">Presets:</span>
                        {quizPresets.map((val) => (
                          <button
                            key={val}
                            type="button"
                            onClick={() => setWholeQuizDurationSeconds(val)}
                            className={`text-[11px] font-black px-2 py-0.5 rounded-md border transition-all ${
                              parseInt(wholeQuizDurationSeconds, 10) === val
                                ? 'bg-[#3E007A] text-[#CEFF1A] border-[#3E007A]'
                                : 'bg-white text-[#3E007A] border-[#3E007A]/30'
                            }`}
                          >
                            {val}s
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t-2 border-[#3E007A]/15 flex items-center justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    disabled={formLoading}
                    className="px-5 py-2.5 rounded-full border-2 border-[#3E007A] bg-white text-[#3E007A] font-black text-xs hover:bg-[#EFE6FF] transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={formLoading}
                    className="inline-flex items-center space-x-2 px-6 py-2.5 rounded-full bg-[#CEFF1A] text-[#3E007A] font-black text-xs border-2 border-[#3E007A] shadow-[0_4px_0_#3E007A] hover:-translate-y-0.5 active:translate-y-0 transition-all disabled:opacity-60"
                  >
                    {formLoading ? (
                      <div className="w-4 h-4 border-2 border-[#3E007A] border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <FiCheck className="w-4 h-4 stroke-[3]" />
                        <span>{editingQuestion ? 'Update Question' : 'Save Question'}</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function QuestionManagerPage() {
  return (
    <ProtectedRoute requiredRole="admin">
      <QuestionManagerContent />
    </ProtectedRoute>
  );
}
