"use client";

import React, { useState } from "react";
import { Grid, StretchHorizontal, Move, BookOpen } from "lucide-react";
import type { LayoutMode } from "@/utils/types";
import { FlexboxLearning } from "@/components/learning/FlexboxLearning";
import { GridLearning } from "@/components/learning/GridLearning";
import { PositionLearning } from "@/components/learning/PositionLearning";

// ─────────────────────────────────────────────
// Tab definitions
// ─────────────────────────────────────────────

interface Tab {
  type: LayoutMode;
  icon: React.ReactNode;
  title: string;
  description: string;
  accent: string;
  activeClass: string;
}

const TABS: Tab[] = [
  {
    type: "flex",
    icon: <StretchHorizontal className="w-5 h-5" />,
    title: "Flexbox",
    description: "One-dimensional layouts",
    accent: "indigo",
    activeClass: "bg-indigo-600 text-white shadow-md shadow-indigo-200",
  },
  {
    type: "grid",
    icon: <Grid className="w-5 h-5" />,
    title: "CSS Grid",
    description: "Two-dimensional layouts",
    accent: "purple",
    activeClass: "bg-purple-600 text-white shadow-md shadow-purple-200",
  },
  {
    type: "position",
    icon: <Move className="w-5 h-5" />,
    title: "Positioning",
    description: "Element placement & stacking",
    accent: "blue",
    activeClass: "bg-blue-600 text-white shadow-md shadow-blue-200",
  },
];

const CONCEPT_NOTES: Record<LayoutMode, React.ReactNode> = {
  flex: (
    <div className="text-sm text-gray-600 leading-relaxed space-y-1">
      <p>
        <strong>Flexbox</strong> distributes items along a single axis (row or column).
        Use <code className="bg-gray-100 px-1 rounded">justify-content</code> to align along the
        main axis and <code className="bg-gray-100 px-1 rounded">align-items</code> for the
        cross axis.
      </p>
    </div>
  ),
  grid: (
    <div className="text-sm text-gray-600 leading-relaxed space-y-1">
      <p>
        <strong>CSS Grid</strong> places items in rows <em>and</em> columns simultaneously.
        Define the template with{" "}
        <code className="bg-gray-100 px-1 rounded">grid-template-columns</code> and use{" "}
        <code className="bg-gray-100 px-1 rounded">gap</code> to control spacing.
      </p>
    </div>
  ),
  position: (
    <div className="text-sm text-gray-600 leading-relaxed space-y-1">
      <p>
        <strong>Positioning</strong> removes elements from the normal document flow.{" "}
        <code className="bg-gray-100 px-1 rounded">absolute</code> anchors to the nearest
        positioned ancestor,{" "}
        <code className="bg-gray-100 px-1 rounded">fixed</code> anchors to the viewport, and{" "}
        <code className="bg-gray-100 px-1 rounded">sticky</code> sticks on scroll.
      </p>
    </div>
  ),
};

// ─────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────

const LearningMode: React.FC = () => {
  const [selectedLayout, setSelectedLayout] = useState<LayoutMode>("flex");

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page header */}
        <header className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-indigo-100 rounded-xl">
              <BookOpen className="w-6 h-6 text-indigo-600" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              CSS Layout Learning
            </h1>
          </div>
          <p className="text-gray-600 max-w-xl">
            Interact with the controls to see how each CSS layout property affects the
            visual output — then copy the generated code.
          </p>
        </header>

        {/* Tab navigation */}
        <nav
          aria-label="Layout type selector"
          className="flex flex-col sm:flex-row gap-3 mb-8"
        >
          {TABS.map((tab) => (
            <button
              key={tab.type}
              onClick={() => setSelectedLayout(tab.type)}
              aria-pressed={selectedLayout === tab.type}
              className={`flex items-center gap-3 px-5 py-3 rounded-xl font-medium transition-all ${
                selectedLayout === tab.type
                  ? tab.activeClass
                  : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200"
              }`}
            >
              {tab.icon}
              <span className="flex flex-col items-start text-left">
                <span>{tab.title}</span>
                <span
                  className={`text-xs font-normal ${
                    selectedLayout === tab.type ? "opacity-80" : "text-gray-400"
                  }`}
                >
                  {tab.description}
                </span>
              </span>
            </button>
          ))}
        </nav>

        {/* Concept note */}
        <div className="mb-6 bg-white rounded-xl border border-gray-200 px-4 py-3 shadow-sm">
          {CONCEPT_NOTES[selectedLayout]}
        </div>

        {/* Playground */}
        <main className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sm:p-8">
          {selectedLayout === "flex" && <FlexboxLearning />}
          {selectedLayout === "grid" && <GridLearning />}
          {selectedLayout === "position" && <PositionLearning />}
        </main>
      </div>
    </div>
  );
};

export default LearningMode;
