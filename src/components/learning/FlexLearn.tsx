"use client";

import React, { useState, useEffect } from "react";

// ─── Shared micro-components ───────────────────────────────────────────────────

const Badge = ({ label }: { label: string }) => (
  <span className="inline-block font-mono font-bold text-xs px-2.5 py-1 rounded-lg bg-indigo-100 text-indigo-700">
    {label}
  </span>
);

const CodeBlock = ({ code }: { code: string }) => (
  <pre className="bg-gray-900 text-gray-100 rounded-xl p-4 text-xs font-mono leading-relaxed overflow-x-auto whitespace-pre">
    {code}
  </pre>
);

const COLORS = ["bg-indigo-400", "bg-purple-400", "bg-pink-400", "bg-blue-400", "bg-emerald-400"];

const Box = ({ n, w = 28, h = 28 }: { n: number; w?: number; h?: number }) => (
  <div
    className={`${COLORS[(n - 1) % COLORS.length]} rounded flex items-center justify-center text-white font-bold select-none shrink-0`}
    style={{ width: w, height: h, fontSize: 10 }}
  >
    {n}
  </div>
);

const MiniDemo = ({ style, count = 3, h = 28, w = 28 }: { style: React.CSSProperties; count?: number; h?: number; w?: number }) => (
  <div
    className="w-full rounded-lg border-2 border-dashed border-gray-200 bg-gray-50 overflow-hidden"
    style={{ display: "flex", minHeight: 56, padding: 5, ...style }}
  >
    {Array.from({ length: count }, (_, i) => <Box key={i} n={i + 1} h={h} w={w} />)}
  </div>
);

const ValCard = ({ value, desc, children }: { value: string; desc: string; children: React.ReactNode }) => (
  <div className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden flex flex-col">
    <div className="p-2 flex-1">{children}</div>
    <div className="px-2.5 pb-2.5">
      <code className="text-[11px] text-indigo-700 font-mono font-bold leading-none">{value}</code>
      <p className="text-[11px] text-gray-400 mt-0.5 leading-snug">{desc}</p>
    </div>
  </div>
);

const Sec = ({ id, badge, title, desc, children }: {
  id: string; badge: string; title: string;
  desc: React.ReactNode; children: React.ReactNode;
}) => (
  <section id={`flex-${id}`} className="scroll-mt-20 pb-8 border-b border-gray-100 last:border-0 space-y-4">
    <div>
      <Badge label={badge} />
      <h2 className="text-lg font-bold text-gray-900 mt-2 mb-1">{title}</h2>
      <div className="text-sm text-gray-600 leading-relaxed">{desc}</div>
    </div>
    {children}
  </section>
);

