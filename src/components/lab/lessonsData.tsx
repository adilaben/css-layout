import React from "react";
import { COL } from "./ui";

export type Block = { sel: string; lines: [string, string][] };
export type Lesson = {
  title: string; prop: string; opts: string[]; def: string; goal: string; task: string; explain: string; tip: string;
  /** Short labels for long option values. */
  labels?: Record<string, string>;
  demo: (v: string) => React.ReactNode;
  code: (v: string) => Block[];
};
export type Module = { name: string; short: string; isNew: boolean; intro: string; lessons: Lesson[] };

const W = [90, 130, 70, 110, 80, 120, 95], H = [60, 100, 44, 80, 70, 52, 66];
const Box = ({ i, st, label, hl }: { i: number; st?: React.CSSProperties; label?: string; hl?: boolean }) =>
  <div className="it" style={{ background: COL[i % COL.length], ...(hl ? { boxShadow: "0 0 0 3px #1B1B1F, inset 0 -4px 0 rgba(0,0,0,.12)" } : {}), ...st }}>{label ?? i + 1}</div>;
const Stage = ({ st, children, className = "" }: { st?: React.CSSProperties; children: React.ReactNode; className?: string }) =>
  <div className={"dcont " + className} style={st}>{children}</div>;
const flex = (extra: React.CSSProperties = {}): React.CSSProperties => ({ display: "flex", gap: 12, alignItems: "flex-start", ...extra });
const grid = (extra: React.CSSProperties = {}): React.CSSProperties => ({ display: "grid", gap: 10, gridAutoRows: "minmax(46px, auto)", alignContent: "start", ...extra });
const camel = (p: string) => p.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());
const css1 = (p: string, v: string): React.CSSProperties => ({ [camel(p)]: v } as React.CSSProperties);

// ---------------------------------------------------------------- Flexbox
const flexContainerLesson = (o: { title?: string; prop: string; opts: string[]; def: string; goal: string; task: string; explain: string; tip: string; n?: number; base?: React.CSSProperties; item?: (k: number, v: string) => React.CSSProperties }): Lesson => ({
  title: o.title || o.prop, prop: o.prop, opts: o.opts, def: o.def, goal: o.goal, task: o.task, explain: o.explain, tip: o.tip,
  demo: (v) => <Stage st={{ ...flex(o.base), ...(o.prop === "display" ? { display: v } : css1(o.prop, v)) }}>{Array.from({ length: o.n || 3 }, (_, k) => <Box key={k} i={k} st={o.item ? o.item(k, v) : { flex: `0 1 ${W[k]}px`, minWidth: 30, height: H[k] }} />)}</Stage>,
  code: (v) => [{ sel: ".container", lines: o.prop === "display" ? [["display", v]] : [["display", "flex"], [o.prop, v]] }],
});
const flexItemLesson = (o: { prop: string; opts: string[]; def: string; goal: string; task: string; explain: string; tip: string; target: number; base?: React.CSSProperties; item: (k: number) => React.CSSProperties; n?: number }): Lesson => ({
  title: o.prop, prop: o.prop, opts: o.opts, def: o.def, goal: o.goal, task: o.task, explain: o.explain, tip: o.tip,
  demo: (v) => <Stage st={flex(o.base)}>{Array.from({ length: o.n || 3 }, (_, k) => <Box key={k} i={k} hl={k === o.target} st={{ ...o.item(k), ...(k === o.target ? css1(o.prop, v) : {}) }} />)}</Stage>,
  code: (v) => [{ sel: ".container", lines: [["display", "flex"]] }, { sel: ".box-" + (o.target + 1), lines: [[o.prop, v]] }],
});

