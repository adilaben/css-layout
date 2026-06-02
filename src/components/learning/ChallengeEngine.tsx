"use client";

import React, { useState, useCallback, useEffect } from "react";
import {
  CheckCircle,
  XCircle,
  ChevronRight,
  Trophy,
  Zap,
  RotateCcw,
  Star,
  Share2,
  Copy,
  Check,
  Play,
  Trash2,
  ChevronLeft,
  Award,
} from "lucide-react";
import type { Challenge, Category, Difficulty } from "@/data/challenges";
import { DIFFICULTIES, getChallengesByLevel } from "@/data/challenges";

// Inline SVGs for social icons that lucide deprecated/removed
const XIcon = () => (
  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

// ─────────────────────────────────────────────
// Constants & config
// ─────────────────────────────────────────────

const STORAGE_KEY = "css-master-v2";

/** Unique key per level: "flexbox-beginner", "grid-advanced", etc. */
type LevelKey = `${Category}-${Difficulty}`;
const levelKey = (c: Category, d: Difficulty): LevelKey => `${c}-${d}`;

const DIFFICULTY_CONFIG: Record<
  Difficulty,
  { label: string; emoji: string; border: string; bg: string; text: string; badge: string }
> = {
  beginner: {
    label: "Beginner",
    emoji: "🟢",
    border: "border-green-300",
    bg: "bg-green-50",
    text: "text-green-700",
    badge: "bg-green-500",
  },
  intermediate: {
    label: "Intermediate",
    emoji: "🟡",
    border: "border-amber-300",
    bg: "bg-amber-50",
    text: "text-amber-700",
    badge: "bg-amber-500",
  },
  advanced: {
    label: "Advanced",
    emoji: "🔴",
    border: "border-red-300",
    bg: "bg-red-50",
    text: "text-red-700",
    badge: "bg-red-500",
  },
};

const CATEGORY_COLORS: Record<
  Category,
  { bg: string; badgeClass: string; badgeText: string }
> = {
  flexbox: {
    bg: "from-sky-50 to-cyan-50 dark:from-sky-950/20 dark:to-cyan-950/20",
    badgeClass: "bg-sky-500",
    badgeText: "text-sky-600 dark:text-sky-400",
  },
  grid: {
    bg: "from-violet-50 to-purple-50 dark:from-violet-950/20 dark:to-purple-950/20",
    badgeClass: "bg-violet-600",
    badgeText: "text-violet-600 dark:text-violet-400",
  },
};

// ─────────────────────────────────────────────
// Persistence
// ─────────────────────────────────────────────

interface LevelRecord {
  bestCorrect: number;
  totalChallenges: number;
  attempts: number;
  /** Results from the most recent attempt: challengeId → was correct */
  lastAnswers: Record<string, boolean>;
}

interface StoredProgress {
  levels: Partial<Record<LevelKey, LevelRecord>>;
  globalStreak: number;
}

const EMPTY_PROGRESS: StoredProgress = { levels: {}, globalStreak: 0 };

function loadProgress(): StoredProgress {
  if (typeof window === "undefined") return EMPTY_PROGRESS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StoredProgress) : EMPTY_PROGRESS;
  } catch {
    return EMPTY_PROGRESS;
  }
}

function saveProgress(p: StoredProgress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
  } catch {
    // localStorage unavailable — silent fail
  }
}

function resetLevel(category: Category, difficulty: Difficulty): StoredProgress {
  const p = loadProgress();
  const key = levelKey(category, difficulty);
  const updated = { ...p, levels: { ...p.levels } };
  delete updated.levels[key];
  saveProgress(updated);
  return updated;
}

// ─────────────────────────────────────────────
// Social sharing
// ─────────────────────────────────────────────

function buildShareText(
  category: Category,
  difficulty: Difficulty,
  correct: number,
  total: number
): string {
  const pct = Math.round((correct / total) * 100);
  const medal = pct === 100 ? "🏆" : pct >= 75 ? "🎯" : pct >= 50 ? "📚" : "💪";
  const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
  return `${medal} I scored ${correct}/${total} (${pct}%) on the CSS Master ${cap(category)} ${cap(difficulty)} challenge!\n\nTest your CSS layout skills 👇\n#CSS #WebDev #Frontend #CSSMaster`;
}

// ─────────────────────────────────────────────
// Sub-components
// ─────────────────────────────────────────────

