"use client";

import React, { useState, useEffect } from "react";

// ─── Shared micro-components ───────────────────────────────────────────────────

const Badge = ({ label }: { label: string }) => (
  <span className="inline-block font-mono font-bold text-xs px-2.5 py-1 rounded-lg bg-purple-100 text-purple-700">
    {label}
  </span>
);

const CodeBlock = ({ code }: { code: string }) => (
  <pre className="bg-gray-900 text-gray-100 rounded-xl p-4 text-xs font-mono leading-relaxed overflow-x-auto whitespace-pre">
    {code}
  </pre>
);

const COLORS = ["bg-indigo-400", "bg-purple-400", "bg-pink-400", "bg-blue-400", "bg-emerald-400", "bg-amber-400"];

const Box = ({ n, label, className = "", style = {} }: { n: number; label?: string; className?: string; style?: React.CSSProperties }) => (
  <div
    className={`${COLORS[(n - 1) % COLORS.length]} rounded flex items-center justify-center text-white font-bold select-none ${className}`}
    style={{ fontSize: 10, minHeight: 28, minWidth: 24, ...style }}
  >
    {label ?? n}
  </div>
);

const ValCard = ({ value, desc, children }: { value: string; desc: string; children: React.ReactNode }) => (
  <div className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden flex flex-col">
    <div className="p-2 flex-1">{children}</div>
    <div className="px-2.5 pb-2.5">
      <code className="text-[11px] text-purple-700 font-mono font-bold leading-none">{value}</code>
      <p className="text-[11px] text-gray-400 mt-0.5 leading-snug">{desc}</p>
    </div>
  </div>
);

const Sec = ({ id, badge, title, desc, children }: {
  id: string; badge: string; title: string;
  desc: React.ReactNode; children: React.ReactNode;
}) => (
  <section id={`grid-${id}`} className="scroll-mt-20 pb-8 border-b border-gray-100 last:border-0 space-y-4">
    <div>
      <Badge label={badge} />
      <h2 className="text-lg font-bold text-gray-900 mt-2 mb-1">{title}</h2>
      <div className="text-sm text-gray-600 leading-relaxed">{desc}</div>
    </div>
    {children}
  </section>
);

const GridDemo = ({ style, count = 6, children }: { style: React.CSSProperties; count?: number; children?: React.ReactNode }) => (
  <div
    className="w-full rounded-lg border-2 border-dashed border-gray-200 bg-gray-50 overflow-hidden"
    style={{ display: "grid", padding: 5, gap: 4, ...style }}
  >
    {children ?? Array.from({ length: count }, (_, i) => <Box key={i} n={i + 1} />)}
  </div>
);