const FLEX: Lesson[] = [
  flexContainerLesson({ title: "display: flex", prop: "display", opts: ["block", "flex"], def: "block", goal: "flex", task: "Turn the container into a flex container.",
    explain: "Boxes stack on top of each other by default. Give their parent display: flex and they line up in a row, ready for every other property in this module.",
    tip: "display: flex only changes the direct children. Boxes inside those children keep their normal layout.", item: (k, v) => (v === "block" ? { height: 44, marginBottom: 10, width: W[k] } : { flex: `0 1 ${W[k]}px`, height: H[k] }) }),
  flexContainerLesson({ prop: "flex-direction", opts: ["row", "row-reverse", "column", "column-reverse"], def: "row", goal: "column", task: "Stack the boxes from top to bottom.",
    explain: "flex-direction picks the main axis. row runs left to right, column runs top to bottom. Every other flex property follows this axis.",
    tip: "When the direction is column, justify-content works vertically and align-items works horizontally.", item: (k, v) => (v.startsWith("column") ? { height: 38, width: W[k] + 20, flex: "none" } : { flex: `0 1 ${W[k]}px`, height: H[k] }) }),
  flexContainerLesson({ prop: "justify-content", opts: ["flex-start", "center", "flex-end", "space-between", "space-around", "space-evenly"], def: "flex-start", goal: "center", task: "Put the three boxes in the middle of the row.",
    explain: "justify-content decides what happens to the free space along the main axis: pack the boxes at the start, the end, the middle, or spread them out.", tip: "It only does something when there is free space. If the boxes already fill the row, nothing moves." }),
  flexContainerLesson({ prop: "align-items", opts: ["stretch", "flex-start", "center", "flex-end", "baseline"], def: "stretch", goal: "flex-end", task: "Line the boxes up along the bottom edge.",
    explain: "align-items places the boxes on the cross axis, the one that runs across the main axis. In a row, that means top, middle, bottom or full height.",
    tip: "stretch only works when the boxes have no fixed height. That is why they grow to fill the container.", item: (k, v) => ({ flex: `0 1 ${W[k]}px`, height: v === "stretch" ? "auto" : H[k] }) }),
  flexContainerLesson({ prop: "flex-wrap", opts: ["nowrap", "wrap", "wrap-reverse"], def: "nowrap", goal: "wrap", task: "Let the boxes move to a second line instead of squeezing.", n: 6,
    explain: "By default flex items stay on one line and shrink to fit. flex-wrap: wrap lets them break onto new lines when they run out of room.",
    tip: "Once items wrap, align-content controls how the lines are spaced. That is the next lesson.", item: (k) => ({ width: W[k] + 80, height: 56, flexShrink: 1 }) }),
  flexContainerLesson({ prop: "gap", opts: ["0px", "8px", "16px", "24px", "40px"], def: "0px", goal: "24px", task: "Give the boxes 24px of space between them.",
    explain: "gap adds space between the boxes, never on the outside edges. It replaces the old trick of adding margins to every item.", tip: "gap works the same way in Grid. You can also set row-gap and column-gap separately." }),
  flexContainerLesson({ prop: "align-content", opts: ["stretch", "flex-start", "center", "flex-end", "space-between", "space-around"], def: "stretch", goal: "space-between", task: "Push the two lines of boxes to the top and bottom edges.", n: 7,
    base: { flexWrap: "wrap", alignItems: "stretch" }, item: (k) => ({ width: W[k] + 40, minHeight: 40, flex: "none" }),
    explain: "When boxes wrap onto several lines, align-content spaces those lines along the cross axis, the same way justify-content spaces boxes along the main axis.",
    tip: "align-content does nothing on a single line. It needs flex-wrap: wrap and some free space in the container." }),
  flexItemLesson({ prop: "order", opts: ["-1", "0", "1", "2"], def: "0", goal: "-1", target: 2, task: "Move box 3 to the front without touching the HTML.", item: (k) => ({ flex: `0 1 ${W[k]}px`, height: H[k] }),
    explain: "Every flex item has an order, 0 by default. Items with a lower order come first. It changes what people see, not the order in the HTML.",
    tip: "Screen readers and the Tab key still follow the HTML order, so don’t use order for content that must be read in sequence." }),
  flexItemLesson({ prop: "flex-grow", opts: ["0", "1", "2", "3"], def: "0", goal: "1", target: 1, task: "Let box 2 take all the spare space.", item: (k) => ({ flexBasis: W[k] - 20, height: 70 }),
    explain: "flex-grow says how much of the leftover space an item takes. 0 means none. If only one item can grow, it takes all of it.",
    tip: "If two items both have flex-grow: 1, they share the spare space equally. flex-grow: 2 takes twice as much as 1." }),
  flexItemLesson({ prop: "flex-shrink", opts: ["0", "1", "2", "3"], def: "1", goal: "0", target: 1, task: "Stop box 2 from shrinking when space runs out.", n: 4, item: () => ({ flexBasis: 220, minWidth: 0, height: 70 }),
    explain: "When the boxes don’t fit, they shrink. flex-shrink says how much each one gives up. 0 means it keeps its size no matter what.",
    tip: "A box with flex-shrink: 0 can overflow the container. Pair it with flex-wrap or a min-width on the others." }),
  flexItemLesson({ prop: "flex-basis", opts: ["auto", "60px", "150px", "50%"], def: "auto", goal: "50%", target: 0, task: "Make box 1 start at half the row.", item: (k) => ({ width: k === 0 ? 70 : W[k], height: 70, flexShrink: 0 }),
    explain: "flex-basis is an item’s starting size along the main axis, before any growing or shrinking. auto means: use the width (or the content).",
    tip: "The shorthand flex: 1 1 0 sets grow, shrink and basis at once. flex: 1 is the most common way to say ‘share the space’." }),
  flexItemLesson({ prop: "align-self", opts: ["auto", "flex-start", "center", "flex-end", "stretch"], def: "auto", goal: "flex-end", target: 1, task: "Send only box 2 to the bottom.", item: (k) => ({ flex: `0 1 ${W[k]}px`, minHeight: 60 }),
    explain: "align-self overrides align-items for one item. The others stay where the container puts them.",
    tip: "There is no justify-self in Flexbox. To push one item to the far end of the row, give it margin-left: auto." }),
];

