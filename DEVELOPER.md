# Developer Guide — Layout Lab

This document covers everything a developer needs to understand the codebase, extend it safely, and reason about the architecture.

---

## Table of Contents

1. [Architecture Overview](#1-architecture-overview)
2. [State Management — Redux Toolkit](#2-state-management--redux-toolkit)
3. [Folder Structure Deep Dive](#3-folder-structure-deep-dive)
4. [Data Flow Diagrams](#4-data-flow-diagrams)
5. [TypeScript Type System](#5-typescript-type-system)
6. [The Challenge System](#6-the-challenge-system)
7. [The Learning Guide System](#7-the-learning-guide-system)
8. [The Certificate System](#8-the-certificate-system)
9. [The Studio System](#9-the-studio-system)
10. [Code Generator](#10-code-generator)
11. [Routing & Pages](#11-routing--pages)
12. [Styling Conventions](#12-styling-conventions)
13. [Adding Features — Step-by-Step Recipes](#13-adding-features--step-by-step-recipes)
14. [Known Limitations & Future Work](#14-known-limitations--future-work)

---

## 1. Architecture Overview

```
Browser
  └── Next.js App Router (static export)
        ├── /               → Landing page (pure presentational)
        ├── /learning       → Learning Mode (local state + localStorage)
        └── /studio         → Layout Studio (Redux Toolkit)
```

The app is **fully client-side** after the initial static render — no API routes, no database, no auth. All persistent state uses `localStorage` directly.

### Key Boundaries

| Concern | Location | State type |
|---|---|---|
| Navigation, scroll effects | `Navigation.tsx` | Local `useState` |
| Studio flex properties | `store/flex/flexSlice.ts` | Redux |
| Studio grid properties | `store/grid/gridSlice.ts` | Redux |
| Challenge progress & streaks | `ChallengeEngine.tsx` | `localStorage` (`"css-master-v2"`) |
| Certificate unlock + score | `learning/page.tsx` | `localStorage` read-only |
| Code output format selection | `studio/page.tsx` | Local `useState` |
| Sandbox controls (learning) | `FlexboxLearning.tsx`, `GridLearning.tsx` | Local `useState` |
| Learn guide sidebar active section | `FlexLearn.tsx`, `GridLearn.tsx` | Local `useState` + `IntersectionObserver` |

**Rule:** Only move state to Redux when it needs to be shared across more than one component subtree. Everything else stays local.

---

## 2. State Management — Redux Toolkit

### Store shape

```typescript
// src/store/index.ts
{
  flex: FlexState,   // flex studio — items tree, flex props, drag, undo/redo
  grid: GridState,   // grid studio — config, cell matrix, zones
}
```

### Flex slice (`store/flex/flexSlice.ts`)

The most complex piece. Manages:

```typescript
interface FlexState {
  // Visual container properties
  items: FlexContainer[];       // tree of flex items (can be nested containers)
  flexDirection: FlexDirection;
  justifyContent: JustifyContent;
  alignItems: AlignItems;
  alignContent: AlignContent;
  flexWrap: FlexWrap;
  gap: number;
  padding: number;

  // Interaction state
  selectedContainerId: string | null;  // which sub-container is being edited
  draggedItemId: string | null;
  targetItemId: string | null;
  isDragging: boolean;
  nextItemNumber: number;

  // Undo/redo (max 50 entries each)
  past: FlexSnapshot[];
  future: FlexSnapshot[];
}
```

**`FlexSnapshot`** is the serializable subset of state used for history — only the visual properties, no interaction state:

```typescript
interface FlexSnapshot {
  items: FlexContainer[];
  flexDirection, justifyContent, alignItems,
  alignContent, flexWrap, gap, padding
}
```

**History pattern:** `pushHistory(state)` is called at the top of any mutating reducer. It pushes the current snapshot to `past[]` and clears `future[]`. Undo pops from `past`, Redo pops from `future`.

**Nested item tree:** `FlexContainer` can contain `childItems: FlexContainer[]`. The tree depth is capped at 2 sub-levels by the `toggleGroup` reducer. Pure helper functions (`findItemById`, `updateNestedProperty`, etc.) operate on draft arrays — safe to call inside Immer-wrapped reducers.

**`findItemById` is exported** from the slice so it can be reused in selectors and components without duplicating the traversal logic.

### Grid slice (`store/grid/gridSlice.ts`)

Simpler structure:

```typescript
interface GridState {
  config: GridConfig;           // cols, rows, colGap, rowGap, padding
  grid: boolean[][];            // true = cell is occupied by a zone
  zones: Zone[];                // list of defined grid areas
  selected: GridPosition | null;       // drag start cell
  lastSelected: GridPosition | undefined;
  currentSelection: (Zone & { current: true }) | null;
  lastClickTime: number;        // for double-click detection
}
```

**Important:** The `mouseDown` reducer receives `currentTime: number` in its payload (passed from the hook) because reducers must be pure — they cannot call `Date.now()` themselves.

### Custom hooks — the Redux boundary

Components **never import from the store directly**. They use the two custom hooks:

```typescript
// src/hooks/useFlexStudio.ts
const {
  items, flexDirection, ...,          // state
  activeFlexDirection, ...,           // derived (active container or root)
  setFlexDirection, handleAddItem, ..., // dispatch wrappers
  findItemById,                        // pure helper re-exported
} = useFlexStudio();

// src/hooks/useGridStudio.ts
const {
  cols, rows, ...,
  handleGridChange, handleMouseDown, ...
} = useGridStudio();
```

This isolation means:
- Components have zero knowledge of Redux.
- The state source can change (e.g., add persistence) without touching any component.
- The hooks are the single place where `dispatch` is called.

### Typed hooks

```typescript
// src/store/hooks.ts
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector = <T>(selector: (state: RootState) => T): T =>
  useSelector<RootState, T>(selector);
```

Always import these instead of the plain React-Redux versions.

### Selectors (`store/flex/flexSelectors.ts`, `store/grid/gridSelectors.ts`)

```typescript
// Most important: active container properties
export const selectActiveContainerProps = createSelector(
  [selectFlexState, selectFlexItems, selectSelectedContainerId],
  (flexState, items, selectedId) => {
    // Returns selected sub-container's flex props, or root props if nothing selected
  }
);
```

Use `createSelector` from RTK (re-exported from `@reduxjs/toolkit`) whenever a selector derives data. Plain property accessors don't need memoization.

---

## 3. Folder Structure Deep Dive

```
src/
├── app/                        NEXT.JS APP ROUTER
│   ├── globals.css             Tailwind directives + custom keyframes
│   ├── style.css               Grid studio CSS classes (cell, selected, current)
│   ├── layout.tsx              Root layout — server component
│   │                           Wraps children in ReduxProvider
│   ├── page.tsx                Landing page — "use client" (animations)
│   ├── learning/page.tsx       Learning page — "use client"
│   │                           Modes: learn | sandbox | challenge
│   │                           Certificate: always visible; locked/unlocked by progress
│   └── studio/page.tsx         Studio page — "use client"
│
├── components/
│   ├── providers/
│   │   └── ReduxProvider.tsx   "use client" wrapper — needed because layout.tsx
│   │                           is a server component and <Provider> needs client
│   ├── CodeBlock.tsx           Syntax-highlighted code display with copy, collapse,
│   │                           light/dark toggle, line numbers
│   ├── Navigation.tsx          Sticky nav with scroll-aware styling
│   ├── Footer.tsx
│   │
│   ├── home/                   Stateless landing page sections
│   │   ├── CTA.tsx
│   │   ├── FAQ.tsx
│   │   ├── HowItWorks.tsx      Tab between Learning / Studio explanations
│   │   └── Testimonials.tsx
│   │
│   ├── learning/
│   │   ├── ChallengeEngine.tsx The quiz: question card, answer options, feedback,
│   │   │                       progress dots, completion screen, streaks
│   │   ├── FlexLearn.tsx       Flexbox visual learning guide (Learn tab)
│   │   │                       12 sections, interactive demos, static value cards
│   │   │                       Sticky sidebar (desktop) / pill nav (mobile)
│   │   │                       IntersectionObserver tracks active section
│   │   ├── GridLearn.tsx       CSS Grid visual learning guide (Learn tab)
│   │   │                       12 sections, interactive demos, static value cards
│   │   │                       Sticky sidebar (desktop) / pill nav (mobile)
│   │   │                       IntersectionObserver tracks active section
│   │   ├── FlexboxLearning.tsx Flexbox sandbox (pure local state)
│   │   └── GridLearning.tsx    Grid sandbox (pure local state)
│   │
│   └── studio/
│       ├── CodeOutput.tsx      Right-side panel: format buttons, CodeBlock grid,
│       │                       copy-all, download, share
│       ├── FlexStudio.tsx      Composes FlexControls + FlexDisplay
│       ├── GridStudio.tsx      Composes GridControls + GridDisplay
│       ├── LayoutSelector.tsx  Tabs: Flex / Grid / Position
│       ├── PositionStudio.tsx  dnd-kit drag canvas
│       ├── StudioContent.tsx   Routes selectedLayout → the right studio
│       ├── flex/
│       │   ├── AdvancedFlexControls.tsx  (currently unused in the UI)
│       │   ├── AlignContentControls.tsx  SVG button grid for align-content
│       │   ├── AlignControls.tsx         SVG button grid for align-items
│       │   ├── DirectionControls.tsx     SVG button grid for flex-direction
│       │   ├── FlexControls.tsx          Three card panels (direction, position, spacing)
│       │   ├── FlexDisplay.tsx           memo — the live flex canvas
│       │   ├── FlexItem.tsx              memo — recursive item renderer
│       │   ├── InstructionsTooltip.tsx   Hover tooltip
│       │   ├── ItemProperties.tsx        Accordion panel (grow, shrink, basis, etc.)
│       │   ├── SpreadControls.tsx        SVG button grid for justify-content
│       │   └── WrapControls.tsx          SVG button grid for flex-wrap
│       └── grid/
│           ├── Cell.tsx                  Single grid cell (mouse events)
│           ├── GridControls.tsx          Three card panels (structure, gap, padding)
│           ├── GridDisplay.tsx           The interactive grid canvas
│           ├── InstructionsTooltip.tsx
│           └── Preview.tsx               Zone overlay preview
│
├── data/
│   └── challenges.ts           Pure data — all 30 challenge definitions
│                               No JSX, no imports from React
│
├── hooks/
│   ├── useFlexStudio.ts        Redux boundary for flex studio
│   └── useGridStudio.ts        Redux boundary for grid studio
│
├── store/
│   ├── index.ts                configureStore({ flex, grid })
│   ├── hooks.ts                useAppDispatch, useAppSelector
│   ├── flex/
│   │   ├── flexSlice.ts        createSlice + pure tree helpers
│   │   └── flexSelectors.ts    createSelector memoized selectors
│   └── grid/
│       ├── gridSlice.ts
│       └── gridSelectors.ts
│
└── utils/
    ├── types.ts                Single source of truth for all TS types
    ├── codeGenerator.ts        Pure functions: generateFlexboxCode,
    │                           generateGridCode, generatePositionCode
    ├── certificate.ts          Canvas-based certificate PNG generator
    │                           Accepts name + optional score; 800×600 px canvas
    └── getRandomColor.ts       Returns a pastel hex from a fixed palette
```

---

## 4. Data Flow Diagrams

### Flex Studio — property change

```
User clicks "flex-direction: column" button
  │
  ▼
FlexControls.tsx → setFlexDirection("column")  [prop from useFlexStudio]
  │
  ▼
useFlexStudio.ts → dispatch(setFlexDirection("column"))
  │
  ▼
flexSlice.ts reducer
  ├─ pushHistory(state)      [saves current snapshot to past[]]
  ├─ If selectedContainerId → updateNestedProperty(items, id, "flexDirection", "column")
  └─ Else → state.flexDirection = "column"
  │
  ▼
Redux store updated → React re-renders only subscribed components
  │
  ├─ FlexDisplay (subscribed via useFlexStudio) → re-renders canvas
  └─ FlexStudio useEffect → calls generateFlexboxCode → onCodeGenerate → CodeOutput re-renders
```

### Learning Mode — answer submission

```
User clicks answer option
  │
  ▼
ChallengeEngine.tsx handleAnswer(index)
  ├─ setSelectedAnswer(index)          [local state → triggers re-render with feedback]
  ├─ newAnswers = { ...sessionAnswers, [challenge.id]: correct }
  ├─ setSessionAnswers(newAnswers)
  ├─ if correct → setSessionCorrect(n + 1)
  └─ setProgress(prev => {
       globalStreak: correct ? prev.globalStreak + 1 : 0,
       levels: prev.levels   [levels only saved on session complete]
     })
     └─ saveProgress(updated)          [writes to localStorage key "css-master-v2"]

On final answer (currentIndex + 1 >= challenges.length):
  handleNext() → setProgress(prev => {
    levels: {
      ...prev.levels,
      ["flexbox-beginner"]: { bestCorrect, totalChallenges, attempts, lastAnswers }
    }
  }) → saveProgress → setScreen("completion")
```

### Certificate unlock check

```
learning/page.tsx mounts
  │
  ▼
useEffect → localStorage.getItem("css-master-v2")
  │
  ▼
Parse → count completed levels → setCompletedCount(n)   // 0–6
       → check all 6 keys present → setAllComplete(bool)
       → sum bestCorrect / totalChallenges → setScore({ correct, total })
  │
  ├─ allComplete = false → locked certificate card (dashed border, lock icon,
  │                         N/6 progress dots, "Complete all 6 levels" message)
  └─ allComplete = true  → gradient card with name input + Download button

User fills in name, clicks "Download Certificate"
  │
  ▼
downloadCertificate({ name, score }) [utils/certificate.ts]
  ├─ createElement("canvas") 800×600
  ├─ drawCertificate(ctx, { name, score }) — pure Canvas 2D drawing
  │     ├─ Renders "Presented to [name]"
  │     └─ Renders "with a score of X/Y (Z%)" when score is provided
  └─ canvas.toDataURL("image/png") → <a download="layout-lab-certificate.png"> click → PNG saved
```

---

## 5. TypeScript Type System

All types live in `src/utils/types.ts`. There is no module-level re-export — import directly from `@/utils/types`.

### Core domain types

```typescript
// Layout types
type LayoutMode   = "flex" | "grid" | "position"
type OutputFormat = "tailwind" | "css" | "bootstrap"

// Flex property types (string unions, not enums)
type FlexDirection  = "row" | "column" | "row-reverse" | "column-reverse"
type JustifyContent = "flex-start" | "flex-end" | "center" | ...
type AlignItems     = "flex-start" | "flex-end" | "center" | "stretch" | "baseline"
type AlignContent   = "normal" | "flex-start" | ...
type FlexWrap       = "nowrap" | "wrap" | "wrap-reverse"
type AlignSelf      = "auto" | "flex-start" | ...

// The main flex item model
interface FlexContainer {
  id: string
  color: string
  flexGrow: number;  flexShrink: number;  flexBasis: string
  alignSelf: AlignSelf;  order: number
  isContainer: boolean
  childItems: FlexContainer[]          // recursive
  // Optional — only set when isContainer === true:
  flexDirection?: FlexDirection; justifyContent?: JustifyContent; ...
  // Optional — explicit sizing:
  width?: string | number;  widthUnit?: "px" | "%"
  height?: string | number; heightUnit?: "px" | "%"
}

// Serializable snapshot for undo/redo
interface FlexSnapshot { items, flexDirection, justifyContent, ... }

// Grid types
interface GridConfig { cols, rows, colGap, rowGap, padding }
interface Zone { start: GridPosition; end: GridPosition; current?: boolean }
```

### Function types

```typescript
// Used as props in FlexItem, FlexDisplay, FlexStudio:
type ItemModificationFunction = (
  itemId: string,
  propertyName: keyof FlexContainer,
  value: FlexContainer[keyof FlexContainer]   // fully typed, no `any`
) => void

type DragEventHandler = (e: React.DragEvent<HTMLDivElement>, itemId: string) => void
```

### Component prop interfaces

Every component that accepts props has an interface in `types.ts`. The naming convention is `{ComponentName}Props`, e.g., `FlexDisplayProps`, `GridControlsProps`. Check `types.ts` before creating a new prop interface inline.

---

## 6. The Challenge System

### Data (`src/data/challenges.ts`)

Pure TypeScript — no React, no JSX, no side effects. Currently **30 challenges**: Flexbox (15) and CSS Grid (15), each split across 3 difficulty levels (5 per level).

```typescript
interface Challenge {
  id: string           // kebab-case, category-prefixed: "flex-01", "grid-03"
  category: Category   // "flexbox" | "grid"
  difficulty: Difficulty
  title: string        // short label shown in the card header
  question: string     // the actual question asked
  property: string     // CSS property being tested (shown as a coloured badge)
  preview: ChallengePreview  // visual demo configuration
  options: string[]    // 3–4 answer strings (CSS declarations)
  correctIndex: number // 0-based
  explanation: string  // shown after answering — explains WHY
}

interface ChallengePreview {
  containerStyle: React.CSSProperties  // inline styles on the preview container
  containerClass?: string              // optional Tailwind classes
  items: PreviewItem[]
}

interface PreviewItem {
  label: string        // text inside the box
  color: string        // Tailwind bg class: "bg-indigo-400"
  className?: string   // extra Tailwind classes for per-item overrides
}
```

**The preview renders real CSS** — no mocks or illustrations. `containerStyle` is applied as an inline style, which means any valid `React.CSSProperties` works.

### Engine (`src/components/learning/ChallengeEngine.tsx`)

**localStorage key:** `"css-master-v2"`

**Stored shape:**
```typescript
interface StoredProgress {
  levels: Partial<Record<LevelKey, LevelRecord>>;  // "flexbox-beginner", etc.
  globalStreak: number;
}

type LevelKey = `${Category}-${Difficulty}`;
// e.g. "flexbox-beginner" | "flexbox-intermediate" | "grid-advanced" | ...

interface LevelRecord {
  bestCorrect: number;
  totalChallenges: number;
  attempts: number;
  lastAnswers: Record<string, boolean>;  // challengeId → was correct
}
```

State inside the engine (all local, nothing in Redux):

| State | Type | Purpose |
|---|---|---|
| `screen` | `"level-select" \| "quiz" \| "completion"` | Which of the 3 screens to show |
| `difficulty` | `Difficulty \| null` | Currently active difficulty |
| `currentIndex` | `number` | Which challenge is active |
| `selectedAnswer` | `number \| null` | `null` = unanswered |
| `sessionCorrect` | `number` | Score for this session |
| `sessionAnswers` | `Record<string, boolean>` | Per-challenge result this session |
| `progress` | `StoredProgress` | Loaded from `localStorage` on mount |

**Level key format:** `"flexbox-beginner"`, `"flexbox-intermediate"`, `"flexbox-advanced"`, `"grid-beginner"`, `"grid-intermediate"`, `"grid-advanced"`. There are exactly 6 possible keys.

**Resetting a level:** The "Reset" (trash) button on the level select screen calls `resetLevel(category, difficulty)` which deletes the matching key from `progress.levels` and writes back to `localStorage`.

---

## 7. The Learning Guide System

### Overview

`FlexLearn.tsx` and `GridLearn.tsx` are **read-only, fully self-contained** learning guides. They use local `useState` and `useEffect` — no Redux, no `localStorage`. Each file is structured as a list of `<Sec>` sections with a sticky sidebar for navigation (desktop) or a horizontal pill nav (mobile).

### Pattern: `InteractiveDemo`

The key component in each guide is the `InteractiveDemo` generic:

```typescript
function InteractiveDemo<T extends string>({
  values,    // readonly T[] — the CSS values to cycle through
  initial,   // T — the default selected value
  render,    // (val: T) => React.CSSProperties — applied to the demo container
  cssLine,   // (val: T) => string — shown in the "live:" readout below the demo
  count,     // number of boxes to render (default 3 for flex, 6 for grid)
}: ...)
```

Clicking a value button calls `setActive(v)`, which re-renders the demo container with the new inline style. The `transition-all duration-300` class gives the smooth animated feel.

### Pattern: `ValCard`

Static comparison cards — one per value — used alongside `InteractiveDemo` to give a side-by-side visual overview of all values at once:

```typescript
<ValCard value="flex-start" desc="Packed to the start (default)">
  <MiniDemo style={{ justifyContent: "flex-start" }} />
</ValCard>
```

### Pattern: `Sec`

Section wrapper that:
1. Provides an `id` attribute for anchor navigation (prefixed `flex-` or `grid-`)
2. Renders a `<Badge>` with the property name
3. Renders the title and description
4. Adds `scroll-mt-20` (80px) so the header clears the fixed navbar on anchor-link jumps

### Navigation — Sticky Sidebar

Each file has a `TOC` array of `{ id, label }` objects. On desktop (`md+`), these render as a `w-44` sticky sidebar (`sticky top-20`) on the left, with all section content in a `flex-1 min-w-0` right column. On mobile (`< md`), the same TOC renders as a horizontal pill nav above the content.

**Active section tracking:** An `IntersectionObserver` with `rootMargin: "-80px 0px -75% 0px"` observes every section heading. When a heading enters the upper ~25% of the viewport (below the fixed 64px navbar), its sidebar link gains an indigo/purple left-border accent and background highlight. The `activeId` state drives both the desktop sidebar and the mobile pill nav highlights.

```typescript
useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          setActiveId(entry.target.id.slice("flex-".length)); // or "grid-"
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
```

### Adding a new property section

1. Add `{ id: "my-prop", label: "my-property" }` to the `TOC` array — it appears in the sidebar and mobile nav automatically.
2. Add a `<Sec id="my-prop" badge="my-property" title="..." desc={...}>` block inside the `<div className="flex-1 min-w-0 space-y-8">` content column.
3. Inside: use `<InteractiveDemo>` for clickable demo, `<ValCard>` grid for static comparisons, `<CodeBlock>` for the code example.
4. No other file needs to change.

---

## 8. The Certificate System

### File: `src/utils/certificate.ts`

Pure browser utility — no React, no external dependencies. Uses the native **Canvas 2D API**.

```typescript
interface CertificateOptions {
  name: string;                                    // printed on the certificate
  score?: { correct: number; total: number };      // optional score line
}

export function downloadCertificate(opts: CertificateOptions): void
```

Internally calls `drawCertificate(ctx, opts)`. The downloaded file is named `layout-lab-certificate.png`.

### Canvas layout (800 × 600 px)

```
┌──────────────── gradient bar ─────────────────┐
│                                               │
│  ⌐ corner    LAYOUT LAB           corner ¬   │
│              Certificate of Completion        │
│          ──────── gradient rule ────────      │
│                  Presented to                 │
│               [ Recipient Name ]              │
│       with a score of X/Y (Z%)  ← optional   │
│          ──────── thin rule ────────          │
│           for successfully completing         │
│              All CSS Layout Challenges        │
│          Flexbox · CSS Grid · Beginner...     │
│                Awarded on <date>              │
│                    ╭────╮                     │
│                    │ ★  │  ← radial gradient  │
│                    │CERT│     seal            │
│                    ╰────╯                     │
│                  layoutlab.dev                │
└──────────────── gradient bar ─────────────────┘
```

### Unlock logic (`src/app/learning/page.tsx`)

```typescript
const ALL_LEVEL_KEYS = [
  "flexbox-beginner", "flexbox-intermediate", "flexbox-advanced",
  "grid-beginner",    "grid-intermediate",    "grid-advanced",
] as const;

// On mount + on storage events:
const levels = JSON.parse(localStorage.getItem("css-master-v2")).levels ?? {};
const completedCount = ALL_LEVEL_KEYS.filter((k) => k in levels).length; // 0–6
const allComplete    = completedCount === ALL_LEVEL_KEYS.length;

// Score computation (passed to the certificate):
let correct = 0, total = 0;
for (const key of ALL_LEVEL_KEYS) {
  const rec = levels[key];          // LevelRecord | undefined
  if (rec) { correct += rec.bestCorrect; total += rec.totalChallenges; }
}
```

`allComplete = true` when all 6 keys are present (any score). The certificate section is **always rendered**: locked (greyed, dashed border, lock icon, N/6 progress dots) until `allComplete`, then unlocked with a gradient card, name input, and a Download button that calls `downloadCertificate({ name, score })`.

---

## 9. The Studio System

### Component composition

```
studio/page.tsx
  ├── LayoutSelector            tab: flex | grid | position
  └── [two-column grid]
      ├── StudioContent
      │     ├── FlexStudio      (when selectedLayout === "flex")
      │     │     ├── FlexControls
      │     │     │     ├── DirectionControls
      │     │     │     ├── SpreadControls
      │     │     │     ├── AlignControls
      │     │     │     ├── AlignContentControls
      │     │     │     └── WrapControls
      │     │     └── FlexDisplay
      │     │           └── FlexItem (recursive)
      │     │                 └── ItemProperties (accordion panel)
      │     ├── GridStudio      (when selectedLayout === "grid")
      │     │     ├── GridControls
      │     │     └── GridDisplay
      │     │           ├── Cell (per grid cell)
      │     │           └── Preview (zone overlay)
      │     └── PositionStudio  (when selectedLayout === "position")
      └── CodeOutput            always visible on the right
```

### Code generation trigger

Both `FlexStudio` and `GridStudio` have a `useEffect` that fires whenever their relevant state changes:

```typescript
// FlexStudio.tsx
useEffect(() => {
  const code = generateFlexboxCode(
    { flexDirection, justifyContent, ..., items },
    outputFormat
  );
  onCodeGenerate(code);   // lifts result to studio/page.tsx
}, [flexDirection, justifyContent, ..., outputFormat, onCodeGenerate]);
```

`onCodeGenerate` is a `useCallback`-stabilized setter from `studio/page.tsx`. The output format selector is local state in `page.tsx` — changing it re-triggers this effect.

### Flex item nesting

`FlexContainer.isContainer` converts any item into a sub-flex-container. The `toggleGroup` reducer enforces a max depth of 2 (checked by `findItemById` depth before the mutation). The `FlexItem` component renders recursively: if `item.isContainer && item.childItems.length > 0`, it renders its children as nested `FlexItem`s.

`selectedContainerId` tracks which sub-container's properties the controls are editing. When `null`, the root container is active. `selectActiveContainerProps` (a memoized selector) returns the right property set for whichever is active.

---

## 10. Code Generator

**File:** `src/utils/codeGenerator.ts`

Pure functions — no side effects, no React:

| Export | Input | Output |
|---|---|---|
| `generateFlexboxCode` | `EnhancedFlexboxProps`, `OutputFormat` | `{ html, jsx }` or `{ css, html, jsx }` |
| `generateGridCode` | `GridProps`, `OutputFormat` | `{ html, jsx }` or `{ css, html, jsx }` |
| `generatePositionCode` | `PositionProps`, `OutputFormat` | `string` or `{ css, html }` |

The `OutputFormat` drives three code paths:

1. **`"tailwind"`** — builds class name arrays using the `tailwindMap` lookup table, outputs `<div class="...">` (HTML) and `<div className="...">` (JSX).
2. **`"css"`** — converts camelCase `React.CSSProperties` keys to kebab-case, outputs a `<style>` block + HTML + JSX.
3. **`"bootstrap"`** — uses the `bootstrapMap` lookup table, outputs `<div class="d-flex ...">`.

For the Flexbox generator, `generateNestedItems` is a recursive helper that walks the `FlexContainer` tree and outputs the correct markup for each level.

---

## 11. Routing & Pages

| Route | Server/Client | Key state |
|---|---|---|
| `/` | `"use client"` (for animations) | `selectedLayout`, `progress`, `isVisible` |
| `/learning` | `"use client"` | `category`, `mode` (`"learn" \| "sandbox" \| "challenge"`), `allComplete`, `completedCount`, `score`, `userName` |
| `/studio` | `"use client"` | `selectedLayout`, `outputFormat`, `generatedCode`, `copiedState` |

The `/learning` page starts in `"learn"` mode so first-time users land on the reading guide. `mode` is local state — it resets on navigation away and back.

All pages are **statically prerendered** (`○` in build output). No server-side data fetching. The `"use client"` directive is needed for interactivity but does not prevent static generation.

The `ReduxProvider` is rendered inside `<main>` in `layout.tsx` (not at the root) to isolate the client boundary and keep `Navigation` and `Footer` as server-renderable.

---

## 12. Styling Conventions

**Tailwind-first.** Inline styles are only used for values that change at runtime (flex container styles, grid template strings, item colours).

**Class construction:** Multi-condition class strings use array + `.filter(Boolean).join(" ")` rather than template literals or `clsx`:

```tsx
className={[
  "base-classes",
  isActive ? "active-classes" : "",
  hasError ? "error-classes" : "",
].filter(Boolean).join(" ")}
```

**Custom animations** in `tailwind.config.ts`:
- `animate-slow-spin` — 20s spin (hero background blobs)
- `animate-slow-spin-reverse` — 25s reverse spin
- `animate-fadeIn` / `animate-fadeOut` — used in mobile code-scroll hint

**Global CSS** (`app/globals.css`): Only Tailwind directives and the `animate-float` keyframe.

**Studio CSS** (`app/style.css`): Grid studio cell styles that can't be expressed in Tailwind (`.cell`, `.selected`, `.current` for the drag-select visualisation).

---

## 13. Adding Features — Step-by-Step Recipes

### Add a new challenge

1. Open `src/data/challenges.ts`.
2. Add a `Challenge` object to `flexChallenges` or `gridChallenges`.
3. Use a unique `id` following the pattern `flex-NN` / `grid-NN` (current max: `flex-15`, `grid-15`).
4. Test the visual preview using inline `containerStyle` + `items`.
5. That is all — no other file needs to change.

### Add a new learn section to FlexLearn or GridLearn

1. Add `{ id: "my-prop", label: "my-property" }` to the `TOC` array near the top of the file.
2. Add a `<Sec id="my-prop" badge="my-property" title="..." desc={...}>` block inside the `<div className="flex-1 min-w-0 space-y-8">` content column.
3. Inside the section, add one of:
   - `<InteractiveDemo values={[...]} initial={...} render={v => ({...})} cssLine={v => ...} />` — for a clickable live demo
   - A `<div className="grid ...">` of `<ValCard>` components — for a static side-by-side comparison
   - Both — interactive demo first, then a static grid of all values
4. End the section with `<CodeBlock code={`...`} />`.
5. No other file needs to change. The new section appears in the sidebar automatically.

### Add a new output format (e.g., "styled-components")

1. Add `"styled-components"` to `OutputFormat` in `src/utils/types.ts`.
2. Add a `styledComponentsMap` in `src/utils/codeGenerator.ts`.
3. Add the code path in `generateFlexboxCode` / `generateGridCode`.
4. Add the format button to `AVAILABLE_FORMATS` in `src/components/studio/CodeOutput.tsx`.
5. Handle rendering in `CodeOutput`'s code-block section.

### Add a new flex property control

1. Create a `MyControl.tsx` in `src/components/studio/flex/` following the pattern of `DirectionControls.tsx` — accepts `value`, `setValue`, `colors`, `svg` props.
2. Add the matching prop types to `FlexControlsProps` in `src/utils/types.ts`.
3. Wire it into `FlexControls.tsx`.
4. Add the corresponding action to `flexSlice.ts` and the property to `FlexState`.
5. Update `selectActiveContainerProps` in `flexSelectors.ts` to include the new property.
6. Expose it via `useFlexStudio.ts`.
7. Add it to `generateFlexboxCode` in `codeGenerator.ts`.

### Add state persistence (localStorage) for the Studio

Currently Studio state resets on page refresh. To persist Redux state:

1. `npm install redux-persist`
2. Wrap the flex/grid reducers with `persistReducer` in `store/index.ts`.
3. Add `<PersistGate>` inside `ReduxProvider.tsx`.
4. Consider blacklisting `draggedItemId`, `targetItemId`, `isDragging`, `past`, `future` from persistence to keep storage clean.

---

## 14. Known Limitations & Future Work

| Area | Current state | Path forward |
|---|---|---|
| **Studio persistence** | State resets on refresh | Add `redux-persist` (see recipe above) |
| **Testing** | No test runner configured | Add Vitest + React Testing Library; test pure functions (`generateFlexboxCode`, `findItemById`, reducers) first |
| **Position Studio** | Hidden tab (no `LayoutSelector` entry) | Uncomment in `LayoutSelector.tsx` and add position challenges |
| **Bootstrap format** | Code path exists in generator, not exposed in UI | Add to `AVAILABLE_FORMATS` in `CodeOutput.tsx` |
| **ResizeObserver** | `CodeBlock` uses `setTimeout` for measurements | Replace with `ResizeObserver` for more accurate overflow detection |
| **Error boundaries** | None | Wrap `FlexStudio` and `GridStudio` in an `ErrorBoundary` to prevent full-page crashes |
| **Accessibility** | Drag-and-drop is mouse-only | Implement keyboard-based reordering with arrow keys in `FlexDisplay` |
| **Learn guide animations** | Section content is static after load | Add scroll-triggered entry animations (translate-y + opacity fade) to individual `ValCard` components |