function InteractiveGridDemo<T extends string>({
  values,
  initial,
  render,
  cssLine,
  count = 6,
  children,
}: {
  values: readonly T[];
  initial: T;
  render: (val: T) => React.CSSProperties;
  cssLine: (val: T) => string;
  count?: number;
  children?: (val: T) => React.ReactNode;
}) {
  const [active, setActive] = useState<T>(initial);
  return (
    <div className="bg-purple-50 border border-purple-100 rounded-xl p-4 space-y-3">
      <div className="flex flex-wrap gap-2">
        {values.map((v) => (
          <button
            key={v}
            onClick={() => setActive(v)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all ${
              active === v
                ? "bg-purple-600 text-white shadow-sm"
                : "bg-white border border-gray-200 text-gray-600 hover:border-purple-300"
            }`}
          >
            {v}
          </button>
        ))}
      </div>
      <div
        className="w-full rounded-xl border-2 border-purple-200 bg-white transition-all duration-300"
        style={{ display: "grid", padding: 8, gap: 6, minHeight: 80, ...render(active) }}
      >
        {children ? children(active) : Array.from({ length: count }, (_, i) => <Box key={i} n={i + 1} />)}
      </div>
      <p className="text-xs font-mono text-gray-500">
        <span className="text-gray-400">live:</span>{" "}
        <span className="text-purple-600 font-bold">{cssLine(active)}</span>
      </p>
    </div>
  );
}

// ─── Table of Contents ─────────────────────────────────────────────────────────

const TOC = [
  { id: "intro",    label: "What is CSS Grid?" },
  { id: "cols",     label: "grid-template-columns" },
  { id: "rows",     label: "grid-template-rows" },
  { id: "fr",       label: "fr + repeat()" },
  { id: "gap",      label: "gap" },
  { id: "col-row",  label: "grid-column / grid-row" },
  { id: "areas",    label: "grid-template-areas" },
  { id: "auto",     label: "auto-fill vs auto-fit" },
  { id: "minmax",   label: "minmax()" },
  { id: "align",    label: "justify/align-items" },
  { id: "dense",    label: "grid-auto-flow: dense" },
  { id: "implicit", label: "Implicit grid" },
];

// ─── Main component ────────────────────────────────────────────────────────────

export const GridLearn: React.FC = () => {
  const [activeId, setActiveId] = useState(TOC[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id.slice("grid-".length));
          }
        }
      },
      { rootMargin: "-80px 0px -75% 0px", threshold: 0 }
    );
    TOC.forEach(({ id }) => {
      const el = document.getElementById(`grid-${id}`);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Mobile: horizontal scrollable pill nav */}
      <nav className="md:hidden flex gap-2 flex-wrap mb-4" aria-label="CSS Grid sections">
        {TOC.map(({ id, label }) => (
          <a
            key={id}
            href={`#grid-${id}`}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              activeId === id
                ? "bg-purple-600 text-white"
                : "bg-purple-50 text-purple-700 hover:bg-purple-100"
            }`}
          >
            {label}
          </a>
        ))}
      </nav>

      <div className="flex gap-8">
        {/* Desktop sticky sidebar */}
        <aside className="hidden md:block w-44 shrink-0">
          <nav className="sticky top-20" aria-label="CSS Grid sections">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-3 px-3">
              On this page
            </p>
            <ul className="space-y-0.5">
              {TOC.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#grid-${id}`}
                    className={`block pl-3 pr-2 py-1.5 rounded-r-lg text-xs transition-colors border-l-2 ${
                      activeId === id
                        ? "border-purple-500 bg-purple-50 text-purple-700 font-semibold"
                        : "border-transparent text-gray-500 hover:text-gray-800 hover:bg-gray-50"
                    }`}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {/* Scrollable content */}
        <div className="flex-1 min-w-0 space-y-8">

          {/* ── 1. Intro ───────────────────────────────────────── */}
          <Sec id="intro" badge="display: grid" title="What is CSS Grid?" desc={
            <>
              CSS Grid is a <strong>two-dimensional</strong> layout model — it lets you control both rows <em>and</em> columns simultaneously.
              Add <code className="text-purple-600 text-xs bg-purple-50 px-1 rounded">display: grid</code> to a container and define your tracks.
              Grid is perfect for full-page layouts, card grids, dashboards, and any design that needs precise row <em>and</em> column control.
            </>
          }>
            <div className="bg-purple-50 border border-purple-100 rounded-xl p-5">
              <p className="text-xs font-bold text-purple-700 uppercase tracking-wide mb-4">Grid vs Flexbox</p>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-white rounded-lg border border-purple-100 p-3">
                  <p className="text-xs font-bold text-indigo-600 mb-2">Flexbox — 1 dimension</p>
                  <div className="flex gap-2 items-center">
                    {[1, 2, 3].map((n) => <Box key={n} n={n} style={{ flexGrow: 1, height: 32 }} />)}
                  </div>
                  <p className="text-[11px] text-gray-400 mt-2">Controls a single row or column</p>
                </div>
                <div className="bg-white rounded-lg border border-purple-100 p-3">
                  <p className="text-xs font-bold text-purple-600 mb-2">CSS Grid — 2 dimensions</p>
                  <div className="grid grid-cols-3 gap-2">
                    {[1, 2, 3, 4, 5, 6].map((n) => <Box key={n} n={n} style={{ height: 28 }} />)}
                  </div>
                  <p className="text-[11px] text-gray-400 mt-2">Controls rows AND columns at once</p>
                </div>
              </div>
            </div>
            <CodeBlock code={`.container {
  display: grid;                      /* enables CSS Grid */
  grid-template-columns: 1fr 1fr 1fr; /* 3 equal columns */
  gap: 16px;                          /* spacing between cells */
}`} />
          </Sec>

          {/* ── 2. grid-template-columns ───────────────────────── */}
          <Sec id="cols" badge="grid-template-columns" title="Grid Template Columns" desc="Defines the number and width of columns. Values can be pixels, percentages, fr units, auto, or any combination.">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {([
                { v: "200px 200px", d: "Two fixed 200px columns" },
                { v: "1fr 2fr", d: "First column half the width of second" },
                { v: "repeat(3, 1fr)", d: "Three equal columns" },
                { v: "100px 1fr 100px", d: "Fixed sidebars, fluid center" },
              ] as { v: string; d: string }[]).map(({ v, d }) => (
                <ValCard key={v} value={v} desc={d}>
                  <GridDemo style={{ gridTemplateColumns: v }} count={6} />
                </ValCard>
              ))}
            </div>
            <CodeBlock code={`.container {
  display: grid;
  grid-template-columns: repeat(3, 1fr); /* 3 equal columns */
  grid-template-columns: 100px 1fr 100px; /* sidebar layout */
  grid-template-columns: 200px auto; /* fixed + fill remaining */
}`} />
          </Sec>

          {/* ── 3. grid-template-rows ──────────────────────────── */}
          <Sec id="rows" badge="grid-template-rows / grid-auto-rows" title="Grid Template Rows" desc={
            <>
              <code className="text-purple-600 text-xs bg-purple-50 px-1 rounded">grid-template-rows</code> defines explicit rows with specific heights.
              <code className="text-purple-600 text-xs bg-purple-50 px-1 rounded ml-1">grid-auto-rows</code> sets the height for <em>implicitly</em> generated rows — ones created automatically when items overflow the defined rows.
            </>
          }>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <ValCard value="grid-template-rows: 60px 120px" desc="Row 1 is 60px, row 2 is 120px — explicit">
                <GridDemo style={{ gridTemplateColumns: "repeat(3, 1fr)", gridTemplateRows: "40px 70px" }} count={6} />
              </ValCard>
              <ValCard value="grid-auto-rows: 60px" desc="Every implicitly created row is 60px tall">
                <GridDemo style={{ gridTemplateColumns: "repeat(3, 1fr)", gridAutoRows: "50px" }} count={6} />
              </ValCard>
            </div>
            <CodeBlock code={`.container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);

  grid-template-rows: 80px 160px; /* explicit row heights */
  grid-auto-rows: 80px;           /* implicit rows (overflow) use this */
}`} />
          </Sec>

          {/* ── 4. fr + repeat() ───────────────────────────────── */}
          <Sec id="fr" badge="fr + repeat()" title="The fr Unit & repeat()" desc={
            <>
              <code className="text-purple-600 text-xs bg-purple-50 px-1 rounded">fr</code> (fraction) distributes available space proportionally — like <code className="text-indigo-600 text-xs bg-indigo-50 px-1 rounded">flex-grow</code> for tracks.
              <code className="text-purple-600 text-xs bg-purple-50 px-1 rounded ml-1">repeat(count, size)</code> is shorthand to avoid repeating the same value.
            </>
          }>
            <InteractiveGridDemo
              values={["1fr 1fr 1fr", "1fr 2fr 1fr", "2fr 1fr", "1fr 1fr 1fr 1fr"] as const}
              initial="1fr 1fr 1fr"
              render={(v) => ({ gridTemplateColumns: v })}
              cssLine={(v) => `grid-template-columns: ${v};`}
            />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <ValCard value="1fr 1fr 1fr" desc="Three equal fractions of available space">
                <GridDemo style={{ gridTemplateColumns: "1fr 1fr 1fr" }} count={6} />
              </ValCard>
              <ValCard value="2fr 1fr 1fr" desc="First column takes half the space">
                <GridDemo style={{ gridTemplateColumns: "2fr 1fr 1fr" }} count={6} />
              </ValCard>
              <ValCard value="repeat(4, 1fr)" desc="Four equal columns — shorthand for 1fr 1fr 1fr 1fr">
                <GridDemo style={{ gridTemplateColumns: "repeat(4, 1fr)" }} count={8} />
              </ValCard>
            </div>
            <CodeBlock code={`.container {
  display: grid;
  grid-template-columns: repeat(3, 1fr); /* shorthand for 1fr 1fr 1fr */
  grid-template-columns: 2fr 1fr;        /* left gets 2/3, right 1/3 */
}`} />
          </Sec>

          {/* ── 5. gap ─────────────────────────────────────────── */}
          <Sec id="gap" badge="gap" title="Gap" desc="Adds space between grid tracks (rows and columns). Use gap for both directions at once, or row-gap/column-gap individually.">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {([
                { v: "gap: 0", g: 0, d: "No space between cells" },
                { v: "gap: 8px", g: 8, d: "8px in all directions" },
                { v: "gap: 4px 16px", style: { rowGap: 4, columnGap: 16 }, d: "4px rows, 16px columns" },
              ] as { v: string; g?: number; style?: object; d: string }[]).map(({ v, g, style, d }) => (
                <ValCard key={v} value={v} desc={d}>
                  <GridDemo style={{ gridTemplateColumns: "repeat(3, 1fr)", gap: g, ...style }} count={6} />
                </ValCard>
              ))}
            </div>
            <CodeBlock code={`.container {
  display: grid;
  gap: 16px;            /* both row-gap and column-gap */
  row-gap: 8px;         /* only between rows */
  column-gap: 24px;     /* only between columns */
}`} />
          </Sec>

          {/* ── 6. grid-column / grid-row ──────────────────────── */}
          <Sec id="col-row" badge="grid-column / grid-row" title="Placing Items" desc={
            <>
              Items can span multiple columns or rows using <code className="text-purple-600 text-xs bg-purple-50 px-1 rounded">grid-column: span N</code> or placed precisely with line numbers like <code className="text-purple-600 text-xs bg-purple-50 px-1 rounded">grid-column: 2 / 4</code> (start at line 2, end at line 4 — spanning 2 tracks).
            </>
          }>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <ValCard value="grid-column: span 3" desc="Item stretches across all 3 columns">
                <GridDemo style={{ gridTemplateColumns: "repeat(3, 1fr)" }} count={0}>
                  <div className="bg-purple-500 rounded flex items-center justify-center text-white font-bold text-[10px]" style={{ gridColumn: "span 3", minHeight: 28 }}>Header (span 3)</div>
                  <Box n={2} />
                  <Box n={3} />
                  <Box n={4} />
                </GridDemo>
              </ValCard>
              <ValCard value="grid-column: 2 / 4" desc="Starts at line 2, ends at line 4 — spans 2 columns">
                <GridDemo style={{ gridTemplateColumns: "repeat(4, 1fr)" }} count={0}>
                  <Box n={1} />
                  <div className="bg-purple-500 rounded flex items-center justify-center text-white font-bold text-[10px]" style={{ gridColumn: "2 / 4", minHeight: 28 }}>2→4</div>
                  <Box n={4} />
                  <Box n={5} />
                  <Box n={6} />
                  <Box n={7} />
                  <Box n={8} />
                </GridDemo>
              </ValCard>
              <ValCard value="grid-row: span 2" desc="Item spans 2 rows tall">
                <GridDemo style={{ gridTemplateColumns: "repeat(2, 1fr)", gridAutoRows: "40px" }} count={0}>
                  <div className="bg-purple-500 rounded flex items-center justify-center text-white font-bold text-[10px]" style={{ gridRow: "span 2" }}>Tall</div>
                  <Box n={2} />
                  <Box n={3} />
                  <Box n={4} />
                </GridDemo>
              </ValCard>
              <ValCard value="grid-column: 1 / -1" desc="-1 means the last line — always spans full width">
                <GridDemo style={{ gridTemplateColumns: "repeat(3, 1fr)" }} count={0}>
                  <div className="bg-indigo-500 rounded flex items-center justify-center text-white font-bold text-[10px]" style={{ gridColumn: "1 / -1", minHeight: 28 }}>Full Width</div>
                  <Box n={2} />
                  <Box n={3} />
                  <Box n={4} />
                </GridDemo>
              </ValCard>
            </div>
            <CodeBlock code={`.header  { grid-column: 1 / -1; }  /* spans all columns */
.sidebar { grid-column: span 1; grid-row: span 2; }
.main    { grid-column: 2 / 4; }   /* from line 2 to line 4 (2 tracks) */`} />
          </Sec>

          {/* ── 7. grid-template-areas ─────────────────────────── */}
          <Sec id="areas" badge="grid-template-areas" title="Template Areas" desc="Defines named regions in a visual ASCII-art-like syntax. Each string is one row; each word is a cell name. An item is placed by setting grid-area to its name.">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <ValCard value='"header header" "sidebar main" "footer footer"' desc="Classic holy-grail layout">
                <div
                  className="w-full rounded-lg border-2 border-dashed border-gray-200 bg-gray-50 overflow-hidden"
                  style={{
                    display: "grid",
                    gridTemplateAreas: '"header header" "sidebar main" "footer footer"',
                    gridTemplateColumns: "1fr 2fr",
                    gap: 4,
                    padding: 5,
                  }}
                >
                  <div className="bg-indigo-500 rounded flex items-center justify-center text-white font-bold text-[10px]" style={{ gridArea: "header", minHeight: 24 }}>header</div>
                  <div className="bg-purple-400 rounded flex items-center justify-center text-white font-bold text-[10px]" style={{ gridArea: "sidebar", minHeight: 32 }}>sidebar</div>
                  <div className="bg-pink-400 rounded flex items-center justify-center text-white font-bold text-[10px]" style={{ gridArea: "main", minHeight: 32 }}>main</div>
                  <div className="bg-indigo-300 rounded flex items-center justify-center text-white font-bold text-[10px]" style={{ gridArea: "footer", minHeight: 24 }}>footer</div>
                </div>
              </ValCard>
              <ValCard value='"nav nav" "hero hero" "a b"' desc="Full-width nav, hero, then two columns">
                <div
                  className="w-full rounded-lg border-2 border-dashed border-gray-200 bg-gray-50 overflow-hidden"
                  style={{
                    display: "grid",
                    gridTemplateAreas: '"nav nav" "hero hero" "a b"',
                    gridTemplateColumns: "1fr 1fr",
                    gap: 4,
                    padding: 5,
                  }}
                >
                  <div className="bg-indigo-500 rounded flex items-center justify-center text-white font-bold text-[10px]" style={{ gridArea: "nav", minHeight: 22 }}>nav</div>
                  <div className="bg-purple-400 rounded flex items-center justify-center text-white font-bold text-[10px]" style={{ gridArea: "hero", minHeight: 30 }}>hero</div>
                  <div className="bg-pink-300 rounded flex items-center justify-center text-white font-bold text-[10px]" style={{ gridArea: "a", minHeight: 26 }}>a</div>
                  <div className="bg-blue-300 rounded flex items-center justify-center text-white font-bold text-[10px]" style={{ gridArea: "b", minHeight: 26 }}>b</div>
                </div>
              </ValCard>
            </div>
            <CodeBlock code={`.container {
  display: grid;
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";
  grid-template-columns: 1fr 3fr;
}

.header  { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main    { grid-area: main; }
.footer  { grid-area: footer; }`} />
          </Sec>

          {/* ── 8. auto-fill vs auto-fit ───────────────────────── */}
          <Sec id="auto" badge="auto-fill vs auto-fit" title="auto-fill vs auto-fit" desc={
            <>
              Both create as many columns as fit. The difference shows up when there are <strong>fewer items than columns</strong>:
              <code className="text-purple-600 text-xs bg-purple-50 px-1 rounded ml-1">auto-fill</code> keeps empty column tracks,
              <code className="text-purple-600 text-xs bg-purple-50 px-1 rounded ml-1">auto-fit</code> collapses them so existing items grow to fill the container.
            </>
          }>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <ValCard value="auto-fill" desc="Empty columns are preserved — items don't grow beyond min size">
                <GridDemo style={{ gridTemplateColumns: "repeat(auto-fill, minmax(40px, 1fr))" }} count={3} />
              </ValCard>
              <ValCard value="auto-fit" desc="Empty columns collapse — items grow to fill the full width">
                <GridDemo style={{ gridTemplateColumns: "repeat(auto-fit, minmax(40px, 1fr))" }} count={3} />
              </ValCard>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800">
              <p className="font-semibold text-xs uppercase tracking-wide mb-1">When does the difference matter?</p>
              <p className="text-xs leading-relaxed">When there are fewer items than would fill the container. With a full grid both behave identically. Use <strong>auto-fit</strong> when you want items to expand; use <strong>auto-fill</strong> when you want consistent column widths regardless of item count.</p>
            </div>
            <CodeBlock code={`/* Responsive column grid — no media queries needed */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
}`} />
          </Sec>

          {/* ── 9. minmax() ────────────────────────────────────── */}
          <Sec id="minmax" badge="minmax()" title="minmax()" desc={
            <>
              <code className="text-purple-600 text-xs bg-purple-50 px-1 rounded">minmax(min, max)</code> defines a size range for a track.
              A column set to <code className="text-purple-600 text-xs bg-purple-50 px-1 rounded">minmax(150px, 1fr)</code> is always <em>at least</em> 150px wide but grows proportionally when extra space is available.
            </>
          }>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <ValCard value="minmax(60px, 1fr)" desc="Each column: min 60px, grows to fill">
                <GridDemo style={{ gridTemplateColumns: "repeat(3, minmax(30px, 1fr))" }} count={6} />
              </ValCard>
              <ValCard value="minmax(0, 2fr) minmax(0, 1fr)" desc="Left column always twice as wide">
                <GridDemo style={{ gridTemplateColumns: "minmax(0, 2fr) minmax(0, 1fr)" }} count={4} />
              </ValCard>
              <ValCard value="auto-fit + minmax" desc="Responsive: adds columns as space allows">
                <GridDemo style={{ gridTemplateColumns: "repeat(auto-fit, minmax(30px, 1fr))" }} count={5} />
              </ValCard>
            </div>
            <CodeBlock code={`/* The classic responsive grid — no media queries */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
}
/* Each column is at least 200px. When the container
   is wide enough for another column, one is added. */`} />
          </Sec>

          {/* ── 10. justify-items / align-items / place-items ──── */}
          <Sec id="align" badge="justify-items / align-items / place-items" title="Item Alignment Inside Cells" desc={
            <>
              <code className="text-purple-600 text-xs bg-purple-50 px-1 rounded">justify-items</code> aligns items horizontally inside their cell.
              <code className="text-purple-600 text-xs bg-purple-50 px-1 rounded ml-1">align-items</code> aligns items vertically inside their cell.
              <code className="text-purple-600 text-xs bg-purple-50 px-1 rounded ml-1">place-items</code> is the shorthand for both.
            </>
          }>
            <InteractiveGridDemo
              values={["start", "end", "center", "stretch"] as const}
              initial="stretch"
              render={(v) => ({ gridTemplateColumns: "repeat(3, 1fr)", gridAutoRows: "60px", placeItems: v })}
              cssLine={(v) => `place-items: ${v};`}
              count={6}
            />
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {([
                { v: "start", d: "Pinned to top-left of cell" },
                { v: "end", d: "Pinned to bottom-right of cell" },
                { v: "center", d: "Centered in cell" },
                { v: "stretch", d: "Fills entire cell (default)" },
              ] as const).map(({ v, d }) => (
                <ValCard key={v} value={`place-items: ${v}`} desc={d}>
                  <div
                    className="w-full rounded-lg border-2 border-dashed border-gray-200 bg-gray-50 overflow-hidden"
                    style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gridAutoRows: "36px", placeItems: v, gap: 3, padding: 4 }}
                  >
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <div key={n} className={`${COLORS[(n - 1) % COLORS.length]} rounded flex items-center justify-center text-white font-bold`} style={{ width: 18, height: 18, fontSize: 9 }}>{n}</div>
                    ))}
                  </div>
                </ValCard>
              ))}
            </div>
            <CodeBlock code={`.container {
  display: grid;
  place-items: center;       /* align-items + justify-items */
  /* justify-items: center; — horizontal only */
  /* align-items: center;   — vertical only   */
}`} />
          </Sec>

          {/* ── 11. grid-auto-flow: dense ──────────────────────── */}
          <Sec id="dense" badge="grid-auto-flow: dense" title="Dense Auto Placement" desc="When large items leave holes (because smaller items can't fit next to them), grid-auto-flow: dense backfills those gaps by placing smaller items earlier in the grid.">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <ValCard value="grid-auto-flow: row (default)" desc="Items placed in order — gaps remain">
                <div
                  className="w-full rounded-lg border-2 border-dashed border-gray-200 bg-gray-50 overflow-hidden"
                  style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gridAutoRows: "36px", gridAutoFlow: "row", gap: 4, padding: 5 }}
                >
                  <div className="bg-purple-500 rounded flex items-center justify-center text-white font-bold text-[10px]" style={{ gridColumn: "span 2" }}>wide</div>
                  <Box n={2} />
                  <Box n={3} />
                  <div className="bg-purple-500 rounded flex items-center justify-center text-white font-bold text-[10px]" style={{ gridColumn: "span 2" }}>wide</div>
                  <Box n={5} />
                </div>
              </ValCard>
              <ValCard value="grid-auto-flow: dense" desc="Small items backfill gaps — compact layout">
                <div
                  className="w-full rounded-lg border-2 border-dashed border-gray-200 bg-gray-50 overflow-hidden"
                  style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gridAutoRows: "36px", gridAutoFlow: "dense", gap: 4, padding: 5 }}
                >
                  <div className="bg-purple-500 rounded flex items-center justify-center text-white font-bold text-[10px]" style={{ gridColumn: "span 2" }}>wide</div>
                  <Box n={2} />
                  <Box n={3} />
                  <div className="bg-purple-500 rounded flex items-center justify-center text-white font-bold text-[10px]" style={{ gridColumn: "span 2" }}>wide</div>
                  <Box n={5} />
                </div>
              </ValCard>
            </div>
            <CodeBlock code={`.container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-auto-flow: dense; /* backfill gaps with smaller items */
}
/* ⚠ Visual order may differ from source order — check accessibility */`} />
          </Sec>

          {/* ── 12. Implicit grid ──────────────────────────────── */}
          <Sec id="implicit" badge="grid-auto-rows / grid-auto-columns" title="Implicit Grid" desc={
            <>
              When items overflow your defined rows or columns, CSS Grid <em>implicitly</em> creates new tracks sized by content.
              <code className="text-purple-600 text-xs bg-purple-50 px-1 rounded ml-1">grid-auto-rows</code> and <code className="text-purple-600 text-xs bg-purple-50 px-1 rounded">grid-auto-columns</code> let you control the size of those auto-generated tracks.
            </>
          }>
            <div className="bg-purple-50 border border-purple-100 rounded-xl p-4">
              <p className="text-xs font-bold text-purple-700 mb-3">Explicit vs Implicit Tracks</p>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-500 mb-2 font-medium">Only 2 rows defined — extra rows are implicit (auto-sized)</p>
                  <div
                    className="rounded-lg border-2 border-dashed border-purple-200 bg-white overflow-hidden"
                    style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gridTemplateRows: "40px 40px", gap: 4, padding: 5 }}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                      <div key={n} className={`${COLORS[(n - 1) % COLORS.length]} rounded flex items-center justify-center text-white font-bold ${n <= 6 ? "opacity-100" : "opacity-40"}`} style={{ fontSize: 10, minHeight: n > 6 ? 20 : 40 }}>{n}</div>
                    ))}
                  </div>
                  <p className="text-[10px] text-gray-400 mt-1">Items 7–9 create implicit rows (content height)</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-2 font-medium">grid-auto-rows: 40px — implicit rows match explicit ones</p>
                  <GridDemo style={{ gridTemplateColumns: "repeat(3, 1fr)", gridAutoRows: "40px" }} count={9} />
                </div>
              </div>
            </div>
            <CodeBlock code={`.container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: 80px 80px; /* only 2 rows defined explicitly */
  grid-auto-rows: 80px;          /* all extra rows get this height */
}`} />
          </Sec>

        </div>
      </div>
    </>
  );
};
