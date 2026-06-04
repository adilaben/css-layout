"use client";

import React, { useState, useEffect } from "react";
import { Grid, StretchHorizontal, Trophy, FlaskConical, Download, GraduationCap, Lock, User } from "lucide-react";
import type { Category } from "@/data/challenges";
import { CHALLENGES_BY_CATEGORY, TOTAL_CHALLENGES } from "@/data/challenges";
import { ChallengeEngine } from "@/components/learning/ChallengeEngine";
import { FlexboxLearning } from "@/components/learning/FlexboxLearning";
import { GridLearning } from "@/components/learning/GridLearning";
import { FlexLearn } from "@/components/learning/FlexLearn";
import { GridLearn } from "@/components/learning/GridLearn";
import { downloadCertificate } from "@/utils/certificate";

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────

type Mode = "learn" | "challenge" | "sandbox";

interface CategoryTab {
  id: Category;
  icon: React.ReactNode;
  label: string;
  count: number;
  accent: string;
  activeClass: string;
}

// ─────────────────────────────────────────────
// Data
// ─────────────────────────────────────────────

const CATEGORY_TABS: CategoryTab[] = [
  {
    id: "flexbox",
    icon: <StretchHorizontal className="w-5 h-5" />,
    label: "Flexbox",
    count: CHALLENGES_BY_CATEGORY.flexbox.length,
    accent: "sky",
    activeClass: "bg-sky-500 text-white shadow-md shadow-sky-200 dark:shadow-sky-900/40",
  },
  {
    id: "grid",
    icon: <Grid className="w-5 h-5" />,
    label: "CSS Grid",
    count: CHALLENGES_BY_CATEGORY.grid.length,
    accent: "violet",
    activeClass: "bg-violet-600 text-white shadow-md shadow-violet-200 dark:shadow-violet-900/40",
  },
];

// ─────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────

const STORAGE_KEY = "css-master-v2";
const ALL_LEVEL_KEYS = [
  "flexbox-beginner",
  "flexbox-intermediate",
  "flexbox-advanced",
  "grid-beginner",
  "grid-intermediate",
  "grid-advanced",
] as const;

interface LevelRecord {
  bestCorrect: number;
  totalChallenges: number;
}

interface StoredProgress {
  levels?: Partial<Record<string, LevelRecord>>;
}

function readScore(): { correct: number; total: number } | undefined {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return undefined;
    const data = JSON.parse(raw) as StoredProgress;
    const levels = data?.levels ?? {};
    let correct = 0, total = 0;
    for (const key of ALL_LEVEL_KEYS) {
      const rec = levels[key];
      if (rec) { correct += rec.bestCorrect; total += rec.totalChallenges; }
    }
    return total > 0 ? { correct, total } : undefined;
  } catch {
    return undefined;
  }
}

