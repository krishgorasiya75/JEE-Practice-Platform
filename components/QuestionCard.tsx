"use client";

import { Question } from "@/data/questions";

interface QuestionCardProps {
  question: Question;
  index: number;
  selectedAnswer: string | null;
  onSelect: (answer: string) => void;
}

const OPTION_LABELS = ["A", "B", "C", "D"];

export default function QuestionCard({
  question,
  index,
  selectedAnswer,
  onSelect,
}: QuestionCardProps) {
  const isAnswered = selectedAnswer !== null;

  const getOptionStyle = (option: string) => {
    if (!isAnswered) {
      return "border-slate-700/60 bg-slate-800/40 hover:border-sky-500/50 hover:bg-sky-500/5 hover:text-white cursor-pointer";
    }
    if (option === question.answer) {
      return "border-emerald-500/60 bg-emerald-500/10 text-emerald-300 cursor-default";
    }
    if (option === selectedAnswer) {
      return "border-red-500/60 bg-red-500/10 text-red-300 cursor-default";
    }
    return "border-slate-700/30 bg-slate-800/20 text-slate-500 cursor-default opacity-50";
  };

  const getOptionLabelStyle = (option: string) => {
    if (!isAnswered) {
      return "bg-slate-700/60 text-slate-400 group-hover:bg-sky-500/20 group-hover:text-sky-400";
    }
    if (option === question.answer) {
      return "bg-emerald-500/20 text-emerald-400";
    }
    if (option === selectedAnswer) {
      return "bg-red-500/20 text-red-400";
    }
    return "bg-slate-700/30 text-slate-600";
  };

  const topicClass =
    question.topic.toLowerCase() === "physics"
      ? "topic-physics"
      : question.topic.toLowerCase() === "chemistry"
      ? "topic-chemistry"
      : "topic-mathematics";

  const diffClass =
    question.difficulty === "Easy"
      ? "diff-easy"
      : question.difficulty === "Medium"
      ? "diff-medium"
      : "diff-hard";

  const staggerClass = `stagger-${index + 1}`;

  return (
    <div
      className={`glass-card rounded-2xl border border-slate-700/50 overflow-hidden
        animate-fade-up opacity-0 ${staggerClass}
        hover:border-slate-600/50 transition-all duration-300 hover:shadow-lg hover:shadow-black/30`}
    >
      {/* Card header */}
      <div className="px-6 pt-5 pb-4 border-b border-slate-700/40">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            {/* Question number */}
            <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500/20 to-indigo-600/20 border border-sky-500/20 flex items-center justify-center text-sky-400 font-bold text-sm">
              {index + 1}
            </div>
            {/* Badges */}
            <div className="flex flex-wrap gap-1.5">
              <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${topicClass}`}>
                {question.topic}
              </span>
              <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${diffClass}`}>
                {question.difficulty}
              </span>
            </div>
          </div>

          {/* Status indicator */}
          {isAnswered && (
            <div
              className={`flex-shrink-0 flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full animate-bounce-in ${
                selectedAnswer === question.answer
                  ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                  : "bg-red-500/15 text-red-400 border border-red-500/30"
              }`}
            >
              {selectedAnswer === question.answer ? (
                <>
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Correct!
                </>
              ) : (
                <>
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                  Incorrect
                </>
              )}
            </div>
          )}
        </div>

        {/* Question text */}
        <p className="mt-4 text-slate-100 font-medium text-[15px] leading-relaxed">
          {question.question}
        </p>
      </div>

      {/* Options */}
      <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {question.options.map((option, i) => (
          <button
            key={option}
            disabled={isAnswered}
            onClick={() => onSelect(option)}
            className={`option-card group w-full text-left flex items-center gap-3 px-4 py-3 rounded-xl border text-sm font-medium transition-all duration-200 ${getOptionStyle(option)}`}
          >
            {/* Label */}
            <span
              className={`flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold transition-colors duration-200 ${getOptionLabelStyle(option)}`}
            >
              {OPTION_LABELS[i]}
            </span>

            {/* Option text */}
            <span className="flex-1">{option}</span>

            {/* Correct/Wrong icon */}
            {isAnswered && option === question.answer && (
              <svg className="w-4 h-4 text-emerald-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            )}
            {isAnswered && option === selectedAnswer && option !== question.answer && (
              <svg className="w-4 h-4 text-red-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
