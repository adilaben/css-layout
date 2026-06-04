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
| Dark mode preference | `ThemeProvider.tsx` | `localStorage` (`"cssmaster-theme"`) |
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
  items: FlexContainer[];
  flexDirection: FlexDirection;
  justifyContent: JustifyContent;
  alignItems: AlignItems;
  alignContent: AlignContent;
  flexWrap: FlexWrap;
  gap: number;
  padding: number;
  selectedContainerId: string | null;
  draggedItemId: string | null;
  targetItemId: string | null;
  isDragging: boolean;
  nextItemNumber: number;
  past: FlexSnapshot[];    // undo history (max 50)
  future: FlexSnapshot[];  // redo stack (max 50)
}
```

**History pattern:** `pushHistory(state)` is called at the top of any mutating reducer. It pushes the current snapshot to `past[]` and clears `future[]`. Undo pops from `past`, Redo pops from `future`.

**Nested item tree:** `FlexContainer` can contain `childItems: FlexContainer[]`. The tree depth is capped at 2 sub-levels by the `toggleGroup` reducer. Pure helper functions (`findItemById`, `updateNestedProperty`, etc.) operate on draft arrays — safe inside Immer-wrapped reducers.

### Grid slice (`store/grid/gridSlice.ts`)

```typescript
interface GridState {
  config: GridConfig;
  grid: boolean[][];
  zones: Zone[];
  selected: GridPosition | null;
  lastSelected: GridPosition | undefined;
  currentSelection: (Zone & { current: true }) | null;
  lastClickTime: number;  // for double-click detection — must come from payload, not Date.now()
}
```

### Custom hooks — the Redux boundary

Components **never import from the store directly**. They use the two custom hooks:

```typescript
const { items, flexDirection, ..., setFlexDirection, handleAddItem, ... } = useFlexStudio();
const { cols, rows, ..., handleGridChange, handleMouseDown, ... } = useGridStudio();
```

### Typed hooks

```typescript
// src/store/hooks.ts
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector = <T>(selector: (state: RootState) => T): T =>
  useSelector<RootState, T>(selector);