/** The live CSS preview for a challenge. */
const ChallengePreview: React.FC<{ challenge: Challenge }> = ({ challenge }) => (
  <div
    className="rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800/50 min-h-[120px]"
    style={challenge.preview.containerStyle}
    aria-label="CSS layout preview"
  >
    {challenge.preview.items.map((item, i) => (
      <div
        key={i}
        className={[
          item.color,
          "rounded-lg flex items-center justify-center text-white font-bold text-xs shadow-sm min-w-[36px] min-h-[36px] px-2 py-1 select-none",
          item.className ?? "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {item.label}
      </div>
    ))}
  </div>
);

/** A single multiple-choice answer button. */
const AnswerOption: React.FC<{
  text: string;
  index: number;
  selectedIndex: number | null;
  correctIndex: number;
  onSelect: (i: number) => void;
}> = ({ text, index, selectedIndex, correctIndex, onSelect }) => {
  const answered = selectedIndex !== null;
  const isSelected = selectedIndex === index;
  const isCorrect = index === correctIndex;

  const base =
    "w-full text-left px-4 py-3 rounded-xl border-2 font-mono text-sm transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ";
  const stateClass = !answered
    ? "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:border-sky-300 dark:hover:border-sky-600 hover:bg-sky-50 dark:hover:bg-sky-950/20 cursor-pointer"
    : isCorrect
    ? "border-green-400 bg-green-50 dark:bg-green-950/20 text-green-800 dark:text-green-300 cursor-default"
    : isSelected
    ? "border-red-400 bg-red-50 dark:bg-red-950/20 text-red-800 dark:text-red-300 cursor-default"
    : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-400 dark:text-slate-600 cursor-default";

  return (
    <button
      onClick={() => !answered && onSelect(index)}
      aria-pressed={isSelected}
      disabled={answered}
      className={base + stateClass}
    >
      <span className="flex items-center gap-3">
        <span className="flex-shrink-0 w-6 h-6 rounded-full border-2 border-current flex items-center justify-center text-xs font-bold">
          {String.fromCharCode(65 + index)}
        </span>
        <span className="text-left">{text}</span>
        {answered && isCorrect && (
          <CheckCircle size={16} className="ml-auto text-green-600 flex-shrink-0" />
        )}
        {answered && isSelected && !isCorrect && (
          <XCircle size={16} className="ml-auto text-red-500 flex-shrink-0" />
        )}
      </span>
    </button>
  );
};

/** Streak indicator pill. */
const StreakBadge: React.FC<{ streak: number }> = ({ streak }) =>
  streak >= 2 ? (
    <div className="flex items-center gap-1 bg-amber-100 text-amber-700 px-2.5 py-1 rounded-full text-xs font-bold">
      <Zap size={12} className="fill-amber-500 text-amber-500" />
      {streak} streak!
    </div>
  ) : null;

// ─────────────────────────────────────────────
// Share buttons
// ─────────────────────────────────────────────

const ShareButtons: React.FC<{
  shareText: string;
}> = ({ shareText }) => {
  const [copied, setCopied] = useState(false);

  const encoded = encodeURIComponent(shareText);
  const siteUrl = typeof window !== "undefined" ? window.location.href : "https://cssmaster.dev";
  const encodedUrl = encodeURIComponent(siteUrl);

  const openTwitter = () =>
    window.open(
      `https://twitter.com/intent/tweet?text=${encoded}&url=${encodedUrl}`,
      "_blank",
      "noopener,noreferrer"
    );

  const openLinkedIn = () =>
    window.open(
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      "_blank",
      "noopener,noreferrer"
    );

  const openWhatsApp = () =>
    window.open(
      `https://wa.me/?text=${encoded}%20${encodedUrl}`,
      "_blank",
      "noopener,noreferrer"
    );

  const copyText = async () => {
    await navigator.clipboard.writeText(`${shareText}\n${siteUrl}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const nativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: "CSS Master Challenge", text: shareText, url: siteUrl });
      } catch {
        // user cancelled
      }
    }
  };

  const hasNativeShare = typeof navigator !== "undefined" && !!navigator.share;

  return (
    <div className="w-full space-y-3">
      <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide text-center">
        Share your result
      </p>
      <div className="flex flex-wrap gap-2 justify-center">
        <button
          onClick={openTwitter}
          className="flex items-center gap-2 px-3 py-2 rounded-lg bg-black text-white text-sm font-medium hover:bg-gray-800 transition-colors"
        >
          <XIcon />
          <span>𝕏 Twitter</span>
        </button>

        <button
          onClick={openLinkedIn}
          className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#0A66C2] text-white text-sm font-medium hover:bg-[#085099] transition-colors"
        >
          <LinkedInIcon />
          <span>LinkedIn</span>
        </button>

        <button
          onClick={openWhatsApp}
          className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#25D366] text-white text-sm font-medium hover:bg-[#1da851] transition-colors"
        >
          {/* WhatsApp icon (lucide doesn't have one, using simple label) */}
          <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-white" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          <span>WhatsApp</span>
        </button>

        <button
          onClick={copyText}
          className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100 text-gray-700 text-sm font-medium hover:bg-gray-200 transition-colors"
        >
          {copied ? (
            <>
              <Check size={14} className="text-green-600" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Copy size={14} />
              <span>Copy</span>
            </>
          )}
        </button>

        {hasNativeShare && (
          <button
            onClick={nativeShare}
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-sky-500 text-white text-sm font-medium hover:bg-sky-600 transition-colors"
          >
            <Share2 size={14} />
            <span>More apps</span>
          </button>
        )}
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────
// Screen 1 — Level Select
// ─────────────────────────────────────────────

const LevelSelectScreen: React.FC<{
  category: Category;
  progress: StoredProgress;
  onSelect: (d: Difficulty) => void;
  onResetLevel: (d: Difficulty) => void;
}> = ({ category, progress, onSelect, onResetLevel }) => {
  const colors = CATEGORY_COLORS[category];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Choose Your Level</h2>
        <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">
          Pick a difficulty to start. Your best scores are saved automatically.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {DIFFICULTIES.map((diff) => {
          const cfg = DIFFICULTY_CONFIG[diff];
          const challenges = getChallengesByLevel(category, diff);
          const record = progress.levels[levelKey(category, diff)];
          const bestPct = record
            ? Math.round((record.bestCorrect / record.totalChallenges) * 100)
            : null;
          const hasAttempted = !!record;

          return (
            <div
              key={diff}
              className={`relative rounded-2xl border-2 ${cfg.border} ${cfg.bg} dark:bg-slate-900/30 p-5 flex flex-col gap-4 transition-all hover:shadow-md`}
            >
              {/* Header */}
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-2xl" aria-hidden="true">
                    {cfg.emoji}
                  </span>
                  <h3 className={`text-lg font-bold mt-1 ${cfg.text}`}>{cfg.label}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {challenges.length} challenge{challenges.length !== 1 ? "s" : ""}
                  </p>
                </div>

                {/* Reset button — only shown if previously attempted */}
                {hasAttempted && (
                  <button
                    onClick={() => onResetLevel(diff)}
                    aria-label={`Reset ${cfg.label} scores`}
                    title="Reset this level's score"
                    className="p-1.5 rounded-lg text-gray-600 dark:text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                )}
              </div>

              {/* Score display */}
              {challenges.length === 0 ? (
                <p className="text-xs text-gray-600 dark:text-gray-400 italic">No challenges yet</p>
              ) : hasAttempted && record ? (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-500">Best score</span>
                    <span className={`font-bold ${cfg.text}`}>
                      {record.bestCorrect}/{record.totalChallenges} ({bestPct}%)
                    </span>
                  </div>
                  <div className="h-2 bg-white/70 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${cfg.badge} rounded-full transition-all`}
                      style={{ width: `${bestPct}%` }}
                    />
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    {record.attempts} attempt{record.attempts !== 1 ? "s" : ""}
                    {bestPct === 100 && (
                      <span className="ml-1 text-amber-600 font-medium">🏆 Perfect!</span>
                    )}
                  </p>
                </div>
              ) : (
                <p className="text-xs text-gray-600 dark:text-gray-400 italic">Not attempted yet</p>
              )}

              {/* Start button */}
              <button
                onClick={() => onSelect(diff)}
                disabled={challenges.length === 0}
                className={`mt-auto w-full py-2.5 rounded-xl font-semibold text-white flex items-center justify-center gap-2 transition-all ${
                  challenges.length === 0
                    ? "bg-slate-300 dark:bg-slate-600 cursor-not-allowed"
                    : `${cfg.badge} hover:opacity-90 hover:-translate-y-0.5 shadow-sm`
                }`}
              >
                <Play size={14} />
                {hasAttempted ? "Play Again" : "Start"}
              </button>
            </div>
          );
        })}
      </div>

      {/* Overall progress pill */}
      <div className={`flex items-center justify-center gap-2`}>
        <div
          className={`inline-flex items-center gap-2 text-sm px-4 py-2 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm`}
        >
          <Award size={14} className={colors.badgeText} />
          <span className="text-slate-600 dark:text-slate-400">
            {Object.values(progress.levels).filter(Boolean).length} of{" "}
            {DIFFICULTIES.filter((d) => getChallengesByLevel(category, d).length > 0).length} levels attempted
          </span>
          {progress.globalStreak >= 2 && (
            <span className="flex items-center gap-1 text-amber-600 font-semibold">
              <Zap size={12} className="fill-amber-500" />
              {progress.globalStreak} streak
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────
// Screen 3 — Completion
// ─────────────────────────────────────────────

const CompletionScreen: React.FC<{
  category: Category;
  difficulty: Difficulty;
  correctCount: number;
  total: number;
  bestCorrect: number;
  attempts: number;
  shareText: string;
  onRestart: () => void;
  onChangeLevel: () => void;
  onSwitchCategory: () => void;
}> = ({
  category,
  difficulty,
  correctCount,
  total,
  bestCorrect,
  attempts,
  shareText,
  onRestart,
  onChangeLevel,
  onSwitchCategory,
}) => {
  const pct = Math.round((correctCount / total) * 100);
  const bestPct = Math.round((bestCorrect / total) * 100);
  const isPerfect = correctCount === total;
  const isNewBest = correctCount === bestCorrect && attempts > 0;
  const cfg = DIFFICULTY_CONFIG[difficulty];
  const catColors = CATEGORY_COLORS[category];

  return (
    <div className="flex flex-col items-center gap-6 py-4">
      {/* Trophy / star */}
      <div
        className={`w-20 h-20 rounded-full flex items-center justify-center shadow-lg ${
          isPerfect
            ? "bg-gradient-to-br from-yellow-400 to-amber-500"
            : "bg-gradient-to-br from-sky-500 to-violet-600"
        }`}
      >
        {isPerfect ? (
          <Trophy size={40} className="text-white" />
        ) : (
          <Star size={40} className="text-white" />
        )}
      </div>

      {/* Title */}
      <div className="text-center space-y-1">
        <h2 className="text-2xl font-bold text-gray-900">
          {isPerfect ? "Perfect Score! 🎉" : "Level Complete!"}
        </h2>
        <p className="text-gray-500">
          {cfg.emoji}{" "}
          <span className="capitalize">{category}</span>{" "}
          <span className={`font-semibold ${cfg.text}`}>{cfg.label}</span>
        </p>
      </div>

      {/* Score card */}
      <div className="w-full max-w-xs bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-sm text-slate-500 dark:text-slate-400">This run</span>
          <span className="text-2xl font-bold text-slate-900 dark:text-white">
            {correctCount}/{total}
            <span className="text-base font-medium text-slate-500 dark:text-slate-400 ml-1">({pct}%)</span>
          </span>
        </div>

        {/* Progress bar */}
        <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
          <div
            className={`h-full ${catColors.badgeClass} rounded-full transition-all duration-700`}
            style={{ width: `${pct}%` }}
          />
        </div>

        <div className="flex justify-between text-xs text-gray-500 pt-1">
          <span>
            Best:{" "}
            <span className="font-semibold text-gray-700">
              {bestCorrect}/{total} ({bestPct}%)
            </span>
            {isNewBest && correctCount > 0 && (
              <span className="ml-1 text-green-600 font-bold">↑ New best!</span>
            )}
          </span>
          <span>
            Attempt #{attempts}
          </span>
        </div>
      </div>

      {/* Share */}
      <ShareButtons shareText={shareText} />

      {/* Actions */}
      <div className="flex flex-wrap gap-2 justify-center w-full">
        <button
          onClick={onRestart}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-white transition-colors ${catColors.badgeClass} hover:opacity-90`}
        >
          <RotateCcw size={15} />
          Try Again
        </button>
        <button
          onClick={onChangeLevel}
          className="flex items-center gap-2 px-4 py-2 rounded-xl font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
        >
          <ChevronLeft size={15} />
          Change Level
        </button>
        <button
          onClick={onSwitchCategory}
          className="flex items-center gap-2 px-4 py-2 rounded-xl font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
        >
          Other Category
        </button>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────
// Main ChallengeEngine — orchestrates 3 screens
// ─────────────────────────────────────────────

type Screen = "level-select" | "quiz" | "completion";

interface ChallengeEngineProps {
  category: Category;
  onRequestCategoryChange: () => void;
}

export const ChallengeEngine: React.FC<ChallengeEngineProps> = ({
  category,
  onRequestCategoryChange,
}) => {
  const [screen, setScreen] = useState<Screen>("level-select");
  const [difficulty, setDifficulty] = useState<Difficulty | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [sessionAnswers, setSessionAnswers] = useState<Record<string, boolean>>({});
  const [progress, setProgress] = useState<StoredProgress>(EMPTY_PROGRESS);

  // Load saved progress once on mount
  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  // When category changes from the parent, go back to level select
  useEffect(() => {
    setScreen("level-select");
    setDifficulty(null);
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setSessionCorrect(0);
    setSessionAnswers({});
  }, [category]);

  const challenges =
    difficulty ? getChallengesByLevel(category, difficulty) : [];
  const challenge = challenges[currentIndex];

  const colors = CATEGORY_COLORS[category];

  // ── Handlers ──

  const handleSelectLevel = useCallback((d: Difficulty) => {
    setDifficulty(d);
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setSessionCorrect(0);
    setSessionAnswers({});
    setScreen("quiz");
  }, []);

  const handleResetLevel = useCallback(
    (d: Difficulty) => {
      const updated = resetLevel(category, d);
      setProgress(updated);
    },
    [category]
  );

  const handleAnswer = useCallback(
    (index: number) => {
      if (!challenge || !difficulty) return;
      setSelectedAnswer(index);
      const correct = index === challenge.correctIndex;

      const newAnswers = { ...sessionAnswers, [challenge.id]: correct };
      setSessionAnswers(newAnswers);
      if (correct) setSessionCorrect((n) => n + 1);

      setProgress((prev) => {
        const newStreak = correct ? prev.globalStreak + 1 : 0;
        const updated: StoredProgress = {
          globalStreak: newStreak,
          levels: { ...prev.levels },
        };
        saveProgress(updated); // save streak immediately
        return updated;
      });
    },
    [challenge, difficulty, sessionAnswers]
  );

  const handleNext = useCallback(() => {
    if (!difficulty) return;
    if (currentIndex + 1 >= challenges.length) {
      // Session complete — persist final score
      const key = levelKey(category, difficulty);
      const totalChallenges = challenges.length;

      setProgress((prev) => {
        const existing = prev.levels[key];
        const newAttempts = (existing?.attempts ?? 0) + 1;
        const newBest = Math.max(existing?.bestCorrect ?? 0, sessionCorrect);

        const updated: StoredProgress = {
          ...prev,
          levels: {
            ...prev.levels,
            [key]: {
              bestCorrect: newBest,
              totalChallenges,
              attempts: newAttempts,
              lastAnswers: sessionAnswers,
            },
          },
        };
        saveProgress(updated);
        return updated;
      });

      setScreen("completion");
    } else {
      setCurrentIndex((i) => i + 1);
      setSelectedAnswer(null);
    }
  }, [currentIndex, challenges.length, difficulty, category, sessionCorrect, sessionAnswers]);

  const handleRestart = useCallback(() => {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setSessionCorrect(0);
    setSessionAnswers({});
    setScreen("quiz");
  }, []);

  const handleChangeLevel = useCallback(() => {
    setScreen("level-select");
    setDifficulty(null);
  }, []);

  // ── Render ──

  if (screen === "level-select") {
    return (
      <LevelSelectScreen
        category={category}
        progress={progress}
        onSelect={handleSelectLevel}
        onResetLevel={handleResetLevel}
      />
    );
  }

  if (screen === "completion" && difficulty) {
    const key = levelKey(category, difficulty);
    const record = progress.levels[key];

    return (
      <CompletionScreen
        category={category}
        difficulty={difficulty}
        correctCount={sessionCorrect}
        total={challenges.length}
        bestCorrect={record?.bestCorrect ?? sessionCorrect}
        attempts={record?.attempts ?? 1}
        shareText={buildShareText(category, difficulty, sessionCorrect, challenges.length)}
        onRestart={handleRestart}
        onChangeLevel={handleChangeLevel}
        onSwitchCategory={onRequestCategoryChange}
      />
    );
  }

  // Quiz screen
  if (!challenge) return null;
  const isAnswered = selectedAnswer !== null;
  const isCorrect = selectedAnswer === challenge.correctIndex;

  return (
    <div className="space-y-6">
      {/* Progress bar */}
      <div className="flex items-center gap-3">
        <button
          onClick={handleChangeLevel}
          aria-label="Back to level select"
          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex-shrink-0"
        >
          <ChevronLeft size={16} />
        </button>
        <div className="flex-1">
          <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
            <span className="font-medium">
              {difficulty && DIFFICULTY_CONFIG[difficulty].emoji}{" "}
              {difficulty && DIFFICULTY_CONFIG[difficulty].label}
            </span>
            <span>
              {currentIndex + 1} / {challenges.length}
            </span>
          </div>
          <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${colors.badgeClass}`}
              style={{ width: `${(currentIndex / challenges.length) * 100}%` }}
            />
          </div>
        </div>
        <StreakBadge streak={progress.globalStreak} />
      </div>

      {/* Challenge card */}
      <div className={`bg-gradient-to-br ${colors.bg} rounded-2xl border border-white/80 shadow-sm p-5 sm:p-6`}>
        {/* Badges + title */}
        <div className="mb-4">
          <div className="flex items-center gap-2 flex-wrap mb-2">
            <span className={`text-xs font-bold px-2.5 py-1 rounded-full text-white ${colors.badgeClass}`}>
              {challenge.property}
            </span>
            {difficulty && (
              <span
                className={`text-xs font-medium px-2.5 py-1 rounded-full ${DIFFICULTY_CONFIG[difficulty].bg} ${DIFFICULTY_CONFIG[difficulty].text} border ${DIFFICULTY_CONFIG[difficulty].border}`}
              >
                {DIFFICULTY_CONFIG[difficulty].label}
              </span>
            )}
          </div>
          <h2 className="text-xl font-bold text-gray-900">{challenge.title}</h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1 text-sm">{challenge.question}</p>
        </div>

        {/* Preview */}
        <div className="mb-5">
          <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide mb-2">
            Target Layout
          </p>
          <ChallengePreview challenge={challenge} />
        </div>

        {/* Answers */}
        <div className="space-y-2" role="radiogroup" aria-label="Answer options">
          {challenge.options.map((option, i) => (
            <AnswerOption
              key={i}
              text={option}
              index={i}
              selectedIndex={selectedAnswer}
              correctIndex={challenge.correctIndex}
              onSelect={handleAnswer}
            />
          ))}
        </div>

        {/* Feedback */}
        {isAnswered && (
          <div
            role="status"
            aria-live="polite"
            className={`mt-4 p-4 rounded-xl border-l-4 ${
              isCorrect
                ? "bg-green-50 border-green-400 text-green-800"
                : "bg-red-50 border-red-400 text-red-800"
            }`}
          >
            <p className="font-semibold flex items-center gap-2 text-sm">
              {isCorrect ? (
                <><CheckCircle size={15} /> Correct!</>
              ) : (
                <><XCircle size={15} /> Not quite.</>
              )}
            </p>
            <p className="text-sm mt-1 leading-relaxed">{challenge.explanation}</p>
          </div>
        )}

        {/* Next */}
        {isAnswered && (
          <button
            onClick={handleNext}
            className={`mt-4 w-full py-3 rounded-xl font-semibold text-white flex items-center justify-center gap-2 transition-all hover:opacity-90 hover:-translate-y-0.5 ${colors.badgeClass}`}
          >
            {currentIndex + 1 >= challenges.length ? "See Results" : "Next Challenge"}
            <ChevronRight size={18} />
          </button>
        )}
      </div>

      {/* Minimap */}
      <div className="flex flex-wrap gap-1.5" aria-label="Challenge progress">
        {challenges.map((c, i) => {
          const isCurrent = i === currentIndex;
          const result = sessionAnswers[c.id];
          return (
            <div
              key={c.id}
              title={c.title}
              className={[
                "w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold transition-all",
                isCurrent
                  ? `${colors.badgeClass} text-white scale-110 shadow`
                  : result === true
                  ? "bg-green-400 text-white"
                  : result === false
                  ? "bg-red-300 text-white"
                  : i < currentIndex
                  ? "bg-gray-300 text-gray-500"
                  : "bg-white border-2 border-gray-200 text-gray-600 dark:text-gray-400",
              ].join(" ")}
            >
              {i + 1}
            </div>
          );
        })}
      </div>
    </div>
  );
};
