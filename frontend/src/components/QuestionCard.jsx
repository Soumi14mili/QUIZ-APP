'use client';

import React from 'react';
import { FiClock, FiZap } from 'react-icons/fi';

const QuestionCard = ({
  question,
  selectedOption,
  onSelect,
  questionNumber,
  timerMode = 'quiz',
  timeLimitSeconds = 30,
}) => {
  if (!question) return null;

  const options = [
    { key: 'A', text: question.option_a },
    { key: 'B', text: question.option_b },
    { key: 'C', text: question.option_c },
    { key: 'D', text: question.option_d },
  ];

  const durationSec = question.time_limit_seconds || timeLimitSeconds || 30;

  return (
    <div className="bg-[#FFFDF5] text-[#3E007A] rounded-[2rem] p-6 sm:p-9 border-[3px] border-[#3E007A] shadow-[8px_8px_0_#3E007A] transition-all">
      {/* Header with question pill and timer mode pill */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-6 border-b-2 border-[#3E007A]/15">
        <div className="flex items-center space-x-2.5">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-black tracking-wide uppercase bg-[#CEFF1A] text-[#3E007A] border-2 border-[#3E007A] shadow-[2px_2px_0_#3E007A]">
            Question {questionNumber}
          </span>
          {timerMode === 'question' ? (
            <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-bold bg-[#FFD600] text-[#3E007A] border-2 border-[#3E007A]">
              <FiZap className="w-3.5 h-3.5 text-[#3E007A]" />
              <span>{durationSec}s limit</span>
            </span>
          ) : (
            <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-bold bg-[#EFE6FF] text-[#3E007A] border-2 border-[#3E007A]">
              <FiClock className="w-3.5 h-3.5 text-[#7B00E8]" />
              <span>Whole Quiz Timer</span>
            </span>
          )}
        </div>

        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-[#EFE6FF] text-[#3E007A] border border-[#3E007A]/25">
          Single Choice
        </span>
      </div>

      {/* Question Text */}
      <h3 className="font-bauen-logo text-xl sm:text-2xl text-[#3E007A] font-black leading-snug mb-8">
        {question.question_text}
      </h3>

      {/* Options List */}
      <div className="space-y-3.5">
        {options.map((opt) => {
          const isSelected = selectedOption === opt.key;
          return (
            <button
              key={opt.key}
              type="button"
              onClick={() => onSelect(opt.key)}
              className={`w-full group flex items-center text-left p-4 sm:p-5 rounded-2xl border-2 transition-all duration-150 ${
                isSelected
                  ? 'border-[#3E007A] bg-[#CEFF1A] text-[#3E007A] shadow-[4px_4px_0_#3E007A] -translate-y-0.5'
                  : 'border-[#3E007A]/25 bg-white hover:border-[#3E007A] text-[#3E007A] hover:shadow-[3px_3px_0_#3E007A]'
              }`}
            >
              {/* Option Key Badge */}
              <div
                className={`flex-shrink-0 w-9 h-9 rounded-xl border-2 flex items-center justify-center font-bauen-logo font-black text-sm mr-4 transition-all ${
                  isSelected
                    ? 'border-[#3E007A] bg-[#3E007A] text-[#CEFF1A]'
                    : 'border-[#3E007A] bg-[#EFE6FF] text-[#3E007A] group-hover:bg-[#CEFF1A]'
                }`}
              >
                {opt.key}
              </div>

              {/* Option Text */}
              <div className="flex-1 font-bold text-sm sm:text-base leading-snug">
                {opt.text}
              </div>

              {/* Radio Indicator */}
              <div className="ml-3 flex-shrink-0">
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                    isSelected ? 'border-[#3E007A] bg-white' : 'border-[#3E007A]/35'
                  }`}
                >
                  {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-[#3E007A]" />}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default QuestionCard;