const LearningMode: React.FC = () => {
  const [category, setCategory] = useState<Category>("flexbox");
  const [mode, setMode] = useState<Mode>("learn");
  const [allComplete, setAllComplete] = useState(false);
  const [completedCount, setCompletedCount] = useState(0);
  const [userName, setUserName] = useState("");
  const [score, setScore] = useState<{ correct: number; total: number } | undefined>();

  useEffect(() => {
    function check() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) { setCompletedCount(0); return; }
        const data = JSON.parse(raw) as StoredProgress;
        const levels = data?.levels ?? {};
        const done = ALL_LEVEL_KEYS.filter((k) => k in levels).length;
        setCompletedCount(done);
        setAllComplete(done === ALL_LEVEL_KEYS.length);
        setScore(readScore());
      } catch {
        // ignore
      }
    }
    check();
    window.addEventListener("storage", check);
    return () => window.removeEventListener("storage", check);
  }, []);

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50 dark:bg-slate-950 py-8 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Page header */}
        {/* <header className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-sky-100 dark:bg-sky-900/30 rounded-xl">
              <BookOpen className="w-6 h-6 text-sky-600 dark:text-sky-400" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              CSS Layout Challenges
            </h1>
          </div>
          <p className="text-slate-600 dark:text-slate-400 max-w-xl">
            Look at the visual preview and pick the correct CSS property. Track your streak
            and master every layout concept.
          </p>

          <div className="mt-3 inline-flex items-center gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full px-4 py-1.5 shadow-sm">
            <Trophy size={14} className="text-amber-500" />
            <span className="text-sm text-slate-600 dark:text-slate-400">
              <span className="font-semibold text-slate-900 dark:text-slate-100">{TOTAL_CHALLENGES}</span> challenges across Flexbox &amp; Grid
            </span>
          </div>
        </header> */}

        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-4 mb-6 transition-colors">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              onClick={() => setMode("learn")}
              aria-pressed={mode === "learn"}
              className={`flex items-center gap-3 p-3 rounded-xl border-l-4 transition-all duration-200 ${mode === "learn"
                ? "bg-sky-50 dark:bg-sky-950/30 border-sky-500 text-sky-800 dark:text-sky-200"
                : "border-transparent hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
                }`}
            >
              <div className={`p-2 rounded-lg transition-colors ${mode === "learn"
                ? "bg-sky-100 dark:bg-sky-900/50 text-sky-600 dark:text-sky-400"
                : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
                }`}>
                <GraduationCap size={14} />
              </div>
              <div className="text-left">
                <p className="font-semibold text-sm">Learn</p>
                <div className="text-xs text-gray-500">Read visual examples &amp; property references.</div>
              </div>
            </button>

            <button
              onClick={() => setMode("sandbox")}
              aria-pressed={mode === "sandbox"}
              className={`flex items-center gap-3 p-3 rounded-xl border-l-4 transition-all duration-200 ${mode === "sandbox"
                ? "bg-sky-50 dark:bg-sky-950/30 border-sky-500 text-sky-800 dark:text-sky-200"
                : "border-transparent hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
                }`}
            >
              <div className={`p-2 rounded-lg transition-colors ${mode === "sandbox"
                ? "bg-sky-100 dark:bg-sky-900/50 text-sky-600 dark:text-sky-400"
                : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
                }`}>
                <FlaskConical size={14} />
              </div>
              <div className="text-left">
                <p className="font-semibold text-sm">Sandbox</p>
                <div className="text-xs text-gray-500">Experiment freely and see live CSS output.</div>
              </div>
            </button>

            <button
              onClick={() => setMode("challenge")}
              aria-pressed={mode === "challenge"}
              className={`flex items-center gap-3 p-3 rounded-xl border-l-4 transition-all duration-200 ${mode === "challenge"
                ? "bg-sky-50 dark:bg-sky-950/30 border-sky-500 text-sky-800 dark:text-sky-200"
                : "border-transparent hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
                }`}
            >
              <div className={`p-2 rounded-lg transition-colors ${mode === "challenge"
                ? "bg-sky-100 dark:bg-sky-900/50 text-sky-600 dark:text-sky-400"
                : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
                }`}>
                <Trophy size={14} />
              </div>
              <div className="text-left">
                <p className="font-semibold text-sm">Challenge</p>
                <div className="text-xs text-gray-500">Test your skills from Beginner to Advanced.</div>
              </div>
            </button>
          </div>
        </div>

        {/* Mode switch */}
        {/*<div className="flex items-center gap-1 mb-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-1 shadow-sm w-fit flex-wrap">
          <button
            onClick={() => setMode("learn")}
            aria-pressed={mode === "learn"}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${mode === "learn"
                ? "bg-sky-500 text-white shadow"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
              }`}
          >
            <GraduationCap size={14} />
            Learn
          </button>
          <button
            onClick={() => setMode("sandbox")}
            aria-pressed={mode === "sandbox"}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${mode === "sandbox"
                ? "bg-sky-500 text-white shadow"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
              }`}
          >
            <FlaskConical size={14} />
            Sandbox
          </button>
          <button
            onClick={() => setMode("challenge")}
            aria-pressed={mode === "challenge"}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${mode === "challenge"
                ? "bg-sky-500 text-white shadow"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
              }`}
          >
            <Trophy size={14} />
            Challenge
          </button>
        </div> */}

        {/* Category tabs */}
        <nav aria-label="Layout category" className="flex gap-3 mb-6 flex-wrap">
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setCategory(tab.id)}
              aria-pressed={category === tab.id}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all ${category === tab.id
                ? tab.activeClass
                : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm"
                }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
              <span
                className={`text-xs font-bold px-2 py-0.5 rounded-full ${category === tab.id ? "bg-white/20 text-white" : "bg-gray-100 text-gray-500"
                  }`}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </nav>

        {/* Main content */}
        <main className="bg-white dark:bg-slate-900 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-800 p-6 sm:p-8">
          {mode === "learn" ? (
            <>
              {category === "flexbox" && <FlexLearn />}
              {category === "grid" && <GridLearn />}
            </>
          ) : mode === "challenge" ? (
            <ChallengeEngine
              key={category}
              category={category}
              onRequestCategoryChange={() =>
                setCategory((prev) => (prev === "flexbox" ? "grid" : "flexbox"))
              }
            />
          ) : (
            <>
              {category === "flexbox" && <FlexboxLearning />}
              {category === "grid" && <GridLearning />}
            </>
          )}
        </main>

        {/* Certificate section — always visible; locked until all 6 levels complete */}
        {!allComplete ? (
          <div className="mt-6 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-5 sm:p-6 transition-colors">
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="flex items-center gap-3 flex-1">
                <div className="w-11 h-11 bg-slate-200 dark:bg-slate-800 rounded-xl flex items-center justify-center shrink-0">
                  <Lock className="w-5 h-5 text-slate-400 dark:text-slate-500" />
                </div>
                <div>
                  <p className="font-bold text-base text-slate-400 dark:text-slate-500 leading-tight">Your certificate is waiting</p>
                  <p className="text-slate-400 dark:text-slate-500 text-sm mt-0.5">
                    Complete all 6 challenge levels to unlock your personalized certificate
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1.5 shrink-0">
                <div className="flex items-center gap-1.5">
                  {ALL_LEVEL_KEYS.map((k) => (
                    <div
                      key={k}
                      className={`w-3 h-3 rounded-full transition-colors ${completedCount >= ALL_LEVEL_KEYS.indexOf(k) + 1 ? "bg-sky-400" : "bg-slate-200 dark:bg-slate-700"}`}
                    />
                  ))}
                </div>
                <span className="text-xs text-slate-400 dark:text-slate-500">{completedCount}/{ALL_LEVEL_KEYS.length} levels completed</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-6 bg-gradient-to-r from-sky-500 to-cyan-500 rounded-2xl p-5 sm:p-6 text-white shadow-lg shadow-sky-500/20">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 bg-white/20 rounded-xl flex items-center justify-center shrink-0">
                  <Trophy className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-base leading-tight">You&apos;ve completed all challenges!</p>
                  <p className="text-sky-100 text-sm mt-0.5">
                    {score
                      ? `${score.correct}/${score.total} correct across Flexbox & Grid`
                      : `All ${TOTAL_CHALLENGES} challenges — Flexbox & Grid, Beginner to Advanced`}
                  </p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-52">
                  <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-sky-200 pointer-events-none" />
                  <input
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    placeholder="Your name on certificate"
                    maxLength={48}
                    className="w-full pl-8 pr-3 py-2.5 rounded-xl bg-white/20 placeholder-sky-200 text-white text-sm focus:outline-none focus:ring-2 focus:ring-white/50"
                  />
                </div>
                <button
                  onClick={() => downloadCertificate({ name: userName.trim() || "CSS Developer", score })}
                  className="flex items-center justify-center gap-2 bg-white text-sky-700 font-semibold px-5 py-2.5 rounded-xl hover:bg-sky-50 transition-colors shadow-md whitespace-nowrap"
                >
                  <Download size={15} />
                  Download Certificate
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Footer note */}
        <p className="text-center text-xs text-slate-400 dark:text-slate-600 mt-6">
          Progress is saved locally in your browser.
        </p>
      </div>
    </div>
  );
};

export default LearningMode;
