"use client";

import React, { useState } from "react";
import { Grid, StretchHorizontal, BookOpen, Trophy, FlaskConical } from "lucide-react";
import type { Category } from "@/data/challenges";
import { CHALLENGES_BY_CATEGORY, TOTAL_CHALLENGES } from "@/data/challenges";
import { ChallengeEngine } from "@/components/learning/ChallengeEngine";
import { FlexboxLearning } from "@/components/learning/FlexboxLearning";
import { GridLearning } from "@/components/learning/GridLearning";

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────

type Mode = "challenge" | "sandbox";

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

const LearningMode: React.FC = () => {
  const [category, setCategory] = useState<Category>("flexbox");
  const [mode, setMode] = useState<Mode>("challenge");

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Page header */}
        <header className="mb-8">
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

          {/* Global stats pill */}
          <div className="mt-3 inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-1.5 shadow-sm">
            <Trophy size={14} className="text-amber-500" />
            <span className="text-sm text-gray-600">
              <span className="font-semibold text-gray-900">{TOTAL_CHALLENGES}</span> challenges across Flexbox &amp; Grid
            </span>
          </div>
        </header>

        {/* Mode switch */}
        <div className="flex items-center gap-2 mb-6 bg-white border border-gray-200 rounded-xl p-1 shadow-sm w-fit">
          <button
            onClick={() => setMode("challenge")}
            aria-pressed={mode === "challenge"}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              mode === "challenge"
                ? "bg-indigo-600 text-white shadow"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            <Trophy size={14} />
            Challenges
          </button>
          <button
            onClick={() => setMode("sandbox")}
            aria-pressed={mode === "sandbox"}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              mode === "sandbox"
                ? "bg-indigo-600 text-white shadow"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            <FlaskConical size={14} />
            Sandbox
          </button>
        </div>

        {/* Category tabs */}
        <nav aria-label="Layout category" className="flex gap-3 mb-6 flex-wrap">
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setCategory(tab.id)}
              aria-pressed={category === tab.id}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all ${
                category === tab.id
                  ? tab.activeClass
                  : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 shadow-sm"
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
              <span
                className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                  category === tab.id ? "bg-white/20 text-white" : "bg-gray-100 text-gray-500"
                }`}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </nav>

        {/* Main content */}
        <main className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sm:p-8">
          {mode === "challenge" ? (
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

        {/* Footer note */}
        <p className="text-center text-xs text-gray-400 mt-6">
          Progress is saved locally in your browser.
        </p>
      </div>
    </div>
  );
};

export default LearningMode;