function InteractiveDemo<T extends string>({
  values,
  initial,
  render,
  cssLine,
}: {
  values: readonly T[];
  initial: T;
  render: (val: T) => React.CSSProperties;
  cssLine: (val: T) => string;
}) {
  const [active, setActive] = useState<T>(initial);
  return (
    <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 space-y-3">
      <div className="flex flex-wrap gap-2">
        {values.map((v) => (
          <button
            key={v}
            onClick={() => setActive(v)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all ${
              active === v
                ? "bg-indigo-600 text-white shadow-sm"
                : "bg-white border border-gray-200 text-gray-600 hover:border-indigo-300"
            }`}
          >
            {v}
          </button>
        ))}
      </div>
      <div
        className="w-full rounded-xl border-2 border-indigo-200 bg-white transition-all duration-300"
        style={{ display: "flex", minHeight: 80, padding: 8, gap: 6, ...render(active) }}
      >
        {[1, 2, 3].map((n) => <Box key={n} n={n} w={32} h={32} />)}
      </div>
      <p className="text-xs font-mono text-gray-500">
        <span className="text-gray-400">live:</span>{" "}
        <span className="text-indigo-600 font-bold">{cssLine(active)}</span>
      </p>
    </div>
  );
}

// ─── Table of contents ─────────────────────────────────────────────────────────

const TOC = [
  { id: "intro",         label: "What is Flexbox?" },
  { id: "direction",     label: "flex-direction" },
  { id: "justify",       label: "justify-content" },
  { id: "align-items",   label: "align-items" },
  { id: "wrap",          label: "flex-wrap" },
  { id: "align-content", label: "align-content" },
  { id: "gap",           label: "gap" },
  { id: "grow",          label: "flex-grow" },
  { id: "shrink",        label: "flex-shrink" },
  { id: "shorthand",     label: "flex shorthand" },
  { id: "align-self",    label: "align-self" },
  { id: "order",         label: "order" },
];

// ─── Main component ────────────────────────────────────────────────────────────

export const FlexLearn: React.FC = () => {
  const [activeId, setActiveId] = useState(TOC[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id.slice("flex-".length));
          }
        }
      },
      { rootMargin: "-80px 0px -75% 0px", threshold: 0 }
    );
    TOC.forEach(({ id }) => {
      const el = document.getElementById(`flex-${id}`);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Mobile: horizontal scrollable pill nav */}
      <nav className="md:hidden flex gap-2 flex-wrap mb-4" aria-label="Flexbox sections">
        {TOC.map(({ id, label }) => (
          <a
            key={id}
            href={`#flex-${id}`}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              activeId === id
                ? "bg-indigo-600 text-white"
                : "bg-indigo-50 text-indigo-700 hover:bg-indigo-100"
            }`}
          >
            {label}
          </a>
        ))}
      </nav>

      <div className="flex gap-8">
        {/* Desktop sticky sidebar */}
        <aside className="hidden md:block w-44 shrink-0">
          <nav className="sticky top-20" aria-label="Flexbox sections">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-3 px-3">
              On this page
            </p>
            <ul className="space-y-0.5">
              {TOC.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#flex-${id}`}
                    className={`block pl-3 pr-2 py-1.5 rounded-r-lg text-xs transition-colors border-l-2 ${
                      activeId === id
                        ? "border-indigo-500 bg-indigo-50 text-indigo-700 font-semibold"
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
          <Sec id="intro" badge="display: flex" title="What is Flexbox?" desc={
            <>
              Flexbox is a <strong>one-dimensional</strong> layout model — it arranges items in a single row <em>or</em> column at a time.
              Add <code className="text-indigo-600 text-xs bg-indigo-50 px-1 rounded">display: flex</code> to a <strong>container element</strong> and its direct children automatically become <em>flex items</em>.
              It is ideal for navigation bars, button groups, aligned cards, and any UI that needs items distributed along one axis.
            </>
          }>
            <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-5">
              <p className="text-xs font-bold text-indigo-700 uppercase tracking-wide mb-4">The Two Axes</p>
              <div className="relative bg-white rounded-lg border border-indigo-100 p-4" style={{ minHeight: 110 }}>
                <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 flex items-center">
                  <div className="flex-1 h-0.5 bg-indigo-400" />
                  <div className="border-t-[5px] border-b-[5px] border-l-[9px] border-transparent border-l-indigo-400" />
                </div>
                <span className="absolute top-3 left-1/2 -translate-x-1/2 text-xs font-bold text-indigo-600 bg-white px-1">main axis (flex-direction: row)</span>
                <div className="absolute left-1/2 top-6 bottom-4 -translate-x-1/2 flex flex-col items-center">
                  <div className="flex-1 w-0.5 bg-purple-400" />
                  <div className="border-l-[5px] border-r-[5px] border-t-[9px] border-transparent border-t-purple-400" />
                </div>
                <span className="absolute bottom-3 left-[54%] text-xs font-bold text-purple-600 bg-white px-1">cross axis</span>
                <div className="flex gap-3 items-center justify-center h-16">
                  {[1, 2, 3].map((n) => <Box key={n} n={n} w={36} h={36} />)}
                </div>
              </div>
            </div>
            <CodeBlock code={`.container {
  display: flex; /* turns on flexbox */
}
/* All direct children are now flex items */`} />
          </Sec>

          {/* ── 2. flex-direction ──────────────────────────────── */}
          <Sec id="direction" badge="flex-direction" title="Flex Direction" desc="Sets which direction the main axis runs — and therefore which way items flow. Default is row (left to right).">
            <InteractiveDemo
              values={["row", "row-reverse", "column", "column-reverse"] as const}
              initial="row"
              render={(v) => ({ flexDirection: v, gap: 8 })}
              cssLine={(v) => `flex-direction: ${v};`}
            />
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {([
                { v: "row", d: "Left → right (default)" },
                { v: "row-reverse", d: "Right → left" },
                { v: "column", d: "Top → bottom" },
                { v: "column-reverse", d: "Bottom → top" },
              ] as const).map(({ v, d }) => (
                <ValCard key={v} value={v} desc={d}>
                  <MiniDemo style={{ flexDirection: v, gap: 4, alignItems: v.startsWith("column") ? "flex-start" : undefined }} />
                </ValCard>
              ))}
            </div>
            <CodeBlock code={`.container {
  display: flex;
  flex-direction: row; /* row | row-reverse | column | column-reverse */
}`} />
          </Sec>

          {/* ── 3. justify-content ─────────────────────────────── */}
          <Sec id="justify" badge="justify-content" title="Justify Content" desc="Distributes items along the main axis. In a row container this is horizontal alignment; in a column container it is vertical.">
            <InteractiveDemo
              values={["flex-start", "flex-end", "center", "space-between", "space-around", "space-evenly"] as const}
              initial="flex-start"
              render={(v) => ({ justifyContent: v })}
              cssLine={(v) => `justify-content: ${v};`}
            />
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {([
                { v: "flex-start", d: "Packed to start (default)" },
                { v: "flex-end", d: "Packed to end" },
                { v: "center", d: "Centered" },
                { v: "space-between", d: "Max gap, no outer space" },
                { v: "space-around", d: "Equal space each side" },
                { v: "space-evenly", d: "Identical space everywhere" },
              ] as const).map(({ v, d }) => (
                <ValCard key={v} value={v} desc={d}>
                  <MiniDemo style={{ justifyContent: v }} />
                </ValCard>
              ))}
            </div>
            <CodeBlock code={`.container {
  display: flex;
  justify-content: flex-start;
  /* flex-start | flex-end | center
     space-between | space-around | space-evenly */
}`} />
          </Sec>

          {/* ── 4. align-items ─────────────────────────────────── */}
          <Sec id="align-items" badge="align-items" title="Align Items" desc="Aligns items along the cross axis. In a row this controls vertical alignment. The default stretch makes every item as tall as the tallest sibling.">
            <InteractiveDemo
              values={["stretch", "flex-start", "flex-end", "center", "baseline"] as const}
              initial="stretch"
              render={(v) => ({ alignItems: v, gap: 8 })}
              cssLine={(v) => `align-items: ${v};`}
            />
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {([
                { v: "stretch", d: "Fill cross axis (default)" },
                { v: "flex-start", d: "Aligned to start" },
                { v: "flex-end", d: "Aligned to end" },
                { v: "center", d: "Centered" },
                { v: "baseline", d: "Text baseline aligned" },
              ] as const).map(({ v, d }) => (
                <ValCard key={v} value={v} desc={d}>
                  <MiniDemo style={{ alignItems: v, gap: 4, minHeight: 72 }} />
                </ValCard>
              ))}
            </div>
            <CodeBlock code={`.container {
  display: flex;
  align-items: stretch; /* stretch | flex-start | flex-end | center | baseline */
}`} />
          </Sec>

          {/* ── 5. flex-wrap ───────────────────────────────────── */}
          <Sec id="wrap" badge="flex-wrap" title="Flex Wrap" desc="By default all items are forced onto one line. flex-wrap: wrap allows items to flow onto a new line when the container runs out of space.">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {([
                { v: "nowrap", d: "All on one line — items overflow (default)" },
                { v: "wrap", d: "Items wrap to new lines" },
                { v: "wrap-reverse", d: "Items wrap upward" },
              ] as const).map(({ v, d }) => (
                <ValCard key={v} value={v} desc={d}>
                  <div
                    className="w-full rounded-lg border-2 border-dashed border-gray-200 bg-gray-50 overflow-hidden"
                    style={{ display: "flex", flexWrap: v, gap: 4, padding: 5, minHeight: 60 }}
                  >
                    {[1, 2, 3, 4, 5].map((n) => <Box key={n} n={n} w={26} />)}
                  </div>
                </ValCard>
              ))}
            </div>
            <CodeBlock code={`.container {
  display: flex;
  flex-wrap: wrap; /* nowrap | wrap | wrap-reverse */
}`} />
          </Sec>

          {/* ── 6. align-content ───────────────────────────────── */}
          <Sec id="align-content" badge="align-content" title="Align Content" desc={
            <>
              When items wrap into <strong>multiple rows</strong>, <code className="text-indigo-600 text-xs bg-indigo-50 px-1 rounded">align-content</code> distributes those rows on the cross axis — just like <code className="text-indigo-600 text-xs bg-indigo-50 px-1 rounded">justify-content</code> handles items on the main axis.
              Has no effect with a single row (<code className="text-indigo-600 text-xs bg-indigo-50 px-1 rounded">flex-wrap: wrap</code> must be set).
            </>
          }>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {([
                { v: "flex-start", d: "Rows packed to start" },
                { v: "flex-end", d: "Rows packed to end" },
                { v: "center", d: "Rows centered" },
                { v: "space-between", d: "Max space between rows" },
                { v: "space-around", d: "Equal space each side of rows" },
                { v: "stretch", d: "Rows stretch to fill (default)" },
              ] as const).map(({ v, d }) => (
                <ValCard key={v} value={v} desc={d}>
                  <div
                    className="w-full rounded-lg border-2 border-dashed border-gray-200 bg-gray-50"
                    style={{ display: "flex", flexWrap: "wrap", alignContent: v, gap: 3, padding: 5, minHeight: 80 }}
                  >
                    {[1, 2, 3, 4, 5, 6].map((n) => <Box key={n} n={n} w={22} h={22} />)}
                  </div>
                </ValCard>
              ))}
            </div>
            <CodeBlock code={`.container {
  display: flex;
  flex-wrap: wrap; /* required */
  align-content: flex-start;
  /* flex-start | flex-end | center | space-between | space-around | stretch */
}`} />
          </Sec>

          {/* ── 7. gap ─────────────────────────────────────────── */}
          <Sec id="gap" badge="gap" title="Gap" desc="Adds space between flex items without affecting the outer edges. Use gap for both row and column gutters, or row-gap/column-gap individually.">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {([
                { v: "gap: 0", g: 0, d: "No space" },
                { v: "gap: 8px", g: 8, d: "8px between each item" },
                { v: "gap: 20px", g: 20, d: "20px between each item" },
              ] as { v: string; g: number; d: string }[]).map(({ v, g, d }) => (
                <ValCard key={v} value={v} desc={d}>
                  <MiniDemo style={{ gap: g }} />
                </ValCard>
              ))}
            </div>
            <CodeBlock code={`.container {
  display: flex;
  gap: 16px;          /* row-gap + column-gap in one */
  /* row-gap: 8px;    only between wrapped rows */
  /* column-gap: 16px; only between columns */
}`} />
          </Sec>

          {/* ── 8. flex-grow ───────────────────────────────────── */}
          <Sec id="grow" badge="flex-grow" title="Flex Grow" desc="Defines how much free space an item absorbs. Value is a proportion — flex-grow: 2 takes twice as much remaining space as flex-grow: 1. Default is 0 (no growing).">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <ValCard value="all flex-grow: 0" desc="Items keep natural size; space is left over">
                <div className="w-full rounded-lg border-2 border-dashed border-gray-200 bg-gray-50 flex" style={{ gap: 4, padding: 5, minHeight: 56 }}>
                  {[1, 2, 3].map((n) => <Box key={n} n={n} />)}
                </div>
              </ValCard>
              <ValCard value="all flex-grow: 1" desc="Items share remaining space equally">
                <div className="w-full rounded-lg border-2 border-dashed border-gray-200 bg-gray-50 flex" style={{ gap: 4, padding: 5, minHeight: 56 }}>
                  {[1, 2, 3].map((n) => (
                    <div key={n} className={`${COLORS[n - 1]} rounded flex items-center justify-center text-white font-bold`} style={{ flexGrow: 1, height: 28, fontSize: 10 }}>{n}</div>
                  ))}
                </div>
              </ValCard>
              <ValCard value="item 2: flex-grow: 2" desc="Item 2 takes twice the free space">
                <div className="w-full rounded-lg border-2 border-dashed border-gray-200 bg-gray-50 flex" style={{ gap: 4, padding: 5, minHeight: 56 }}>
                  {[1, 2, 3].map((n) => (
                    <div key={n} className={`${COLORS[n - 1]} rounded flex items-center justify-center text-white font-bold`} style={{ flexGrow: n === 2 ? 2 : 1, height: 28, fontSize: 10 }}>{n}</div>
                  ))}
                </div>
              </ValCard>
            </div>
            <CodeBlock code={`.item          { flex-grow: 0; } /* default — does not grow */
.item-fill     { flex-grow: 1; } /* absorbs all free space */
.item-priority { flex-grow: 2; } /* absorbs 2× more than flex-grow:1 siblings */`} />
          </Sec>

          {/* ── 9. flex-shrink ─────────────────────────────────── */}
          <Sec id="shrink" badge="flex-shrink" title="Flex Shrink" desc="Controls how much an item shrinks when the container is too small. Default is 1 (all shrink equally). Set to 0 to prevent an item from ever shrinking.">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <ValCard value="all flex-shrink: 1 (default)" desc="All items shrink proportionally to fit">
                <div className="w-full rounded-lg border-2 border-dashed border-gray-200 bg-gray-50 flex overflow-hidden" style={{ gap: 4, padding: 5, minHeight: 56 }}>
                  {[1, 2, 3].map((n) => (
                    <div key={n} className={`${COLORS[n - 1]} rounded flex items-center justify-center text-white font-bold`} style={{ flexBasis: 80, flexShrink: 1, height: 28, fontSize: 10 }}>{n}</div>
                  ))}
                </div>
              </ValCard>
              <ValCard value="item 2: flex-shrink: 0" desc="Item 2 holds its size; siblings absorb the squeeze">
                <div className="w-full rounded-lg border-2 border-dashed border-gray-200 bg-gray-50 flex overflow-hidden" style={{ gap: 4, padding: 5, minHeight: 56 }}>
                  {[1, 2, 3].map((n) => (
                    <div key={n} className={`${COLORS[n - 1]} rounded flex items-center justify-center text-white font-bold`} style={{ flexBasis: 80, flexShrink: n === 2 ? 0 : 1, height: 28, fontSize: 10 }}>{n}</div>
                  ))}
                </div>
              </ValCard>
            </div>
            <CodeBlock code={`.item       { flex-shrink: 1; } /* default — can shrink */
.no-shrink  { flex-shrink: 0; } /* never shrinks below its basis */`} />
          </Sec>

          {/* ── 10. flex shorthand ─────────────────────────────── */}
          <Sec id="shorthand" badge="flex" title="The flex Shorthand" desc={
            <>
              Combines <code className="text-indigo-600 text-xs bg-indigo-50 px-1 rounded">flex-grow</code>, <code className="text-indigo-600 text-xs bg-indigo-50 px-1 rounded">flex-shrink</code>, and <code className="text-indigo-600 text-xs bg-indigo-50 px-1 rounded">flex-basis</code> into one property.
              The most common value is <code className="text-indigo-600 text-xs bg-indigo-50 px-1 rounded">flex: 1</code> which expands to <code className="text-indigo-600 text-xs bg-indigo-50 px-1 rounded">1 1 0%</code> — items start at zero width and grow equally.
            </>
          }>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <ValCard value="flex: 1" desc="Equal share — expands to 1 1 0%">
                <div className="w-full rounded-lg border-2 border-dashed border-gray-200 bg-gray-50 flex" style={{ gap: 4, padding: 5, minHeight: 56 }}>
                  {[1, 2, 3].map((n) => (
                    <div key={n} className={`${COLORS[n - 1]} rounded flex items-center justify-center text-white font-bold`} style={{ flex: 1, height: 28, fontSize: 10 }}>{n}</div>
                  ))}
                </div>
              </ValCard>
              <ValCard value="flex: 0 0 auto" desc="No grow, no shrink — natural content size">
                <div className="w-full rounded-lg border-2 border-dashed border-gray-200 bg-gray-50 flex" style={{ gap: 4, padding: 5, minHeight: 56 }}>
                  {[1, 2, 3].map((n) => (
                    <Box key={n} n={n} />
                  ))}
                </div>
              </ValCard>
              <ValCard value="2 on item 2" desc="Item 2 is twice as wide as its siblings">
                <div className="w-full rounded-lg border-2 border-dashed border-gray-200 bg-gray-50 flex" style={{ gap: 4, padding: 5, minHeight: 56 }}>
                  {[1, 2, 3].map((n) => (
                    <div key={n} className={`${COLORS[n - 1]} rounded flex items-center justify-center text-white font-bold`} style={{ flex: n === 2 ? 2 : 1, height: 28, fontSize: 10 }}>{n}</div>
                  ))}
                </div>
              </ValCard>
            </div>
            <CodeBlock code={`/* flex: <grow> <shrink> <basis> */
.equal   { flex: 1; }          /* → 1 1 0%  — equal share of space */
.fixed   { flex: 0 0 200px; }  /* locked at exactly 200px */
.double  { flex: 2; }          /* takes 2× the space of flex:1 siblings */
.natural { flex: none; }       /* → 0 0 auto — keeps content size */`} />
          </Sec>

          {/* ── 11. align-self ─────────────────────────────────── */}
          <Sec id="align-self" badge="align-self" title="Align Self" desc="Overrides align-items for one specific item. Only the item it is applied to is affected — the container setting still controls all others.">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {([
                { v: "flex-start", d: "Pinned to start" },
                { v: "flex-end", d: "Pinned to end" },
                { v: "center", d: "Centered on cross axis" },
                { v: "stretch", d: "Stretch to fill height" },
              ] as const).map(({ v, d }) => (
                <ValCard key={v} value={v} desc={d}>
                  <div
                    className="w-full rounded-lg border-2 border-dashed border-gray-200 bg-gray-50 flex"
                    style={{ gap: 4, padding: 5, minHeight: 76, alignItems: "center" }}
                  >
                    <Box n={1} />
                    <div
                      className="bg-purple-500 rounded flex items-center justify-center text-white font-bold shrink-0"
                      style={{ width: 28, alignSelf: v, fontSize: 10, minHeight: 28, maxHeight: 60 }}
                    >
                      2★
                    </div>
                    <Box n={3} />
                  </div>
                </ValCard>
              ))}
            </div>
            <CodeBlock code={`.container { display: flex; align-items: center; }

.special   { align-self: flex-end; } /* overrides for this item only */`} />
          </Sec>

          {/* ── 12. order ──────────────────────────────────────── */}
          <Sec id="order" badge="order" title="Order" desc="Changes the visual order of items without touching the DOM. Lower order values appear first. All items default to order: 0. Useful for responsive reordering.">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <ValCard value="default (order: 0)" desc="Visual order matches source order: A B C">
                <div className="w-full rounded-lg border-2 border-dashed border-gray-200 bg-gray-50 flex" style={{ gap: 4, padding: 5, minHeight: 56 }}>
                  {["A", "B", "C"].map((l, i) => (
                    <div key={l} className={`${COLORS[i]} rounded flex items-center justify-center text-white font-bold`} style={{ width: 32, height: 28, fontSize: 10 }}>{l}</div>
                  ))}
                </div>
              </ValCard>
              <ValCard value="order: -1 on C" desc="C appears first — lower value wins">
                <div className="w-full rounded-lg border-2 border-dashed border-gray-200 bg-gray-50 flex" style={{ gap: 4, padding: 5, minHeight: 56 }}>
                  {[
                    { l: "C", o: -1, c: COLORS[2] },
                    { l: "A", o: 0,  c: COLORS[0] },
                    { l: "B", o: 0,  c: COLORS[1] },
                  ]
                    .sort((a, b) => a.o - b.o)
                    .map(({ l, c }) => (
                      <div key={l} className={`${c} rounded flex items-center justify-center text-white font-bold`} style={{ width: 32, height: 28, fontSize: 10 }}>{l}</div>
                    ))}
                </div>
              </ValCard>
            </div>
            <CodeBlock code={`.item-C { order: -1; } /* appears before all order: 0 items */
.item-A { order: 0;  } /* default */
.item-B { order: 1;  } /* appears last */

/* ⚠ Screen readers follow DOM order, not visual order */`} />
          </Sec>

        </div>
      </div>
    </>
  );
};