// ---------------------------------------------------------------- Grid
const gridContainerLesson = (o: { title?: string; prop: string; opts: string[]; def: string; goal: string; task: string; explain: string; tip: string; n?: number; base?: React.CSSProperties; labels?: Record<string, string>; item?: (k: number) => React.CSSProperties; extra?: [string, string][] }): Lesson => ({
  title: o.title || o.prop, prop: o.prop, opts: o.opts, def: o.def, goal: o.goal, task: o.task, explain: o.explain, tip: o.tip, labels: o.labels,
  demo: (v) => <Stage st={{ ...grid(o.base), ...(o.prop === "display" ? { display: v } : css1(o.prop, v)) }}>{Array.from({ length: o.n || 6 }, (_, k) => <Box key={k} i={k} st={o.item ? o.item(k) : {}} />)}</Stage>,
  code: (v) => [{ sel: ".container", lines: o.prop === "display" ? [["display", v], ["grid-template-columns", "repeat(3, 1fr)"]] : [["display", "grid"], ...(o.extra || []), [o.prop, v]] }],
});
const gridItemLesson = (o: { prop: string; opts: string[]; def: string; goal: string; task: string; explain: string; tip: string; base?: React.CSSProperties; n?: number }): Lesson => ({
  title: o.prop, prop: o.prop, opts: o.opts, def: o.def, goal: o.goal, task: o.task, explain: o.explain, tip: o.tip,
  demo: (v) => <Stage st={grid({ gridTemplateColumns: "repeat(3, 1fr)", ...o.base })}>{Array.from({ length: o.n || 6 }, (_, k) => <Box key={k} i={k} hl={k === 0} st={k === 0 ? css1(o.prop, v) : {}} />)}</Stage>,
  code: (v) => [{ sel: ".container", lines: [["display", "grid"], ["grid-template-columns", "repeat(3, 1fr)"]] }, { sel: ".box-1", lines: [[o.prop, v]] }],
});
const AREAS = { a: '"head head" "side main"', b: '"side head" "side main"', c: '"head side" "main side"' };

