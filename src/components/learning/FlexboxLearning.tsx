"use client";

import React, { useState } from "react";
import type { FlexDirection, JustifyContent, AlignItems, FlexWrap } from "@/utils/types";

// ─── Types ────────────────────────────────────────────────────────────────────

interface ContainerConfig {
  flexDirection: FlexDirection;
  justifyContent: JustifyContent;
  alignItems: AlignItems;
  flexWrap: FlexWrap;
  gap: number;
  itemCount: number;
}

interface ItemConfig {
  alignSelf: "auto" | "flex-start" | "flex-end" | "center" | "stretch" | "baseline";
  order: number;
  flexGrow: number;
  flexShrink: number;
}

// ─── Constants ────────────────────────────────────────────────────────────────

const DIRECTIONS: FlexDirection[] = ["row", "column", "row-reverse", "column-reverse"];
const JUSTIFY: JustifyContent[]   = ["flex-start", "flex-end", "center", "space-between", "space-around", "space-evenly"];
const ALIGN: AlignItems[]         = ["flex-start", "flex-end", "center", "stretch", "baseline"];
const WRAPS: FlexWrap[]           = ["nowrap", "wrap", "wrap-reverse"];
const ALIGN_SELF                  = ["auto", "flex-start", "flex-end", "center", "stretch", "baseline"] as const;
const ITEM_COLORS                 = ["bg-indigo-400", "bg-purple-400", "bg-pink-400", "bg-blue-400", "bg-emerald-400", "bg-amber-400"];

const DEFAULT_ITEM: ItemConfig = { alignSelf: "auto", order: 0, flexGrow: 0, flexShrink: 1 };

function isDefaultItem(item: ItemConfig): boolean {
  return item.alignSelf === "auto" && item.order === 0 && item.flexGrow === 0 && item.flexShrink === 1;
}

// ─── Main component ───────────────────────────────────────────────────────────

