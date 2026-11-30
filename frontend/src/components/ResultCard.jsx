'use client';

import React from 'react';
import { FiCheck, FiX, FiHelpCircle } from 'react-icons/fi';

const ResultCard = ({
  question,
  selectedOption,
  correctOption,
  isCorrect,
  questionNumber,
}) => {
  if (!question) return null;

  const options = [
    { key: 'A', text: question.option_a },
    { key: 'B', text: question.option_b },
    { key: 'C', text: question.option_c },
    { key: 'D', text: question.option_d },
  ];

  const wasAnswered = selectedOption !== null && selectedOption !== undefined;

  let cardBg = 'bg-[#FFFDF5]';
  if (isCorrect) {
    cardBg = 'bg-[#F6FFE0]';
  } else if (wasAnswered) {
    cardBg = 'bg-[#FFF2EE]';
  }

  return (
    <div className={`${cardBg} text-[#3E007A] rounded-[2rem] p-6 sm:p-8 border-[3px] border-[#3E007A] shadow-[6px_6px_0_#3E007A] transition-all`}>
      {/* Header with question number and status badge */}
      <div className="flex items-center justify-between pb-4 mb-5 border-b-2 border-[#3E007A]/15">
        <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider bg-white text-[#3E007A] border-2 border-[#3E007A] shadow-[2px_2px_0_#3E007A]">
          Question {questionNumber}
        </span>

        {isCorrect ? (
          <span className="inline-flex items-center space-x-1.5 px-3.5 py-1 rounded-full text-xs font-black bg-[#CEFF1A] text-[#3E007A] border-2 border-[#3E007A] shadow-[2px_2px_0_#3E007A]">
            <FiCheck className="w-4 h-4 stroke-[3]" />
            <span>Correct (+1)</span>
          </span>
        ) : wasAnswered ? (
          <span className="inline-flex items-center space-x-1.5 px-3.5 py-1 rounded-full text-xs font-black bg-[#FF5A36] text-[#FFFDF5] border-2 border-[#3E007A] shadow-[2px_2px_0_#3E007A]">
            <FiX className="w-4 h-4 stroke-[3]" />
            <span>Incorrect</span>
          </span>
        ) : (
          <span className="inline-flex items-center space-x-1.5 px-3.5 py-1 rounded-full text-xs font-black bg-[#FFD600] text-[#3E007A] border-2 border-[#3E007A] shadow-[2px_2px_0_#3E007A]">
            <FiHelpCircle className="w-4 h-4" />
            <span>Unanswered</span>
          </span>
        )}
      </div>

      {/* Question Text */}
      <h3 className="font-bauen-logo text-lg sm:text-xl text-[#3E007A] font-black leading-snug mb-6">
        {question.question_text}
      </h3>

      {/* Options List */}
      <div className="space-y-3">
        {options.map((opt) => {
          const isThisSelected = selectedOption === opt.key;
          const isThisCorrect = correctOption === opt.key;

          let optionStyle = 'border-[#3E007A]/20 bg-white text-[#3E007A]';
          let badgeLabel = null;
          let badgeStyle = '';
          let icon = null;

          if (isThisCorrect && isThisSelected) {
            optionStyle = 'border-2 border-[#3E007A] bg-[#CEFF1A] text-[#3E007A] shadow-[3px_3px_0_#3E007A] font-bold';
            badgeLabel = 'Your Answer (Correct)';
            badgeStyle = 'bg-[#3E007A] text-[#CEFF1A]';
            icon = <FiCheck className="w-4 h-4 text-[#3E007A] stroke-[3]" />;
          } else if (isThisCorrect && !isThisSelected) {
            optionStyle = 'border-2 border-[#3E007A] bg-[#CEFF1A]/75 text-[#3E007A] shadow-[3px_3px_0_#3E007A] font-bold';
            badgeLabel = 'Correct Answer';
            badgeStyle = 'bg-[#3E007A] text-[#CEFF1A]';
            icon = <FiCheck className="w-4 h-4 text-[#3E007A] stroke-[3]" />;
          } else if (isThisSelected && !isThisCorrect) {
            optionStyle = 'border-2 border-[#FF5A36] bg-[#FFE4DC] text-[#3E007A] shadow-[3px_3px_0_#FF5A36]';
            badgeLabel = 'Your Answer (Incorrect)';
            badgeStyle = 'bg-[#FF5A36] text-[#FFFDF5]';
            icon = <FiX className="w-4 h-4 text-[#FF5A36] stroke-[3]" />;
          }

          return (
            <div
              key={opt.key}
              className={`flex items-start justify-between p-4 rounded-xl border-2 transition-all ${optionStyle}`}
            >
              <div className="flex items-start space-x-3.5 flex-1 mr-3">
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center font-bauen-logo font-black text-xs flex-shrink-0 border-2 ${
                    isThisCorrect
                      ? 'border-[#3E007A] bg-[#3E007A] text-[#CEFF1A]'
                      : isThisSelected
                      ? 'border-[#FF5A36] bg-[#FF5A36] text-[#FFFDF5]'
                      : 'border-[#3E007A]/25 bg-[#EFE6FF] text-[#3E007A]'
                  }`}
                >
                  {opt.key}
                </div>
                <span className="text-sm sm:text-base font-semibold leading-snug pt-0.5">{opt.text}</span>
              </div>

              <div className="flex items-center space-x-2 flex-shrink-0">
                {badgeLabel && (
                  <span
                    className={`hidden sm:inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-black ${badgeStyle}`}
                  >
                    {badgeLabel}
                  </span>
                )}
                {icon}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ResultCard;
