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
    accent: "indigo",
    activeClass: "bg-indigo-600 text-white shadow-md shadow-indigo-200",
  },
  {
    id: "grid",
    icon: <Grid className="w-5 h-5" />,
    label: "CSS Grid",
    count: CHALLENGES_BY_CATEGORY.grid.length,
    accent: "purple",
    activeClass: "bg-purple-600 text-white shadow-md shadow-purple-200",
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
    let correct = 0;
    let total = 0;
    for (const key of ALL_LEVEL_KEYS) {
      const rec = levels[key];
      if (rec) {
        correct += rec.bestCorrect;
        total += rec.totalChallenges;
      }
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
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-purple-50 to-pink-50 py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">

        {/* Page header */}
        {/* <header className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-indigo-100 rounded-xl">
              <BookOpen className="w-6 h-6 text-indigo-600" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              CSS Layout Challenges
            </h1>
          </div>
          <p className="text-gray-600 max-w-xl">
            Look at the visual preview and pick the correct CSS property. Track your streak
            and master every layout concept.
          </p>

          <div className="mt-3 inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-1.5 shadow-sm">
            <Trophy size={14} className="text-amber-500" />
            <span className="text-sm text-gray-600">
              <span className="font-semibold text-gray-900">{TOTAL_CHALLENGES}</span> challenges across Flexbox &amp; Grid
            </span>
          </div>
        </header> */}


        <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              onClick={() => setMode("learn")}
              aria-pressed={mode === "learn"}
              className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-200 ${mode === "learn"
                ? "bg-indigo-100 text-indigo-800 border-l-4 border-indigo-600"
                : "hover:bg-gray-100 text-gray-700"
                }`}
            >
              <div className={`p-2 rounded-lg transition-colors ${mode === "learn"
                ? "bg-indigo-200" : "bg-gray-100"
                }`}>
                <GraduationCap size={14} />
              </div>
              <div className="text-left">
                <p className="font-semibold">Learn</p>
                <div className="text-xs text-gray-500">Read visual examples &amp; property references.</div>
              </div>
            </button>

            <button
              onClick={() => setMode("sandbox")}
              aria-pressed={mode === "sandbox"}
              className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-200 ${mode === "sandbox"
                ? "bg-indigo-100 text-indigo-800 border-l-4 border-indigo-600"
                : "hover:bg-gray-100 text-gray-700"
                }`}
            >
              <div className={`p-2 rounded-lg transition-colors ${mode === "sandbox"
                ? "bg-indigo-200" : "bg-gray-100"
                }`}>
                <FlaskConical size={14} />
              </div>
              <div className="text-left">
                <p className="font-semibold">Sandbox</p>
                <div className="text-xs text-gray-500">Experiment freely and see live CSS output.</div>
              </div>
            </button>

            <button
              onClick={() => setMode("challenge")}
              aria-pressed={mode === "challenge"}
              className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-200 ${mode === "challenge"
                ? "bg-indigo-100 text-indigo-800 border-l-4 border-indigo-600"
                : "hover:bg-gray-100 text-gray-700"
                }`}
            >
              <div className={`p-2 rounded-lg transition-colors ${mode === "challenge"
                ? "bg-indigo-200" : "bg-gray-100"
                }`}>
                <Trophy size={14} />
              </div>
              <div className="text-left">
                <p className="font-semibold">Challenge</p>
                <div className="text-xs text-gray-500">Test your skills from Beginner to Advanced.</div>
              </div>
            </button>
          </div>
        </div>

        {/* Mode switch */}
        {/*<div className="flex items-center gap-1 mb-6 bg-white border border-gray-200 rounded-xl p-1 shadow-sm w-fit flex-wrap">
          <button
            onClick={() => setMode("learn")}
            aria-pressed={mode === "learn"}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${mode === "learn"
              ? "bg-indigo-600 text-white shadow"
              : "text-gray-600 hover:text-gray-900"
              }`}
          >
            <GraduationCap size={14} />
            Learn
          </button>
          <button
            onClick={() => setMode("sandbox")}
            aria-pressed={mode === "sandbox"}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${mode === "sandbox"
              ? "bg-indigo-600 text-white shadow"
              : "text-gray-600 hover:text-gray-900"
              }`}
          >
            <FlaskConical size={14} />
            Sandbox
          </button>
          <button
            onClick={() => setMode("challenge")}
            aria-pressed={mode === "challenge"}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${mode === "challenge"
              ? "bg-indigo-600 text-white shadow"
              : "text-gray-600 hover:text-gray-900"
              }`}
          >
            <Trophy size={14} />
            Challenge
          </button>
        </div>*/}

        {/* Category tabs */}
        <nav aria-label="Layout category" className="flex gap-3 mb-6 flex-wrap">
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setCategory(tab.id)}
              aria-pressed={category === tab.id}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all ${category === tab.id
                ? tab.activeClass
                : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 shadow-sm"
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
        <main className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sm:p-8">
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
          <div className="mt-6 rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50 p-5 sm:p-6">
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="flex items-center gap-3 flex-1">
                <div className="w-11 h-11 bg-gray-200 rounded-xl flex items-center justify-center shrink-0">
                  <Lock className="w-5 h-5 text-gray-400" />
                </div>
                <div>
                  <p className="font-bold text-base text-gray-400 leading-tight">Your certificate is waiting</p>
                  <p className="text-gray-400 text-sm mt-0.5">
                    Complete all 6 challenge levels to unlock your personalized certificate
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1.5 shrink-0">
                <div className="flex items-center gap-1.5">
                  {ALL_LEVEL_KEYS.map((k) => (
                    <div
                      key={k}
                      className={`w-3 h-3 rounded-full ${completedCount >= ALL_LEVEL_KEYS.indexOf(k) + 1 ? "bg-indigo-400" : "bg-gray-200"}`}
                    />
                  ))}
                </div>
                <span className="text-xs text-gray-400">{completedCount}/{ALL_LEVEL_KEYS.length} levels completed</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-6 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-5 sm:p-6 text-white shadow-lg">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 bg-white/20 rounded-xl flex items-center justify-center shrink-0">
                  <Trophy className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-base leading-tight">You&apos;ve completed all challenges!</p>
                  <p className="text-indigo-100 text-sm mt-0.5">
                    {score
                      ? `${score.correct}/${score.total} correct across Flexbox & Grid`
                      : `All ${TOTAL_CHALLENGES} challenges — Flexbox & Grid, Beginner to Advanced`}
                  </p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-52">
                  <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-indigo-300 pointer-events-none" />
                  <input
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    placeholder="Your name on certificate"
                    maxLength={48}
                    className="w-full pl-8 pr-3 py-2.5 rounded-xl bg-white/20 placeholder-indigo-300 text-white text-sm focus:outline-none focus:ring-2 focus:ring-white/50"
                  />
                </div>
                <button
                  onClick={() => downloadCertificate({ name: userName.trim() || "CSS Developer", score })}
                  className="flex items-center justify-center gap-2 bg-white text-indigo-700 font-semibold px-5 py-2.5 rounded-xl hover:bg-indigo-50 transition-colors shadow-md whitespace-nowrap"
                >
                  <Download size={15} />
                  Download Certificate
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Footer note */}
        <p className="text-center text-xs text-gray-400 mt-6">
          Progress is saved locally in your browser.
        </p>
      </div>
    </div>
  );
};

export default LearningMode;