```

Always import these instead of the plain React-Redux versions.

---

## 3. Folder Structure Deep Dive

```
src/
├── app/
│   ├── globals.css             Tailwind directives + custom keyframes
│   ├── style.css               Grid studio cell styles (can't be expressed in Tailwind)
│   ├── layout.tsx              Root layout — server component
│   │                           ThemeProvider wraps everything; blocking inline script
│   │                           sets dark class before React hydrates (no FOUC)
│   ├── page.tsx                Landing page — "use client"
│   ├── learning/page.tsx       Learning page — "use client"
│   │                           Modes: learn | sandbox | challenge
│   │                           Certificate: always visible; locked/unlocked by progress
│   └── studio/page.tsx         Studio page — "use client"
│
├── components/
│   ├── providers/
│   │   ├── ReduxProvider.tsx   "use client" wrapper for Redux <Provider>
│   │   └── ThemeProvider.tsx   Dark mode context; reads/writes "cssmaster-theme" in localStorage
│   ├── Navigation.tsx          Sticky nav (sky accent, dark-mode toggle button)
│   ├── Footer.tsx
│   │
│   ├── home/                   Stateless landing page sections
│   │   ├── CTA.tsx
│   │   ├── FAQ.tsx
│   │   ├── HowItWorks.tsx
│   │   └── Testimonials.tsx
│   │
│   ├── learning/
│   │   ├── ChallengeEngine.tsx The quiz engine
│   │   ├── FlexLearn.tsx       Flexbox visual guide
│   │   │                       12 Sec sections, sky color palette
│   │   │                       Sticky sidebar (md+) / pill nav (mobile)
│   │   │                       IntersectionObserver tracks active section
│   │   ├── GridLearn.tsx       CSS Grid visual guide
│   │   │                       12 Sec sections, violet color palette
│   │   │                       Sticky sidebar (md+) / pill nav (mobile)
│   │   │                       IntersectionObserver tracks active section
│   │   ├── FlexboxLearning.tsx Flexbox sandbox (local state)
│   │   └── GridLearning.tsx    Grid sandbox (local state)
│   │
│   └── studio/
│       ├── CodeOutput.tsx
│       ├── FlexStudio.tsx
│       ├── GridStudio.tsx
│       ├── LayoutSelector.tsx
│       ├── PositionStudio.tsx
│       ├── StudioContent.tsx
│       ├── flex/               Direction/Spread/Align/Wrap controls + FlexDisplay + FlexItem
│       └── grid/               Cell + GridControls + GridDisplay + Preview
│
├── data/
│   └── challenges.ts           30 challenge definitions — pure data, no JSX
│
├── hooks/
│   ├── useFlexStudio.ts
│   └── useGridStudio.ts
│
├── store/
│   ├── index.ts
│   ├── hooks.ts
│   ├── flex/ (flexSlice.ts, flexSelectors.ts)
│   └── grid/ (gridSlice.ts, gridSelectors.ts)
│
└── utils/
    ├── types.ts
    ├── codeGenerator.ts
    ├── certificate.ts          Canvas certificate — accepts { name, score? }; 800×600 px
    └── getRandomColor.ts
```

---

## 4. Data Flow Diagrams

### Flex Studio — property change

```
User clicks "flex-direction: column"
  │
  ▼
FlexControls → setFlexDirection("column")  [from useFlexStudio]
  │
  ▼
useFlexStudio → dispatch(setFlexDirection("column"))
  │
  ▼
flexSlice reducer
  ├─ pushHistory(state)
  ├─ If selectedContainerId → updateNestedProperty(...)
  └─ Else → state.flexDirection = "column"
  │
  ▼
Redux store → FlexDisplay re-renders + FlexStudio useEffect → generateFlexboxCode → CodeOutput
```

### Learning Mode — answer submission

```
User clicks answer
  │
  ▼
ChallengeEngine.handleAnswer(index)
  ├─ setSelectedAnswer / setSessionAnswers / setSessionCorrect
  └─ saveProgress() → localStorage("css-master-v2")

On final answer:
  handleNext() → saveProgress({ levels: { "flexbox-beginner": { bestCorrect, ... } } })
              → setScreen("completion")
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
       → all 6 present? → setAllComplete(bool)
       → sum bestCorrect/totalChallenges → setScore({ correct, total })
  │
  ├─ allComplete = false → locked card (dashed border, lock icon, N/6 dots)
  └─ allComplete = true  → gradient card with name input + Download button

User types name, clicks Download
  │
  ▼
downloadCertificate({ name, score }) [utils/certificate.ts]
  ├─ createElement("canvas") 800×600
  ├─ drawCertificate(ctx, { name, score })
  │     ├─ "Presented to [name]"
  │     └─ "with a score of X/Y (Z%)"  ← only if score provided
  └─ toDataURL → <a download="layout-lab-certificate.png"> click → PNG saved
```

---

## 5. TypeScript Type System

All types live in `src/utils/types.ts`. Import directly from `@/utils/types`.

```typescript
type LayoutMode   = "flex" | "grid" | "position"
type OutputFormat = "tailwind" | "css" | "bootstrap"
type FlexDirection  = "row" | "column" | "row-reverse" | "column-reverse"
type JustifyContent = "flex-start" | "flex-end" | "center" | ...
type AlignItems     = "flex-start" | "flex-end" | "center" | "stretch" | "baseline"
type FlexWrap       = "nowrap" | "wrap" | "wrap-reverse"

interface FlexContainer {
  id: string; color: string
  flexGrow: number; flexShrink: number; flexBasis: string
  alignSelf: AlignSelf; order: number
  isContainer: boolean; childItems: FlexContainer[]  // recursive
  flexDirection?: FlexDirection; justifyContent?: JustifyContent; ...
  width?: string | number; widthUnit?: "px" | "%"
  height?: string | number; heightUnit?: "px" | "%"
}

interface GridConfig { cols, rows, colGap, rowGap, padding }
interface Zone { start: GridPosition; end: GridPosition; current?: boolean }

type ItemModificationFunction = (
  itemId: string,
  propertyName: keyof FlexContainer,
  value: FlexContainer[keyof FlexContainer]
) => void
```

---

## 6. The Challenge System

### Data (`src/data/challenges.ts`)

Pure TypeScript — no React, no side effects. **30 challenges**: Flexbox (15) + CSS Grid (15), 3 difficulty levels × 5 challenges each.

```typescript
interface Challenge {
  id: string           // "flex-01" | "grid-03" — never reuse
  category: Category   // "flexbox" | "grid"
  difficulty: Difficulty
  title: string
  question: string
  property: string     // CSS property tested (shown as badge)
  preview: ChallengePreview
  options: string[]    // 3–4 choices
  correctIndex: number // 0-based
  explanation: string  // shown after answering
}
```

**Previews render real CSS** — `containerStyle` is applied as an inline style, so any valid `React.CSSProperties` works.

### Engine (`src/components/learning/ChallengeEngine.tsx`)

**localStorage key:** `"css-master-v2"`

```typescript
interface StoredProgress {
  levels: Partial<Record<LevelKey, LevelRecord>>;
  globalStreak: number;
}
type LevelKey = `${Category}-${Difficulty}`;
// 6 possible keys: "flexbox-beginner" ... "grid-advanced"

interface LevelRecord {
  bestCorrect: number;
  totalChallenges: number;
  attempts: number;
  lastAnswers: Record<string, boolean>;  // challengeId → was correct
}
```

All engine state is local — nothing in Redux.

---

## 7. The Learning Guide System

### Overview

`FlexLearn.tsx` and `GridLearn.tsx` are self-contained reading guides. They use `useState` + `useEffect` — no Redux, no `localStorage`. Each has a sticky sidebar (desktop) or horizontal pill nav (mobile), with `IntersectionObserver` tracking the active section.

**Color palettes:**
- FlexLearn — sky (`bg-sky-500`, `border-sky-500`, `dark:bg-sky-950/30`)
- GridLearn — violet (`bg-violet-600`, `border-violet-500`, `dark:bg-violet-950/30`)

### Navigation — Sticky Sidebar

Each file has a `TOC` array of `{ id, label }`. On `md+` screens a `w-44 sticky top-20` sidebar renders on the left; the content is `flex-1 min-w-0`. On mobile (`< md`) the same TOC renders as horizontal pills above the content.

**Active section tracking:**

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

`rootMargin: "-80px 0px -75% 0px"` means a section becomes active when its heading enters the upper ~25% of the viewport (below the fixed 64px navbar).

### Pattern: `Sec`

Section wrapper: provides `id` for anchors, renders `<Badge>`, title, description. Uses `scroll-mt-20` (80px) so anchor jumps clear the fixed navbar.

### Adding a new property section

1. Add `{ id: "my-prop", label: "my-property" }` to the `TOC` array — sidebar + mobile nav update automatically.
2. Add `<Sec id="my-prop" ...>` inside the `<div className="flex-1 min-w-0 space-y-8">` content column.
3. Inside: `<InteractiveDemo>` for a clickable demo, `<ValCard>` grid for static comparisons, `<CodeBlock>` for the code example.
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

Downloaded file: `layout-lab-certificate.png`.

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

### Unlock logic (`learning/page.tsx`)

```typescript
const ALL_LEVEL_KEYS = [
  "flexbox-beginner", "flexbox-intermediate", "flexbox-advanced",
  "grid-beginner",    "grid-intermediate",    "grid-advanced",
] as const;

// On mount + storage events:
const completedCount = ALL_LEVEL_KEYS.filter((k) => k in levels).length; // 0–6
const allComplete    = completedCount === ALL_LEVEL_KEYS.length;

// Score (passed to the certificate):
let correct = 0, total = 0;
ALL_LEVEL_KEYS.forEach((key) => {
  const rec = levels[key]; // LevelRecord | undefined
  if (rec) { correct += rec.bestCorrect; total += rec.totalChallenges; }
});
```

Certificate section is **always rendered**: locked (grey dashed border, lock icon, N/6 dots) until `allComplete`, then unlocked with a sky gradient, name input, and download button.

---

## 9. The Studio System

### Component composition

```
studio/page.tsx
  ├── LayoutSelector            tab: flex | grid | position
  └── [two-column grid]
      ├── StudioContent
      │     ├── FlexStudio  → FlexControls + FlexDisplay → FlexItem (recursive)
      │     ├── GridStudio  → GridControls + GridDisplay → Cell + Preview
      │     └── PositionStudio
      └── CodeOutput            always visible on the right
```

### Code generation trigger

```typescript
// FlexStudio.tsx
useEffect(() => {
  const code = generateFlexboxCode({ flexDirection, ..., items }, outputFormat);
  onCodeGenerate(code);
}, [flexDirection, ..., outputFormat, onCodeGenerate]);
```

`onCodeGenerate` is a `useCallback`-stabilized setter from `studio/page.tsx`. Changing the output format re-triggers the effect.

---

## 10. Code Generator

**File:** `src/utils/codeGenerator.ts` — pure functions, no side effects:

| Export | Output |
|---|---|
| `generateFlexboxCode` | Tailwind classes / native CSS + HTML + JSX |
| `generateGridCode` | Tailwind classes / native CSS + HTML + JSX |
| `generatePositionCode` | CSS string or `{ css, html }` |

Three code paths driven by `OutputFormat`: `"tailwind"` (class arrays), `"css"` (kebab-case properties), `"bootstrap"` (bootstrapMap lookup).

---

## 11. Routing & Pages

| Route | Key local state |
|---|---|
| `/` | `selectedLayout`, `progress`, `isVisible` |
| `/learning` | `category`, `mode`, `allComplete`, `completedCount`, `score`, `userName` |
| `/studio` | `selectedLayout`, `outputFormat`, `generatedCode` |

All pages are statically prerendered. The `"use client"` directive is needed for interactivity but does not prevent static generation.

`ThemeProvider` wraps the entire app inside `layout.tsx`. It provides a `useTheme()` hook consumed by `Navigation.tsx` (dark-mode toggle). The blocking inline `<script>` in `<head>` reads `localStorage` before React hydrates to set `class="dark"` on `<html>` — preventing flash of unstyled content.

---

## 12. Styling Conventions

**Tailwind-first.** Inline styles only for runtime-dynamic values (flex container styles, grid template strings, item colours).

**Dark mode:** Uses Tailwind's `dark:` variant. The `dark` class is toggled on `<html>` by `ThemeProvider`. Follow the existing file patterns:
- Surfaces: `bg-white dark:bg-slate-900`
- Borders: `border-slate-200 dark:border-slate-800`
- Text: `text-slate-700 dark:text-slate-300`
- Flex accent: `sky-*` / `dark:sky-*`
- Grid accent: `violet-*` / `dark:violet-*`

**Custom animations** in `tailwind.config.ts`:
- `animate-slow-spin` / `animate-slow-spin-reverse` — hero background blobs
- `animate-fadeIn` / `animate-fadeOut` — mobile code-scroll hint

---

## 13. Adding Features — Step-by-Step Recipes

### Add a new challenge

1. Open `src/data/challenges.ts`, add a `Challenge` to `flexChallenges` or `gridChallenges`.
2. Use a unique `id` (`flex-NN` / `grid-NN`, current max: `flex-15`, `grid-15`).
3. Done — no other file needs to change.

### Add a new learn section

1. Add `{ id: "my-prop", label: "my-property" }` to the `TOC` array.
2. Add `<Sec id="my-prop" ...>` inside the `<div className="flex-1 min-w-0 space-y-8">` content column.
3. Inside: `<InteractiveDemo>`, `<ValCard>` grid, `<CodeBlock>`.
4. Done — sidebar updates automatically.

### Add a new output format

1. Add the literal to `OutputFormat` in `src/utils/types.ts`.
2. Add a lookup map + code path in `src/utils/codeGenerator.ts`.
3. Add the format button to `AVAILABLE_FORMATS` in `src/components/studio/CodeOutput.tsx`.

### Add state persistence for the Studio

1. `npm install redux-persist`
2. Wrap reducers with `persistReducer` in `store/index.ts`.
3. Add `<PersistGate>` inside `ReduxProvider.tsx`.
4. Blacklist `draggedItemId`, `targetItemId`, `isDragging`, `past`, `future`.

---

## 14. Known Limitations & Future Work

| Area | Current state | Path forward |
|---|---|---|
| **Studio persistence** | State resets on refresh | Add `redux-persist` (see recipe above) |
| **Testing** | No test runner configured | Add Vitest + React Testing Library; start with pure functions |
| **Position Studio** | Hidden tab | Uncomment in `LayoutSelector.tsx` and add position challenges |
| **Bootstrap format** | Generator exists, not exposed in UI | Add to `AVAILABLE_FORMATS` in `CodeOutput.tsx` |
| **Accessibility** | Drag-and-drop is mouse-only | Keyboard reordering with arrow keys in `FlexDisplay` |
| **Learn guide animations** | Content is static after load | Scroll-triggered entry animations on `ValCard` components |
