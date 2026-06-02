"use client";

import React, { useState } from "react";
import type {
  FlexDirection,
  JustifyContent,
  AlignItems,
  FlexWrap,
} from "@/utils/types";

interface FlexConfig {
  flexDirection: FlexDirection;
  justifyContent: JustifyContent;
  alignItems: AlignItems;
  flexWrap: FlexWrap;
  gap: number;
  itemCount: number;
}

const DIRECTIONS: FlexDirection[] = ["row", "column", "row-reverse", "column-reverse"];
const JUSTIFY: JustifyContent[] = [
  "flex-start", "flex-end", "center", "space-between", "space-around", "space-evenly",
];
const ALIGN: AlignItems[] = ["flex-start", "flex-end", "center", "stretch", "baseline"];
const WRAPS: FlexWrap[] = ["nowrap", "wrap", "wrap-reverse"];

const ITEM_COLORS = [
  "bg-indigo-400", "bg-purple-400", "bg-pink-400",
  "bg-blue-400", "bg-emerald-400", "bg-amber-400",
];

function propToCSS(key: string, value: string | number): string {
  const cssKey = key.replace(/([A-Z])/g, (m) => `-${m.toLowerCase()}`);
  const cssVal = typeof value === "number" ? `${value}px` : value;
  return `  ${cssKey}: ${cssVal};`;
}

export const FlexboxLearning: React.FC = () => {
  const [config, setConfig] = useState<FlexConfig>({
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "stretch",
    flexWrap: "nowrap",
    gap: 8,
    itemCount: 3,
  });
  const [copied, setCopied] = useState(false);

  const set = <K extends keyof FlexConfig>(key: K, value: FlexConfig[K]) =>
    setConfig((prev) => ({ ...prev, [key]: value }));

  const cssOutput = [
    ".container {",
    "  display: flex;",
    ...Object.entries({
      flexDirection: config.flexDirection,
      justifyContent: config.justifyContent,
      alignItems: config.alignItems,
      flexWrap: config.flexWrap,
      gap: config.gap,
    }).map(([k, v]) => propToCSS(k, v)),
    "}",
  ].join("\n");

  const handleCopy = async () => {
    await navigator.clipboard.writeText(cssOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const containerStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: config.flexDirection,
    justifyContent: config.justifyContent,
    alignItems: config.alignItems,
    flexWrap: config.flexWrap,
    gap: config.gap,
    minHeight: 180,
    padding: 16,
  };

  return (
    <div className="space-y-6">
      {/* Preview */}
      <section aria-label="Flexbox preview">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">
          Live Preview
        </h3>
        <div
          className="w-full rounded-xl border-2 border-dashed border-indigo-300 bg-indigo-50"
          style={containerStyle}
        >
          {Array.from({ length: config.itemCount }, (_, i) => (
            <div
              key={i}
              className={`${ITEM_COLORS[i % ITEM_COLORS.length]} rounded-lg flex items-center justify-center text-white font-bold text-sm shadow min-w-[48px] min-h-[48px] px-4 py-3 select-none`}
            >
              {i + 1}
            </div>
          ))}
        </div>
      </section>

      {/* Controls + Code */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Controls */}
        <section aria-label="Flexbox controls" className="space-y-4">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
            Controls
          </h3>

          {/* flex-direction */}
          <ControlGroup label="flex-direction">
            {DIRECTIONS.map((d) => (
              <OptionButton
                key={d}
                label={d}
                active={config.flexDirection === d}
                onClick={() => set("flexDirection", d)}
              />
            ))}
          </ControlGroup>

          {/* justify-content */}
          <ControlGroup label="justify-content">
            {JUSTIFY.map((j) => (
              <OptionButton
                key={j}
                label={j}
                active={config.justifyContent === j}
                onClick={() => set("justifyContent", j)}
              />
            ))}
          </ControlGroup>

          {/* align-items */}
          <ControlGroup label="align-items">
            {ALIGN.map((a) => (
              <OptionButton
                key={a}
                label={a}
                active={config.alignItems === a}
                onClick={() => set("alignItems", a)}
              />
            ))}
          </ControlGroup>

          {/* flex-wrap */}
          <ControlGroup label="flex-wrap">
            {WRAPS.map((w) => (
              <OptionButton
                key={w}
                label={w}
                active={config.flexWrap === w}
                onClick={() => set("flexWrap", w)}
              />
            ))}
          </ControlGroup>

          {/* gap */}
          <ControlGroup label={`gap: ${config.gap}px`}>
            <input
              type="range"
              min={0}
              max={40}
              value={config.gap}
              onChange={(e) => set("gap", parseInt(e.target.value))}
              aria-label="Gap between items"
              className="w-full accent-indigo-600"
            />
          </ControlGroup>

          {/* item count */}
          <ControlGroup label={`items: ${config.itemCount}`}>
            <input
              type="range"
              min={1}
              max={6}
              value={config.itemCount}
              onChange={(e) => set("itemCount", parseInt(e.target.value))}
              aria-label="Number of flex items"
              className="w-full accent-indigo-600"
            />
          </ControlGroup>
        </section>

        {/* CSS Output */}
        <section aria-label="Generated CSS" className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
              CSS Output
            </h3>
            <button
              onClick={handleCopy}
              aria-label="Copy CSS to clipboard"
              className="text-xs px-3 py-1 rounded-md bg-indigo-100 text-indigo-700 hover:bg-indigo-200 transition-colors"
            >
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
          <pre className="bg-gray-900 text-green-400 rounded-xl p-4 text-sm font-mono overflow-x-auto leading-relaxed">
            {cssOutput}
          </pre>
        </section>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────
// Sub-components
// ─────────────────────────────────────────────

function ControlGroup({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <span className="text-xs font-mono text-gray-500 mb-1 block">{label}</span>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </div>
  );
}

function OptionButton({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`px-2.5 py-1 rounded-md text-xs font-mono transition-all ${
        active
          ? "bg-indigo-600 text-white shadow-sm"
          : "bg-gray-100 text-gray-700 hover:bg-indigo-50 hover:text-indigo-700"
      }`}
    >
      {label}
    </button>
  );
}
