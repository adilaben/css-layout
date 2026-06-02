"use client";

import React, { useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

type PlaceValue = "start" | "end" | "center" | "stretch";

interface ContainerConfig {
  cols: number;
  rows: number;
  colGap: number;
  rowGap: number;
  padding: number;
  justifyItems: PlaceValue;
  alignItems: PlaceValue;
}

interface ItemConfig {
  colSpan: number;
  rowSpan: number;
  justifySelf: "auto" | PlaceValue;
  alignSelf: "auto" | PlaceValue;
}

// ─── Constants ────────────────────────────────────────────────────────────────

const PLACE_VALUES: PlaceValue[] = ["start", "end", "center", "stretch"];
const SELF_VALUES = ["auto", "start", "end", "center", "stretch"] as const;

const CELL_COLORS = [
  "bg-purple-400", "bg-indigo-400", "bg-pink-400",
  "bg-blue-400",   "bg-emerald-400", "bg-amber-400",
  "bg-rose-400",   "bg-teal-400",   "bg-violet-400",
];

const DEFAULT_ITEM: ItemConfig = { colSpan: 1, rowSpan: 1, justifySelf: "auto", alignSelf: "auto" };

function isDefaultItem(item: ItemConfig): boolean {
  return item.colSpan === 1 && item.rowSpan === 1 &&
    item.justifySelf === "auto" && item.alignSelf === "auto";
}

const MAX_ITEMS = 9;

// ─── Main component ───────────────────────────────────────────────────────────

export const GridLearning: React.FC = () => {
  const [config, setConfig] = useState<ContainerConfig>({
    cols: 3, rows: 3,
    colGap: 8, rowGap: 8, padding: 16,
    justifyItems: "stretch", alignItems: "stretch",
  });
  const [items, setItems] = useState<ItemConfig[]>(
    Array.from({ length: MAX_ITEMS }, () => ({ ...DEFAULT_ITEM }))
  );
  const [selected, setSelected] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const setC = <K extends keyof ContainerConfig>(k: K, v: ContainerConfig[K]) =>
    setConfig((p) => ({ ...p, [k]: v }));

  const setItemProp = <K extends keyof ItemConfig>(idx: number, k: K, v: ItemConfig[K]) =>
    setItems((p) => p.map((item, i) => (i === idx ? { ...item, [k]: v } : item)));

  const resetItem = (idx: number) =>
    setItems((p) => p.map((item, i) => (i === idx ? { ...DEFAULT_ITEM } : item)));

  const totalCells = config.cols * config.rows;
  const visibleCount = Math.min(totalCells, MAX_ITEMS);

  // ── CSS output ────────────────────────────────────────────────────────────────

  const isDefaultAlignment = config.justifyItems === "stretch" && config.alignItems === "stretch";

  const containerLines = [
    ".grid-container {",
    "  display: grid;",
    `  grid-template-columns: repeat(${config.cols}, 1fr);`,
    `  grid-template-rows: repeat(${config.rows}, 1fr);`,
    `  column-gap: ${config.colGap}px;`,
    `  row-gap: ${config.rowGap}px;`,
    `  padding: ${config.padding}px;`,
    ...(!isDefaultAlignment ? [`  justify-items: ${config.justifyItems};`, `  align-items: ${config.alignItems};`] : []),
    "}",
  ];

  const itemRules = items
    .slice(0, visibleCount)
    .map((item, i) => {
      if (isDefaultItem(item)) return null;
      const lines: string[] = [];
      if (item.colSpan > 1)          lines.push(`  grid-column: span ${item.colSpan};`);
      if (item.rowSpan > 1)          lines.push(`  grid-row: span ${item.rowSpan};`);
      if (item.justifySelf !== "auto") lines.push(`  justify-self: ${item.justifySelf};`);
      if (item.alignSelf !== "auto")   lines.push(`  align-self: ${item.alignSelf};`);
      return lines.length ? [`.item-${i + 1} {`, ...lines, "}"].join("\n") : null;
    })
    .filter(Boolean);

  const cssOutput = [...containerLines, ...(itemRules.length ? ["", ...itemRules] : [])].join("\n");

  const handleCopy = async () => {
    await navigator.clipboard.writeText(cssOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const activeItem = selected !== null ? items[selected] : null;

  return (
    <div className="space-y-6">
      {/* ── Preview ── */}
      <section aria-label="Grid preview">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
            Live Preview
          </h3>
          <span className="text-xs text-gray-600 dark:text-gray-400">Click an item to edit its properties</span>
        </div>
        <div
          className="w-full rounded-xl border-2 border-dashed border-violet-300 dark:border-violet-700 bg-violet-50 dark:bg-violet-950/20"
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${config.cols}, 1fr)`,
            gridTemplateRows: `repeat(${config.rows}, 1fr)`,
            columnGap: config.colGap,
            rowGap: config.rowGap,
            padding: config.padding,
            minHeight: 200,
            justifyItems: config.justifyItems,
            alignItems: config.alignItems,
          }}
          onClick={(e) => { if (e.target === e.currentTarget) setSelected(null); }}
        >
          {Array.from({ length: visibleCount }, (_, i) => (
            <div
              key={i}
              onClick={(e) => { e.stopPropagation(); setSelected(selected === i ? null : i); }}
              className={`
                ${CELL_COLORS[i % CELL_COLORS.length]}
                rounded-lg flex flex-col items-center justify-center text-white font-bold text-sm
                shadow cursor-pointer select-none transition-all duration-200 min-h-[36px] relative
                ${selected === i
                  ? "ring-4 ring-white ring-offset-2 ring-offset-violet-200 dark:ring-offset-violet-900 brightness-110"
                  : "hover:brightness-110"}
              `}
              style={{
                gridColumn: items[i].colSpan > 1 ? `span ${items[i].colSpan}` : undefined,
                gridRow:    items[i].rowSpan > 1 ? `span ${items[i].rowSpan}` : undefined,
                justifySelf: items[i].justifySelf !== "auto" ? items[i].justifySelf : undefined,
                alignSelf:   items[i].alignSelf   !== "auto" ? items[i].alignSelf   : undefined,
              }}
            >
              {i + 1}
              {!isDefaultItem(items[i]) && (
                <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-white dark:bg-slate-950 rounded-full border-2 border-violet-400" />
              )}
            </div>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* ── Left: controls ── */}
        <div className="space-y-5">

          {/* Container controls */}
          <section aria-label="Grid container controls">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
              Container
            </h3>
            <div className="space-y-3">
              <RangeControl label="Columns" value={config.cols} min={1} max={6}
                onChange={(v) => { setC("cols", v); setSelected(null); }} />
              <RangeControl label="Rows" value={config.rows} min={1} max={6}
                onChange={(v) => { setC("rows", v); setSelected(null); }} />
              <RangeControl label="Column Gap" value={config.colGap} min={0} max={40} unit="px"
                onChange={(v) => setC("colGap", v)} />
              <RangeControl label="Row Gap" value={config.rowGap} min={0} max={40} unit="px"
                onChange={(v) => setC("rowGap", v)} />
              <RangeControl label="Padding" value={config.padding} min={0} max={40} unit="px"
                onChange={(v) => setC("padding", v)} />

              <ControlGroup label="justify-items">
                {PLACE_VALUES.map((v) => (
                  <Chip key={v} label={v} active={config.justifyItems === v}
                    onClick={() => setC("justifyItems", v)} />
                ))}
              </ControlGroup>

              <ControlGroup label="align-items">
                {PLACE_VALUES.map((v) => (
                  <Chip key={v} label={v} active={config.alignItems === v}
                    onClick={() => setC("alignItems", v)} />
                ))}
              </ControlGroup>
            </div>
          </section>

          {/* Per-item controls */}
          <section aria-label="Item controls">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
              Item Properties
            </h3>

            {activeItem ? (
              <div className="border border-violet-200 dark:border-violet-800 bg-violet-50/60 dark:bg-violet-950/20 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`w-4 h-4 rounded ${CELL_COLORS[selected! % CELL_COLORS.length]}`} />
                    <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">Item {selected! + 1}</span>
                  </div>
                  {!isDefaultItem(activeItem) && (
                    <button onClick={() => resetItem(selected!)}
                      className="text-xs text-violet-500 hover:text-violet-700 dark:text-violet-400 dark:hover:text-violet-300 font-medium">
                      Reset
                    </button>
                  )}
                </div>

                <ControlGroup label={`grid-column: span ${activeItem.colSpan}`}>
                  <input type="range" min={1} max={config.cols} value={activeItem.colSpan}
                    onChange={(e) => setItemProp(selected!, "colSpan", parseInt(e.target.value))}
                    className="w-full accent-violet-600" />
                </ControlGroup>

                <ControlGroup label={`grid-row: span ${activeItem.rowSpan}`}>
                  <input type="range" min={1} max={config.rows} value={activeItem.rowSpan}
                    onChange={(e) => setItemProp(selected!, "rowSpan", parseInt(e.target.value))}
                    className="w-full accent-violet-600" />
                </ControlGroup>

                <ControlGroup label="justify-self">
                  {SELF_VALUES.map((v) => (
                    <Chip key={v} label={v} active={activeItem.justifySelf === v}
                      onClick={() => setItemProp(selected!, "justifySelf", v)} />
                  ))}
                </ControlGroup>

                <ControlGroup label="align-self">
                  {SELF_VALUES.map((v) => (
                    <Chip key={v} label={v} active={activeItem.alignSelf === v}
                      onClick={() => setItemProp(selected!, "alignSelf", v)} />
                  ))}
                </ControlGroup>
              </div>
            ) : (
              <div className="border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl p-6 text-center">
                <p className="text-sm text-slate-400 dark:text-slate-500">
                  Click any item in the preview above<br />to edit its individual properties
                </p>
              </div>
            )}
          </section>
        </div>

        {/* ── Right: CSS output ── */}
        <section aria-label="Generated CSS" className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
              CSS Output
            </h3>
            <button onClick={handleCopy}
              className="text-xs px-3 py-1 rounded-md bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300 hover:bg-violet-200 dark:hover:bg-violet-900/60 transition-colors">
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
          <pre className="bg-gray-900 text-green-400 rounded-xl p-4 text-sm font-mono overflow-x-auto leading-relaxed min-h-[200px]">
            {cssOutput}
          </pre>
          {itemRules.length > 0 && (
            <p className="text-xs text-gray-600 dark:text-gray-400">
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
      <span className="text-xs font-mono text-slate-500 dark:text-slate-400 mb-1 block">{label}</span>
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
          ? "bg-violet-600 text-white shadow-sm"
          : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-violet-50 dark:hover:bg-violet-950/20 hover:text-violet-700 dark:hover:text-violet-300"
      }`}
    >
      {label}
    </button>
  );
}

function RangeControl({ label, value, min, max, unit = "", onChange }: {
  label: string; value: number; min: number; max: number; unit?: string;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="flex justify-between mb-1">
        <span className="text-xs font-mono text-slate-500 dark:text-slate-400">{label}</span>
        <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">{value}{unit}</span>
      </div>
      <input type="range" min={min} max={max} value={value}
        onChange={(e) => onChange(parseInt(e.target.value))}
        className="w-full accent-violet-600" />
    </div>
  );
}