const GRID: Lesson[] = [
  gridContainerLesson({ title: "display: grid", prop: "display", opts: ["block", "grid"], def: "block", goal: "grid", task: "Turn the container into a grid.", base: { gridTemplateColumns: "repeat(3, 1fr)" }, item: () => ({ marginBottom: 0 }),
    explain: "display: grid turns the children into grid items. With grid-template-columns you decide how many columns they flow into, and they fill row by row.",
    tip: "Without any columns defined, a grid is a single column. The magic starts when you add grid-template-columns." }),
  gridContainerLesson({ prop: "grid-template-columns", opts: ["200px 1fr", "1fr 1fr", "1fr 2fr", "repeat(3, 100px)"], def: "1fr 1fr", goal: "1fr 2fr", task: "Make the second column twice as wide as the first.",
    explain: "grid-template-columns lists the width of each column. You can mix fixed sizes like 200px with flexible ones like 1fr.", tip: "The number of values is the number of columns. Items that don’t fit start a new row." }),
  gridContainerLesson({ title: "the fr unit", prop: "grid-template-columns", opts: ["1fr 1fr 1fr", "2fr 1fr 1fr", "1fr 3fr 1fr", "100px 1fr 100px"], def: "1fr 1fr 1fr", goal: "1fr 3fr 1fr", task: "Give the middle column three shares of the space.",
    explain: "fr means ‘a fraction of the free space’. 1fr 3fr 1fr splits the row into five shares and gives the middle column three of them.", tip: "Fixed columns are measured first, then fr columns share what’s left. That’s why 100px 1fr 100px keeps the sides fixed." }),
  gridContainerLesson({ title: "repeat() & minmax()", prop: "grid-template-columns", opts: ["1fr 1fr", "repeat(4, 1fr)", "repeat(3, 80px)", "repeat(2, minmax(120px, 1fr))"], def: "1fr 1fr", goal: "repeat(4, 1fr)", task: "Make four equal columns with repeat().", n: 8,
    explain: "repeat(4, 1fr) is short for 1fr 1fr 1fr 1fr. minmax(120px, 1fr) means ‘at least 120px, at most one share’.", tip: "repeat() and minmax() together are how most responsive grids are built, as you’ll see in the auto-fit lesson." }),
  gridContainerLesson({ prop: "gap", opts: ["0px", "10px", "24px", "24px 8px"], def: "0px", goal: "24px 8px", task: "Give rows 24px of space and columns 8px.", base: { gridTemplateColumns: "repeat(3, 1fr)" }, extra: [["grid-template-columns", "repeat(3, 1fr)"]],
    explain: "gap sets the space between rows and columns. With two values, the first is the row gap and the second the column gap.", tip: "Gaps are never added on the outside edges. Use padding on the container for that." }),
  gridItemLesson({ prop: "grid-column", opts: ["auto", "span 2", "1 / -1", "2 / 4"], def: "auto", goal: "1 / -1", task: "Stretch box 1 across every column.",
    explain: "grid-column says where an item starts and ends, using the grid lines between columns. 1 / -1 means from the first line to the last.", tip: "span 2 means ‘two columns wide, wherever you land’. Line numbers pin it to an exact spot." }),
  gridItemLesson({ prop: "grid-row", opts: ["auto", "span 2", "span 3", "2 / 4"], def: "auto", goal: "span 2", task: "Make box 1 two rows tall.", base: { gridAutoRows: "56px" },
    explain: "grid-row works like grid-column, but vertically. span 2 makes the item two rows tall and the others flow around it.", tip: "You can combine both: grid-column: span 2 and grid-row: span 2 make a big square tile." }),
  {
    title: "grid-template-areas", prop: "grid-template-areas", opts: [AREAS.a, AREAS.b, AREAS.c], def: AREAS.a, goal: AREAS.b, task: "Make the sidebar run the full height on the left.",
    labels: { [AREAS.a]: "head head / side main", [AREAS.b]: "side head / side main", [AREAS.c]: "head side / main side" },
    explain: "Name your areas, then draw the layout with words. Each string is a row, each word a column. Repeat a name to make an area bigger.",
    tip: "Every area must be a rectangle. Use a dot (.) for an empty cell.",
    demo: (v) => <Stage st={{ display: "grid", gap: 10, gridTemplateColumns: "1fr 2fr", gridTemplateRows: "60px 1fr", gridTemplateAreas: v }}>
      {(["head", "side", "main"] as const).map((a, k) => <Box key={a} i={k} label={a} st={{ gridArea: a }} />)}</Stage>,
    code: (v) => [{ sel: ".container", lines: [["display", "grid"], ["grid-template-columns", "1fr 2fr"], ["grid-template-areas", v]] }, { sel: ".side", lines: [["grid-area", "side"]] }],
  },
  gridContainerLesson({ title: "auto-fill vs auto-fit", prop: "grid-template-columns", opts: ["repeat(auto-fill, minmax(70px, 1fr))", "repeat(auto-fit, minmax(70px, 1fr))"], def: "repeat(auto-fill, minmax(70px, 1fr))", goal: "repeat(auto-fit, minmax(70px, 1fr))", n: 3,
    labels: { "repeat(auto-fill, minmax(70px, 1fr))": "auto-fill", "repeat(auto-fit, minmax(70px, 1fr))": "auto-fit" }, task: "Let the three boxes stretch to fill the row.",
    explain: "Both make as many columns as fit. auto-fill keeps the empty columns, so the boxes stay small. auto-fit collapses them, so the boxes stretch.", tip: "This one line makes a responsive grid with no media queries: repeat(auto-fit, minmax(200px, 1fr))." }),
  gridContainerLesson({ prop: "justify-items", opts: ["stretch", "start", "center", "end"], def: "stretch", goal: "center", task: "Center every box inside its column.", base: { gridTemplateColumns: "repeat(3, 1fr)" }, extra: [["grid-template-columns", "repeat(3, 1fr)"]], item: () => ({ minWidth: 60 }),
    explain: "justify-items places each item horizontally inside its own cell. stretch fills the cell; start, center and end shrink the item to its content.", tip: "To move just one item, use justify-self on that item." }),
  gridContainerLesson({ prop: "align-items", opts: ["stretch", "start", "center", "end"], def: "stretch", goal: "end", task: "Drop every box to the bottom of its row.", base: { gridTemplateColumns: "repeat(3, 1fr)", gridAutoRows: "90px" }, extra: [["grid-template-columns", "repeat(3, 1fr)"]], item: () => ({ minHeight: 40 }),
    explain: "align-items places each item vertically inside its cell. It matters when the rows are taller than the items.", tip: "align-self does the same for a single item." }),
  gridContainerLesson({ prop: "place-items", opts: ["stretch", "center", "start end", "end start"], def: "stretch", goal: "center", task: "Center every box both ways with one line.", base: { gridTemplateColumns: "repeat(3, 1fr)", gridAutoRows: "90px" }, extra: [["grid-template-columns", "repeat(3, 1fr)"]], item: () => ({ minWidth: 60, minHeight: 40 }),
    explain: "place-items is a shortcut for align-items and justify-items. One value sets both; two values set align first, then justify.", tip: "display: grid; place-items: center; is the shortest way to center anything in CSS." }),
];

