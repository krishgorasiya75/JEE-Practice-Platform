"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { questions } from "@/data/questions";
import QuestionCard from "@/components/QuestionCard";

type Answers = Record<number, string>;

export default function DashboardPage() {
  const [answers, setAnswers] = useState<Answers>({});
  const [showResults, setShowResults] = useState(false);

  const handleSelect = useCallback((questionId: number, answer: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: answer }));
  }, []);

  const handleReset = () => {
    setAnswers({});
    setShowResults(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.filter(
    (q) => answers[q.id] === q.answer
  ).length;
  const progressPercent = Math.round((answeredCount / questions.length) * 100);
  const scorePercent =
    answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;

  const allAnswered = answeredCount === questions.length;

  return (
    <div className="min-h-screen animated-bg">
      {/* Topbar */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-surface/80 border-b border-slate-800/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center text-white text-sm font-bold shadow-lg shadow-sky-500/20">
              J
            </div>
            <span className="font-bold text-white text-base tracking-tight hidden sm:inline">
              JEE<span className="text-sky-400">Prep</span>
            </span>
          </Link>

          {/* Progress bar — center */}
          <div className="flex-1 max-w-xs hidden md:block">
            <div className="flex items-center justify-between text-xs text-slate-500 mb-1.5">
              <span>Progress</span>
              <span className="font-mono">{answeredCount}/{questions.length}</span>
            </div>
            <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky-500 to-indigo-500 transition-all duration-500 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Score + Reset */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Score pill */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700/60">
              <div className="flex items-center gap-1">
                <span className="text-emerald-400 text-xs font-bold">{correctCount}</span>
                <span className="text-slate-600 text-xs">/</span>
                <span className="text-slate-400 text-xs">{questions.length}</span>
              </div>
              <div className="w-px h-3 bg-slate-700" />
              <span className="text-sky-400 text-xs font-bold font-mono">
                {scorePercent}%
              </span>
            </div>

            <button
              onClick={handleReset}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-slate-400 hover:text-white text-xs font-semibold border border-slate-700/60 hover:border-slate-600 transition-all duration-200 hover:bg-white/5"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Reset
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Page header */}
        <div className="mb-8 animate-fade-up opacity-0 stagger-1">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Mock Practice Test
              </h1>
              <p className="text-slate-400 text-sm mt-1.5">
                Select the best answer for each question — results appear instantly
              </p>
            </div>

            {/* Topic filter badges */}
            <div className="flex flex-wrap gap-2">
              {["Physics", "Chemistry", "Mathematics"].map((t) => {
                const count = questions.filter((q) => q.topic === t).length;
                const answered = questions.filter(
                  (q) => q.topic === t && answers[q.id]
                ).length;
                return (
                  <div
                    key={t}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium border ${
                      t === "Physics"
                        ? "topic-physics"
                        : t === "Chemistry"
                        ? "topic-chemistry"
                        : "topic-mathematics"
                    }`}
                  >
                    {t}
                    <span className="font-mono opacity-70">
                      {answered}/{count}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile progress bar */}
          <div className="mt-5 md:hidden">
            <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
              <span>Progress</span>
              <span className="font-mono">{answeredCount}/{questions.length} answered</span>
            </div>
            <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky-500 to-indigo-500 transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3 mb-8 animate-fade-up opacity-0 stagger-2">
          <div className="glass-card rounded-xl p-4 text-center border border-slate-700/50">
            <div className="text-2xl font-extrabold text-white">{answeredCount}</div>
            <div className="text-slate-500 text-xs mt-0.5">Answered</div>
          </div>
          <div className="glass-card rounded-xl p-4 text-center border border-emerald-500/20">
            <div className="text-2xl font-extrabold text-emerald-400">{correctCount}</div>
            <div className="text-slate-500 text-xs mt-0.5">Correct</div>
          </div>
          <div className="glass-card rounded-xl p-4 text-center border border-red-500/20">
            <div className="text-2xl font-extrabold text-red-400">
              {answeredCount - correctCount}
            </div>
            <div className="text-slate-500 text-xs mt-0.5">Incorrect</div>
          </div>
        </div>

        {/* Questions list */}
        <div className="space-y-4">
          {questions.map((q, i) => (
            <QuestionCard
              key={q.id}
              question={q}
              index={i}
              selectedAnswer={answers[q.id] ?? null}
              onSelect={(answer) => handleSelect(q.id, answer)}
            />
          ))}
        </div>

        {/* Results panel — shown when all answered */}
        {allAnswered && (
          <div className="mt-10 animate-fade-up opacity-0 stagger-1">
            <div className="glass-card rounded-2xl border border-sky-500/20 overflow-hidden">
              {/* Header */}
              <div className="px-8 pt-8 pb-6 border-b border-slate-700/40 bg-gradient-to-br from-sky-500/5 to-indigo-600/5">
                <div className="flex flex-col sm:flex-row items-center gap-6">
                  {/* Score ring */}
                  <div className="relative flex-shrink-0">
                    <svg viewBox="0 0 100 100" className="w-24 h-24 -rotate-90">
                      <circle
                        cx="50" cy="50" r="40"
                        fill="none"
                        stroke="rgba(30,37,53,0.8)"
                        strokeWidth="8"
                      />
                      <circle
                        cx="50" cy="50" r="40"
                        fill="none"
                        stroke={scorePercent >= 70 ? "#10b981" : scorePercent >= 40 ? "#f59e0b" : "#ef4444"}
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={`${(scorePercent / 100) * 251} 251`}
                        className="score-ring transition-all duration-1000"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-xl font-extrabold text-white">{scorePercent}%</span>
                    </div>
                  </div>

                  <div className="text-center sm:text-left">
                    <h2 className="text-2xl font-extrabold text-white">
                      {scorePercent >= 70
                        ? "Excellent Work! 🎉"
                        : scorePercent >= 40
                        ? "Good Effort! 💪"
                        : "Keep Practicing! 📚"}
                    </h2>
                    <p className="text-slate-400 mt-1.5 text-sm">
                      You answered{" "}
                      <span className="text-emerald-400 font-bold">{correctCount}</span> out of{" "}
                      <span className="text-white font-bold">{questions.length}</span> questions
                      correctly
                    </p>
                    <div className="flex flex-wrap gap-3 mt-4 justify-center sm:justify-start">
                      {[
                        { label: "Physics", topic: "Physics" },
                        { label: "Chemistry", topic: "Chemistry" },
                        { label: "Maths", topic: "Mathematics" },
                      ].map(({ label, topic }) => {
                        const topicQs = questions.filter((q) => q.topic === topic);
                        const topicCorrect = topicQs.filter((q) => answers[q.id] === q.answer).length;
                        return (
                          <div key={topic} className="flex items-center gap-1.5 text-xs">
                            <span className={`w-2 h-2 rounded-full ${topic === "Physics" ? "bg-sky-400" : topic === "Chemistry" ? "bg-emerald-400" : "bg-violet-400"}`} />
                            <span className="text-slate-400">{label}:</span>
                            <span className="text-white font-bold">{topicCorrect}/{topicQs.length}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="px-8 py-5 flex flex-wrap gap-3 justify-center sm:justify-end">
                <button
                  onClick={handleReset}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-white font-semibold text-sm border border-slate-700 hover:border-slate-600 hover:bg-white/5 transition-all duration-200"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Try Again
                </button>
                <Link
                  href="/"
                  className="btn-glow flex items-center gap-2 px-6 py-2.5 rounded-xl text-white font-semibold text-sm"
                >
                  <span className="relative z-10">Back to Home</span>
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Floating "scroll to results" hint */}
        {!allAnswered && answeredCount > 0 && (
          <div className="mt-8 text-center animate-fade-in">
            <p className="text-slate-600 text-sm">
              {questions.length - answeredCount} question{questions.length - answeredCount !== 1 ? "s" : ""} remaining
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