export const FlexboxLearning: React.FC = () => {
  const [config, setConfig] = useState<ContainerConfig>({
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "stretch",
    flexWrap: "nowrap",
    gap: 8,
    itemCount: 3,
  });
  const [items, setItems] = useState<ItemConfig[]>(
    Array.from({ length: 6 }, () => ({ ...DEFAULT_ITEM }))
  );
  const [selected, setSelected] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const setC = <K extends keyof ContainerConfig>(k: K, v: ContainerConfig[K]) =>
    setConfig((p) => ({ ...p, [k]: v }));

  const setItemProp = <K extends keyof ItemConfig>(idx: number, k: K, v: ItemConfig[K]) =>
    setItems((p) => p.map((item, i) => (i === idx ? { ...item, [k]: v } : item)));

  const resetItem = (idx: number) =>
    setItems((p) => p.map((item, i) => (i === idx ? { ...DEFAULT_ITEM } : item)));

  // ── CSS output ───────────────────────────────────────────────────────────────

  const containerCSS = [
    ".container {",
    "  display: flex;",
    `  flex-direction: ${config.flexDirection};`,
    `  justify-content: ${config.justifyContent};`,
    `  align-items: ${config.alignItems};`,
    `  flex-wrap: ${config.flexWrap};`,
    `  gap: ${config.gap}px;`,
    "}",
  ].join("\n");

  const itemRules = items
    .slice(0, config.itemCount)
    .map((item, i) => {
      if (isDefaultItem(item)) return null;
      const lines: string[] = [];
      if (item.alignSelf !== "auto") lines.push(`  align-self: ${item.alignSelf};`);
      if (item.order !== 0)          lines.push(`  order: ${item.order};`);
      if (item.flexGrow !== 0)       lines.push(`  flex-grow: ${item.flexGrow};`);
      if (item.flexShrink !== 1)     lines.push(`  flex-shrink: ${item.flexShrink};`);
      return lines.length ? [`.item-${i + 1} {`, ...lines, "}"].join("\n") : null;
    })
    .filter(Boolean);

  const cssOutput = [containerCSS, ...itemRules].join("\n\n");

  const handleCopy = async () => {
    await navigator.clipboard.writeText(cssOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const activeItem = selected !== null ? items[selected] : null;

  return (
    <div className="space-y-6">
      {/* ── Preview ── */}
      <section aria-label="Flexbox preview">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
            Live Preview
          </h3>
          <span className="text-xs text-gray-400">Click an item to edit its properties</span>
        </div>
        <div
          className="w-full rounded-xl border-2 border-dashed border-indigo-300 bg-indigo-50"
          style={{
            display: "flex",
            flexDirection: config.flexDirection,
            justifyContent: config.justifyContent,
            alignItems: config.alignItems,
            flexWrap: config.flexWrap,
            gap: config.gap,
            minHeight: 160,
            padding: 16,
          }}
          onClick={(e) => { if (e.target === e.currentTarget) setSelected(null); }}
        >
          {Array.from({ length: config.itemCount }, (_, i) => (
            <div
              key={i}
              onClick={(e) => { e.stopPropagation(); setSelected(selected === i ? null : i); }}
              className={`
                ${ITEM_COLORS[i % ITEM_COLORS.length]}
                rounded-lg flex flex-col items-center justify-center text-white font-bold text-sm
                shadow cursor-pointer select-none transition-all duration-200
                px-4 py-3 min-w-[48px] min-h-[48px] relative
                ${selected === i
                  ? "ring-4 ring-white ring-offset-2 ring-offset-indigo-200 scale-105 brightness-110"
                  : "hover:brightness-110 hover:scale-102"}
              `}
              style={{
                alignSelf: items[i].alignSelf,
                order: items[i].order,
                flexGrow: items[i].flexGrow,
                flexShrink: items[i].flexShrink,
              }}
            >
              {i + 1}
              {!isDefaultItem(items[i]) && (
                <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-white rounded-full border-2 border-indigo-400" />
              )}
            </div>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* ── Left: container controls + item controls ── */}
        <div className="space-y-5">

          {/* Container controls */}
          <section aria-label="Container controls">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
              Container
            </h3>
            <div className="space-y-3">
              <ControlGroup label="flex-direction">
                {DIRECTIONS.map((d) => (
                  <Chip key={d} label={d} active={config.flexDirection === d} onClick={() => setC("flexDirection", d)} />
                ))}
              </ControlGroup>
              <ControlGroup label="justify-content">
                {JUSTIFY.map((j) => (
                  <Chip key={j} label={j} active={config.justifyContent === j} onClick={() => setC("justifyContent", j)} />
                ))}
              </ControlGroup>
              <ControlGroup label="align-items">
                {ALIGN.map((a) => (
                  <Chip key={a} label={a} active={config.alignItems === a} onClick={() => setC("alignItems", a)} />
                ))}
              </ControlGroup>
              <ControlGroup label="flex-wrap">
                {WRAPS.map((w) => (
                  <Chip key={w} label={w} active={config.flexWrap === w} onClick={() => setC("flexWrap", w)} />
                ))}
              </ControlGroup>
              <ControlGroup label={`gap: ${config.gap}px`}>
                <input type="range" min={0} max={40} value={config.gap}
                  onChange={(e) => setC("gap", parseInt(e.target.value))}
                  className="w-full accent-indigo-600" />
              </ControlGroup>
              <ControlGroup label={`items: ${config.itemCount}`}>
                <input type="range" min={1} max={6} value={config.itemCount}
                  onChange={(e) => { setC("itemCount", parseInt(e.target.value)); setSelected(null); }}
                  className="w-full accent-indigo-600" />
              </ControlGroup>
            </div>
          </section>

          {/* Per-item controls */}
          <section aria-label="Item controls">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
              Item Properties
            </h3>

            {activeItem ? (
              <div className="border border-indigo-200 bg-indigo-50/60 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`w-4 h-4 rounded ${ITEM_COLORS[selected! % ITEM_COLORS.length]}`} />
                    <span className="text-sm font-semibold text-gray-800">Item {selected! + 1}</span>
                  </div>
                  {!isDefaultItem(activeItem) && (
                    <button
                      onClick={() => resetItem(selected!)}
                      className="text-xs text-indigo-500 hover:text-indigo-700 font-medium"
                    >
                      Reset
                    </button>
                  )}
                </div>

                <ControlGroup label="align-self">
                  {ALIGN_SELF.map((v) => (
                    <Chip key={v} label={v} active={activeItem.alignSelf === v}
                      onClick={() => setItemProp(selected!, "alignSelf", v)} />
                  ))}
                </ControlGroup>

                <ControlGroup label={`order: ${activeItem.order}`}>
                  <input type="range" min={-3} max={3} value={activeItem.order}
                    onChange={(e) => setItemProp(selected!, "order", parseInt(e.target.value))}
                    className="w-full accent-indigo-600" />
                </ControlGroup>

                <ControlGroup label="flex-grow">
                  {[0, 1, 2, 3].map((v) => (
                    <Chip key={v} label={String(v)} active={activeItem.flexGrow === v}
                      onClick={() => setItemProp(selected!, "flexGrow", v)} />
                  ))}
                </ControlGroup>

                <ControlGroup label="flex-shrink">
                  {[0, 1, 2, 3].map((v) => (
                    <Chip key={v} label={String(v)} active={activeItem.flexShrink === v}
                      onClick={() => setItemProp(selected!, "flexShrink", v)} />
                  ))}
                </ControlGroup>
              </div>
            ) : (
              <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center">
                <p className="text-sm text-gray-400">
                  Click any item in the preview above<br />to edit its individual properties
                </p>
              </div>
            )}
          </section>
        </div>

        {/* ── Right: CSS output ── */}
        <section aria-label="Generated CSS" className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
              CSS Output
            </h3>
            <button onClick={handleCopy}
              className="text-xs px-3 py-1 rounded-md bg-indigo-100 text-indigo-700 hover:bg-indigo-200 transition-colors">
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
          <pre className="bg-gray-900 text-green-400 rounded-xl p-4 text-sm font-mono overflow-x-auto leading-relaxed min-h-[200px]">
            {cssOutput}
          </pre>
          {itemRules.length > 0 && (
            <p className="text-xs text-gray-400">
              ● White dot on an item = has custom properties
            </p>
          )}
        </section>
      </div>
    </div>
  );
};

// ─── Sub-components ───────────────────────────────────────────────────────────

function ControlGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <span className="text-xs font-mono text-gray-500 mb-1 block">{label}</span>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </div>
  );
}

function Chip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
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