// ---------------------------------------------------------------- Position
const posStage = (children: React.ReactNode, st?: React.CSSProperties) => <Stage st={{ position: "relative", display: "flex", gap: 14, alignItems: "flex-start", ...st }}>{children}</Stage>;
const POS: Lesson[] = [
  { title: "static & relative", prop: "position", opts: ["static", "relative"], def: "static", goal: "relative", task: "Nudge box 2 down and right without moving the others.",
    explain: "Every box starts as position: static, in the normal flow. relative lets you nudge it with top and left, while its original space stays reserved.",
    tip: "top and left do nothing on a static box. That’s the most common ‘why isn’t this moving?’ moment.",
    demo: (v) => posStage(<><Box i={0} st={{ width: 120, height: 90 }} /><Box i={1} hl st={{ width: 120, height: 90, position: v as "relative", top: 30, left: 40 }} /><Box i={2} st={{ width: 120, height: 90 }} />
      {v === "relative" && <div style={{ position: "absolute", left: 146, top: 12, width: 120, height: 90, border: "2.5px dashed #C9BFB2", borderRadius: 14, pointerEvents: "none" }} />}</>),
    code: (v) => [{ sel: ".box-2", lines: [["position", v], ["top", "30px"], ["left", "40px"]] }] },
  { title: "absolute", prop: "position", opts: ["static", "relative", "absolute"], def: "static", goal: "absolute", task: "Pin box 2 to the top-right corner of the container.",
    explain: "absolute takes the box out of the flow and places it relative to the nearest positioned parent. The others close the gap it leaves.",
    tip: "The parent needs position: relative (or any position except static), otherwise the box is placed relative to the page.",
    demo: (v) => posStage(<><Box i={0} st={{ width: 120, height: 90 }} /><Box i={1} hl st={{ width: 120, height: 90, position: v as "absolute", top: 12, right: 12 }} /><Box i={2} st={{ width: 120, height: 90 }} /></>),
    code: (v) => [{ sel: ".container", lines: [["position", "relative"]] }, { sel: ".box-2", lines: [["position", v], ["top", "12px"], ["right", "12px"]] }] },
  { title: "fixed", prop: "position", opts: ["static", "absolute", "fixed"], def: "static", goal: "fixed", task: "Keep the button in the corner while you scroll the page.",
    explain: "fixed places a box relative to the screen, so it stays put when the page scrolls. Chat buttons and cookie bars use it.",
    tip: "In this demo the ‘screen’ is the box below. Scroll inside it: the fixed button stays, the absolute one scrolls away.",
    demo: (v) => <Stage st={{ position: "relative", transform: "translateZ(0)", overflow: "auto", display: "block" }}>
      {Array.from({ length: 9 }, (_, k) => <div key={k} className="ln1" style={{ height: 10, margin: "10px 0", width: [90, 70, 100, 60, 85, 95, 50, 80, 70][k] + "%", background: "#E9DED0", borderRadius: 5 }} />)}
      <Box i={0} hl label="Chat" st={{ position: v as "fixed", bottom: 12, right: 12, width: 86, height: 42 }} /></Stage>,
    code: (v) => [{ sel: ".chat-button", lines: [["position", v], ["bottom", "12px"], ["right", "12px"]] }] },
  { title: "sticky", prop: "position", opts: ["static", "sticky"], def: "static", goal: "sticky", task: "Keep the header on screen while you scroll the list.",
    explain: "sticky acts like relative until the box reaches an edge you choose, then it sticks there while its parent is on screen.", tip: "sticky needs an edge like top: 0, and it stops working if a parent has overflow: hidden.",
    demo: (v) => <Stage st={{ overflow: "auto", display: "block", padding: 0 }}>
      <Box i={3} hl label="Header" st={{ position: v as "sticky", top: 0, height: 44, borderRadius: 0, zIndex: 1 }} />
      {Array.from({ length: 10 }, (_, k) => <div key={k} style={{ padding: "12px 16px", borderBottom: "1px solid #EFE4D4", fontSize: 14 }}>List item {k + 1}</div>)}</Stage>,
    code: (v) => [{ sel: ".header", lines: [["position", v], ["top", "0"]] }] },
  { title: "z-index", prop: "z-index", opts: ["auto", "1", "2"], def: "auto", goal: "2", task: "Bring box 1 in front of box 2.",
    explain: "When positioned boxes overlap, z-index decides which one is on top. Higher numbers come forward.", tip: "z-index only works on positioned boxes (relative, absolute, fixed, sticky) or flex and grid items.",
    demo: (v) => <Stage st={{ position: "relative" }}><Box i={0} hl st={{ position: "absolute", left: 60, top: 40, width: 160, height: 120, zIndex: v === "auto" ? "auto" : Number(v) }} />
      <Box i={3} st={{ position: "absolute", left: 160, top: 80, width: 160, height: 120, zIndex: 1 }} /></Stage>,
    code: (v) => [{ sel: ".box-1", lines: [["position", "absolute"], ["z-index", v]] }, { sel: ".box-2", lines: [["position", "absolute"], ["z-index", "1"]] }] },
  { title: "inset", prop: "inset", opts: ["auto", "20px", "10px 40px", "0"], def: "auto", goal: "0", task: "Make box 2 cover the whole container.",
    explain: "inset sets top, right, bottom and left at once. inset: 0 on an absolute box stretches it over its whole positioned parent.", tip: "inset: 0 is how overlays and full-card links are usually made.",
    demo: (v) => posStage(<><Box i={0} st={{ width: 120, height: 90 }} /><Box i={1} hl st={{ position: "absolute", inset: v, width: v === "auto" ? 120 : undefined, height: v === "auto" ? 90 : undefined, opacity: 0.92 }} /><Box i={2} st={{ width: 120, height: 90 }} /></>),
    code: (v) => [{ sel: ".container", lines: [["position", "relative"]] }, { sel: ".box-2", lines: [["position", "absolute"], ["inset", v]] }] },
];

