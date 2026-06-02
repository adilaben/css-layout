"use client";

import React, { useState } from "react";

type PositionType = "static" | "relative" | "absolute" | "fixed" | "sticky";

interface ElementConfig {
  position: PositionType;
  top: number;
  left: number;
  zIndex: number;
}

const POSITIONS: PositionType[] = ["static", "relative", "absolute", "fixed", "sticky"];

const POSITION_DESCRIPTIONS: Record<PositionType, string> = {
  static: "Default flow. top/left/z-index have no effect.",
  relative: "Offset from its normal position. Creates a positioning context.",
  absolute: "Removed from flow. Positioned relative to nearest positioned ancestor.",
  fixed: "Removed from flow. Positioned relative to the viewport.",
  sticky: "Stays in flow until a scroll threshold, then sticks.",
};

const ELEMENT_COLORS = ["bg-indigo-500", "bg-purple-500", "bg-pink-500"];

export const PositionLearning: React.FC = () => {
  const [elements, setElements] = useState<ElementConfig[]>([
    { position: "absolute", top: 8, left: 8, zIndex: 1 },
    { position: "absolute", top: 60, left: 60, zIndex: 2 },
    { position: "absolute", top: 120, left: 120, zIndex: 3 },
  ]);
  const [selected, setSelected] = useState(0);
  const [copied, setCopied] = useState(false);

  const setField = <K extends keyof ElementConfig>(key: K, value: ElementConfig[K]) => {
    setElements((prev) =>
      prev.map((el, i) => (i === selected ? { ...el, [key]: value } : el))
    );
  };

  const el = elements[selected];

  const cssLines = elements.flatMap((e, i) => [
    ``,
    `.element-${i + 1} {`,
    `  position: ${e.position};`,
    ...(e.position !== "static"
      ? [`  top: ${e.top}px;`, `  left: ${e.left}px;`, `  z-index: ${e.zIndex};`]
      : []),
    `}`,
  ]);

  const cssOutput = [".container {", "  position: relative;", "}", ...cssLines].join("\n");

  const handleCopy = async () => {
    await navigator.clipboard.writeText(cssOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Preview */}
      <section aria-label="Position preview">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">
          Live Preview
        </h3>
        <div
          className="relative w-full rounded-xl border-2 border-dashed border-blue-300 bg-blue-50"
          style={{ height: 260 }}
        >
          {elements.map((e, i) => (
            <div
              key={i}
              role="button"
              tabIndex={0}
              aria-label={`Element ${i + 1} — click to select`}
              onClick={() => setSelected(i)}
              onKeyDown={(ev) => ev.key === "Enter" && setSelected(i)}
              className={`${ELEMENT_COLORS[i]} flex items-center justify-center text-white font-bold text-sm rounded-lg cursor-pointer shadow transition-all select-none w-16 h-16 ${
                selected === i ? "ring-4 ring-offset-2 ring-yellow-400" : ""
              }`}
              style={{
                position: e.position === "static" ? undefined : "absolute",
                top: e.position !== "static" ? e.top : undefined,
                left: e.position !== "static" ? e.left : undefined,
                zIndex: e.zIndex,
              }}
            >
              {i + 1}
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Click an element to select and edit it.</p>
      </section>

      {/* Controls + Code */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section aria-label="Position controls" className="space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
              Editing
            </h3>
            {elements.map((_, i) => (
              <button
                key={i}
                onClick={() => setSelected(i)}
                aria-pressed={selected === i}
                className={`w-7 h-7 rounded-full text-white text-xs font-bold transition-all ${ELEMENT_COLORS[i]} ${
                  selected === i ? "ring-2 ring-offset-1 ring-gray-400 scale-110" : "opacity-70"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>

          {/* position type */}
          <div>
            <span className="text-xs font-mono text-gray-500 mb-1 block">position</span>
            <div className="flex flex-wrap gap-1.5">
              {POSITIONS.map((p) => (
                <button
                  key={p}
                  onClick={() => setField("position", p)}
                  aria-pressed={el.position === p}
                  className={`px-2.5 py-1 rounded-md text-xs font-mono transition-all ${
                    el.position === p
                      ? "bg-blue-600 text-white shadow-sm"
                      : "bg-gray-100 text-gray-700 hover:bg-blue-50 hover:text-blue-700"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
            {el.position !== "static" && (
              <p className="text-xs text-gray-500 mt-1.5 italic">
                {POSITION_DESCRIPTIONS[el.position]}
              </p>
            )}
          </div>

          {el.position !== "static" && (
            <>
              <RangeControl
                label="top"
                value={el.top}
                min={0}
                max={200}
                unit="px"
                color="blue"
                onChange={(v) => setField("top", v)}
              />
              <RangeControl
                label="left"
                value={el.left}
                min={0}
                max={200}
                unit="px"
                color="blue"
                onChange={(v) => setField("left", v)}
              />
              <RangeControl
                label="z-index"
                value={el.zIndex}
                min={0}
                max={10}
                color="blue"
                onChange={(v) => setField("zIndex", v)}
              />
            </>
          )}

          {el.position === "static" && (
            <p className="text-sm text-gray-500 bg-gray-50 rounded-lg px-3 py-2 italic">
              {POSITION_DESCRIPTIONS.static}
            </p>
          )}
        </section>

        <section aria-label="Generated CSS" className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
              CSS Output
            </h3>
            <button
              onClick={handleCopy}
              aria-label="Copy CSS to clipboard"
              className="text-xs px-3 py-1 rounded-md bg-blue-100 text-blue-700 hover:bg-blue-200 transition-colors"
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

function RangeControl({
  label,
  value,
  min,
  max,
  unit = "",
  color,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  unit?: string;
  color: "blue" | "indigo" | "purple";
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="flex justify-between mb-1">
        <span className="text-xs font-mono text-gray-500">{label}</span>
        <span className="text-xs font-semibold text-gray-700">{value}{unit}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value))}
        aria-label={label}
        className={`w-full accent-${color}-600`}
      />
    </div>
  );
}
