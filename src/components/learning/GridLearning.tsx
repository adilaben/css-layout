"use client";

import React, { useState } from "react";

interface GridConfig {
  cols: number;
  rows: number;
  colGap: number;
  rowGap: number;
  padding: number;
}

const CELL_COLORS = [
  "bg-purple-400", "bg-indigo-400", "bg-pink-400",
  "bg-blue-400", "bg-emerald-400", "bg-amber-400",
  "bg-rose-400", "bg-teal-400",
];

export const GridLearning: React.FC = () => {
  const [config, setConfig] = useState<GridConfig>({
    cols: 3,
    rows: 3,
    colGap: 8,
    rowGap: 8,
    padding: 16,
  });
  const [copied, setCopied] = useState(false);

  const set = <K extends keyof GridConfig>(key: K, value: GridConfig[K]) =>
    setConfig((prev) => ({ ...prev, [key]: value }));

  const totalCells = config.cols * config.rows;

  const cssOutput = [
    ".grid-container {",
    "  display: grid;",
    `  grid-template-columns: repeat(${config.cols}, 1fr);`,
    `  grid-template-rows: repeat(${config.rows}, 1fr);`,
    `  column-gap: ${config.colGap}px;`,
    `  row-gap: ${config.rowGap}px;`,
    `  padding: ${config.padding}px;`,
    "}",
  ].join("\n");

  const handleCopy = async () => {
    await navigator.clipboard.writeText(cssOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const containerStyle: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: `repeat(${config.cols}, 1fr)`,
    gridTemplateRows: `repeat(${config.rows}, 1fr)`,
    columnGap: config.colGap,
    rowGap: config.rowGap,
    padding: config.padding,
    minHeight: 200,
  };

  return (
    <div className="space-y-6">
      {/* Preview */}
      <section aria-label="Grid preview">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">
          Live Preview
        </h3>
        <div
          className="w-full rounded-xl border-2 border-dashed border-purple-300 bg-purple-50"
          style={containerStyle}
        >
          {Array.from({ length: totalCells }, (_, i) => (
            <div
              key={i}
              className={`${CELL_COLORS[i % CELL_COLORS.length]} rounded-lg flex items-center justify-center text-white font-bold text-sm shadow min-h-[40px] select-none`}
            >
              {i + 1}
            </div>
          ))}
        </div>
      </section>

      {/* Controls + Code */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section aria-label="Grid controls" className="space-y-4">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
            Controls
          </h3>

          <RangeControl
            label="Columns"
            value={config.cols}
            min={1}
            max={6}
            onChange={(v) => set("cols", v)}
          />
          <RangeControl
            label="Rows"
            value={config.rows}
            min={1}
            max={6}
            onChange={(v) => set("rows", v)}
          />
          <RangeControl
            label="Column Gap"
            value={config.colGap}
            min={0}
            max={40}
            unit="px"
            onChange={(v) => set("colGap", v)}
          />
          <RangeControl
            label="Row Gap"
            value={config.rowGap}
            min={0}
            max={40}
            unit="px"
            onChange={(v) => set("rowGap", v)}
          />
          <RangeControl
            label="Padding"
            value={config.padding}
            min={0}
            max={40}
            unit="px"
            onChange={(v) => set("padding", v)}
          />
        </section>

        <section aria-label="Generated CSS" className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
              CSS Output
            </h3>
            <button
              onClick={handleCopy}
              aria-label="Copy CSS to clipboard"
              className="text-xs px-3 py-1 rounded-md bg-purple-100 text-purple-700 hover:bg-purple-200 transition-colors"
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
// Sub-component
// ─────────────────────────────────────────────

function RangeControl({
  label,
  value,
  min,
  max,
  unit = "",
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  unit?: string;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="flex justify-between mb-1">
        <span className="text-xs font-mono text-gray-500">{label}</span>
        <span className="text-xs font-semibold text-gray-700">
          {value}{unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value))}
        aria-label={label}
        className="w-full accent-purple-600"
      />
    </div>
  );
}