// ---------------------------------------------------------------- Container queries
const card = (extra: React.ReactNode = null) => <div className="cqc"><div className="cqi" /><div className="cqt"><b>Cactus care</b><span>Water every two weeks, lots of sun.</span>{extra}</div></div>;
const CQ_BASE = ".cqc{display:flex;flex-direction:column;gap:10px;background:#fff;border-radius:14px;padding:10px;box-shadow:inset 0 0 0 1.5px #EADBC8}.cqi{height:70px;border-radius:10px;background:linear-gradient(135deg,#2BB673,#7BD389)}.cqt{display:flex;flex-direction:column;gap:2px;font-size:13px;color:#4A4642}.cqt b{font-size:16px;color:#1B1B1F}.cqx{display:none;font:600 11px 'JetBrains Mono',monospace;color:#2B7A50}";
const WIDE = "{.cqc{flex-direction:row;align-items:center}.cqi{width:120px;height:80px;flex:none}}";
const CQ: Lesson[] = [
  { title: "container-type", prop: "container-type", opts: ["normal", "inline-size"], def: "normal", goal: "inline-size", task: "Turn the box into a container so the card can react to it.",
    explain: "A container query needs a container. container-type: inline-size tells the browser to track this box’s width so children can respond to it.", tip: "Use inline-size, not size, unless the box also has a fixed height.",
    demo: (v) => <Stage st={{ display: "block" }}><style>{CQ_BASE + `.cq1{container-type:${v};width:100%}@container (min-width: 400px)${WIDE}`}</style><div className="cq1">{card()}</div></Stage>,
    code: (v) => [{ sel: ".card-wrap", lines: [["container-type", v]] }, { sel: "@container (min-width: 400px)", lines: [[".card", "{ flex-direction: row }"]] }] },
  { title: "@container", prop: "width", opts: ["260px", "380px", "520px"], def: "260px", goal: "520px", task: "Make the container wide enough for the card’s wide layout.",
    explain: "@container (min-width: 400px) works like a media query, but it measures the container, not the screen. Below 400px the card stacks; above, it sits in a row.", tip: "Same card, same CSS, different layouts depending on where you drop it. That’s the whole point.",
    demo: (v) => <Stage st={{ display: "block" }}><style>{CQ_BASE + `.cq2{container-type:inline-size;margin:auto;transition:width .3s}@container (min-width: 400px)${WIDE}`}</style><div className="cq2" style={{ width: v }}>{card()}</div></Stage>,
    code: (v) => [{ sel: ".card-wrap", lines: [["container-type", "inline-size"], ["width", v]] }, { sel: "@container (min-width: 400px)", lines: [[".card", "{ flex-direction: row }"]] }] },
  { title: "cqi & cqb units", prop: "font-size", opts: ["16px", "4cqi", "8cqi"], def: "16px", goal: "8cqi", task: "Make the title 8% of the container’s width.",
    explain: "cqi is 1% of the container’s inline size (its width). A title set in cqi grows and shrinks with the box it lives in.", tip: "cqb is the same for the block size (height). Use clamp() to keep cqi text from getting too small or too big.",
    demo: (v) => <Stage st={{ display: "block" }}><style>{".cq3{container-type:inline-size;width:100%;background:#fff;border-radius:14px;padding:14px;box-shadow:inset 0 0 0 1.5px #EADBC8}.cq3 h5{margin:0;line-height:1.05;letter-spacing:-.03em}"}</style><div className="cq3"><h5 style={{ fontSize: v }}>Fresh cactus, every week.</h5></div></Stage>,
    code: (v) => [{ sel: ".promo", lines: [["container-type", "inline-size"]] }, { sel: ".promo h2", lines: [["font-size", v]] }] },
  { title: "named containers", prop: "@container", opts: ["(min-width: 320px)", "card (min-width: 320px)", "sidebar (min-width: 320px)"], def: "(min-width: 320px)", goal: "sidebar (min-width: 320px)", task: "Make the card react to the wide panel, not its own small box.",
    explain: "When containers are nested, an unnamed query checks the nearest one. Give containers names to choose which one a rule listens to.", tip: "container: sidebar / inline-size sets the name and the type in one line.",
    demo: (v) => <Stage st={{ display: "block" }}><style>{CQ_BASE + `.cqo{container:sidebar / inline-size;padding:10px;border:2px dashed #A897FF;border-radius:14px}.cqn{container:card / inline-size;width:240px;max-width:100%}@container ${v}${WIDE}`}</style>
      <div className="cqo"><div style={{ font: "600 11px 'JetBrains Mono',monospace", color: "#5B45C9", marginBottom: 6 }}>sidebar · wide</div><div className="cqn">{card()}</div></div></Stage>,
    code: (v) => [{ sel: ".panel", lines: [["container", "sidebar / inline-size"]] }, { sel: ".card-wrap", lines: [["container", "card / inline-size"]] }, { sel: "@container " + v, lines: [[".card", "{ flex-direction: row }"]] }] },
  { title: "cards that adapt", prop: "width", opts: ["240px", "380px", "560px"], def: "240px", goal: "560px", task: "Give the card enough room to show its extra details.",
    explain: "Stack a few container queries and one card has a small, medium and large version. It adapts wherever you put it: sidebar, main column or full width.", tip: "Design the smallest version first, then add queries as space allows, just like mobile-first media queries.",
    demo: (v) => <Stage st={{ display: "block" }}><style>{CQ_BASE + `.cq5{container-type:inline-size;margin:auto;transition:width .3s}@container (min-width: 340px)${WIDE}@container (min-width: 500px){.cqx{display:block}.cqc{padding:14px}.cqt b{font-size:19px}}`}</style>
      <div className="cq5" style={{ width: v }}>{card(<span className="cqx">★ 4.9 · In stock · Ships tomorrow</span>)}</div></Stage>,
    code: (v) => [{ sel: ".card-wrap", lines: [["container-type", "inline-size"], ["width", v]] }, { sel: "@container (min-width: 340px)", lines: [[".card", "{ flex-direction: row }"]] }, { sel: "@container (min-width: 500px)", lines: [[".details", "{ display: block }"]] }] },
];

// ---------------------------------------------------------------- Sizing
const PHOTO = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 200"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFC07A"/><stop offset="1" stop-color="#FF6B4A"/></linearGradient></defs><rect width="400" height="200" fill="url(#s)"/><circle cx="300" cy="70" r="34" fill="#FFEBB5"/><path d="M0 200 L90 90 L170 160 L250 80 L400 200Z" fill="#8A3F74"/><path d="M0 200 L120 130 L220 190 L330 120 L400 160 L400 200Z" fill="#5A2C67"/></svg>');
const SIZE: Lesson[] = [
  { title: "aspect-ratio", prop: "aspect-ratio", opts: ["auto", "1 / 1", "16 / 9", "4 / 3"], def: "auto", goal: "16 / 9", task: "Give the box a video shape.",
    explain: "aspect-ratio keeps a box’s width and height in proportion. Set the width, and the height follows.", tip: "Great for video embeds, cards and image placeholders, so the page doesn’t jump while things load.",
    demo: (v) => <Stage st={{ display: "flex", alignItems: "center", justifyContent: "center" }}><Box i={4} hl label={v} st={{ width: 240, aspectRatio: v, minHeight: v === "auto" ? 50 : undefined }} /></Stage>,
    code: (v) => [{ sel: ".video", lines: [["width", "240px"], ["aspect-ratio", v]] }] },
  { title: "min- & max-width", prop: "max-width", opts: ["none", "360px", "240px"], def: "none", goal: "240px", task: "Stop the box from growing wider than 240px.",
    explain: "width: 100% fills the space, but max-width puts a ceiling on it. min-width does the opposite: a floor the box never shrinks below.", tip: "max-width on text columns (around 65ch) keeps lines easy to read on wide screens.",
    demo: (v) => <Stage st={{ display: "flex", alignItems: "center" }}><Box i={0} hl label={"max-width: " + v} st={{ width: "100%", maxWidth: v, height: 90 }} /></Stage>,
    code: (v) => [{ sel: ".box", lines: [["width", "100%"], ["max-width", v]] }] },
  { title: "clamp()", prop: "font-size", opts: ["40px", "10cqi", "clamp(20px, 10cqi, 34px)"], def: "40px", goal: "clamp(20px, 10cqi, 34px)", task: "Let the title scale, but never below 20px or above 34px.",
    explain: "clamp(min, preferred, max) picks the preferred value, but never goes below the minimum or above the maximum. One line replaces several media queries.", tip: "clamp() works for any length: font sizes, padding, gaps, widths.",
    demo: (v) => <Stage st={{ display: "flex", flexDirection: "column", gap: 10 }}><style>{".cl{container-type:inline-size;background:#fff;border-radius:12px;padding:10px 12px;box-shadow:inset 0 0 0 1.5px #EADBC8}.cl b{display:block;line-height:1.05;letter-spacing:-.03em}"}</style>
      {[["100%", "wide"], ["60%", "medium"], ["36%", "narrow"]].map(([w, n]) => <div key={n} className="cl" style={{ width: w }}><b style={{ fontSize: v }}>Title</b><small className="mono" style={{ fontSize: 10, color: "#6E6A66" }}>{n}</small></div>)}</Stage>,
    code: (v) => [{ sel: "h1", lines: [["font-size", v]] }] },
  { title: "object-fit", prop: "object-fit", opts: ["fill", "contain", "cover", "none"], def: "fill", goal: "cover", task: "Fill the frame without stretching the picture.",
    explain: "An image squeezed into a box of another shape gets stretched. object-fit decides instead: contain shows all of it, cover fills the box and crops the edges.", tip: "Pair it with object-position to choose which part of the image stays visible when it’s cropped.",
    demo: (v) => <Stage st={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={PHOTO} alt="Sunset over purple mountains" style={{ width: 170, height: 170, objectFit: v as "cover", borderRadius: 14, background: "#F3EADD", boxShadow: "0 0 0 3px #1B1B1F" }} /></Stage>,
    code: (v) => [{ sel: "img", lines: [["width", "170px"], ["height", "170px"], ["object-fit", v]] }] },
];

export const MODULES: Module[] = [
  { name: "Flexbox", short: "Flexbox", isNew: false, intro: "Line boxes up in a row or a column, share out the space, and wrap onto new lines.", lessons: FLEX },
  { name: "Grid", short: "Grid", isNew: false, intro: "Grid places boxes in rows and columns at the same time. It’s the tool for whole-page layouts and anything that needs to line up both ways.", lessons: GRID },
  { name: "Position", short: "Position", isNew: true, intro: "Take a box out of the normal flow and put it exactly where you want: on top of something, stuck to the screen, or pinned while you scroll.", lessons: POS },
  { name: "Container queries", short: "Container queries", isNew: true, intro: "Let a component adapt to the space it’s given, not the size of the screen. The same card works in a sidebar and in a wide grid.", lessons: CQ },
  { name: "Sizing & aspect-ratio", short: "Sizing", isNew: true, intro: "Keep images and boxes in shape. Fixed ratios, sizes with limits, and values that grow smoothly between a minimum and a maximum.", lessons: SIZE },
];
export const TOTAL_LESSONS = MODULES.reduce((n, m) => n + m.lessons.length, 0);
