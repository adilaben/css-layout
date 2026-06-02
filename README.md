# CSS Master

> An interactive platform to read, practice, and master modern CSS layouts — from a visual guide to hands-on challenges.

CSS Master is a free, no-login-required web application that teaches CSS layout techniques through two complementary tools:

- **Learning Mode** — A complete three-step learning journey: study every property in an interactive visual guide, experiment freely in the Sandbox, then quiz yourself with 30 challenges and earn a downloadable certificate.
- **Layout Studio** — A drag-and-drop canvas where you build Flexbox and Grid layouts visually and instantly get production-ready CSS or Tailwind code.

---

## Features

### Learning Mode

The learning page has three modes, designed to be used in order:

#### 1. Learn tab (new)
- **Flexbox guide** — 12 sections covering every core property: `flex-direction`, `justify-content`, `align-items`, `flex-wrap`, `align-content`, `gap`, `flex-grow`, `flex-shrink`, `flex` shorthand, `align-self`, `order`
- **CSS Grid guide** — 12 sections covering: `grid-template-columns/rows`, `fr` + `repeat()`, `gap`, `grid-column`/`grid-row` (span + line placement), `grid-template-areas`, `auto-fill` vs `auto-fit`, `minmax()`, `place-items`, `grid-auto-flow: dense`, implicit grid
- Each section includes an **interactive live demo** (click a value to see it applied in real time), static value-card comparisons, and a copy-ready code example
- Horizontal table-of-contents chips for quick navigation

#### 2. Sandbox tab
- Free-form playground to experiment with Flexbox or Grid properties without any scoring or pressure

#### 3. Challenge tab
- **30 challenges** across Flexbox (15) and CSS Grid (15)
- Three difficulty levels: Beginner, Intermediate, Advanced
- Multiple-choice questions with live CSS visual previews
- Instant explanation after every answer
- Streak counter and per-challenge progress minimap
- Progress persisted to `localStorage` — survives page refresh

#### Certificate
- Complete all 6 levels (both categories × all difficulties) to unlock a **Download Certificate** button
- Certificate is generated client-side on an HTML Canvas and downloaded as a PNG — no server, no account

---

### Layout Studio
- Interactive Flexbox builder — add/remove items, drag to reorder, nest containers
- Interactive Grid builder — click-drag to define zones, adjust columns/rows/gaps
- Position Studio — drag elements on a canvas to generate CSS positioning code
- Real-time code generation in **Tailwind CSS** and **native CSS** (HTML + JSX variants)
- Copy individual snippets or copy all at once
- Download as `.txt` or share via the Web Share API
- Undo/Redo (50-step history) in the Flexbox Studio
- Item-level property panel: flex-grow, flex-shrink, flex-basis, align-self, order, width, height

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript 5 (strict) |
| Styling | Tailwind CSS 3 |
| State | Redux Toolkit (RTK) |
| Icons | lucide-react |
| Drag & Drop (Position Studio) | @dnd-kit/core |

No external dependencies are required for the certificate generator — it uses the browser's native Canvas 2D API.

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Install & Run

```bash
# Clone the repo
git clone https://github.com/your-username/css-master.git
cd css-master

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server with hot-reload |
| `npm run build` | Production build (runs lint + type-check) |
| `npm run start` | Serve the production build locally |
| `npm run lint` | Run ESLint |

---

## Project Structure

```
css-master/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── layout.tsx          # Root layout (Navigation, Footer, Redux provider)
│   │   ├── page.tsx            # Landing page (hero, HowItWorks, FAQ, CTA)
│   │   ├── learning/
│   │   │   └── page.tsx        # Learning Mode page (Learn / Sandbox / Challenge)
│   │   └── studio/
│   │       └── page.tsx        # Layout Studio page
│   │
│   ├── components/
│   │   ├── providers/
│   │   │   └── ReduxProvider.tsx
│   │   ├── home/               # Landing page sections
│   │   │   ├── CTA.tsx
│   │   │   ├── FAQ.tsx
│   │   │   ├── HowItWorks.tsx
│   │   │   └── Testimonials.tsx
│   │   ├── learning/           # Learning Mode components
│   │   │   ├── ChallengeEngine.tsx   # Quiz engine (progress, streaks, feedback)
│   │   │   ├── FlexLearn.tsx         # Flexbox visual learning guide
│   │   │   ├── GridLearn.tsx         # CSS Grid visual learning guide
│   │   │   ├── FlexboxLearning.tsx   # Flexbox sandbox
│   │   │   └── GridLearning.tsx      # Grid sandbox
│   │   └── studio/             # Layout Studio components
│   │       ├── CodeOutput.tsx
│   │       ├── FlexStudio.tsx
│   │       ├── GridStudio.tsx
│   │       ├── LayoutSelector.tsx
│   │       ├── PositionStudio.tsx
│   │       ├── StudioContent.tsx
│   │       ├── flex/           # Flexbox-specific controls & display
│   │       └── grid/           # Grid-specific controls & display
│   │
│   ├── data/
│   │   └── challenges.ts       # All quiz challenge data (add new challenges here)
│   │
│   ├── hooks/
│   │   ├── useFlexStudio.ts    # Redux-backed hook for Flex Studio
│   │   └── useGridStudio.ts    # Redux-backed hook for Grid Studio
│   │
│   ├── store/
│   │   ├── index.ts            # configureStore
│   │   ├── hooks.ts            # useAppDispatch / useAppSelector
│   │   ├── flex/
│   │   │   ├── flexSlice.ts    # Flex state, reducers, actions
│   │   │   └── flexSelectors.ts
│   │   └── grid/
│   │       ├── gridSlice.ts
│   │       └── gridSelectors.ts
│   │
│   └── utils/
│       ├── types.ts            # All shared TypeScript types
│       ├── codeGenerator.ts    # CSS / Tailwind code generation logic
│       ├── certificate.ts      # Canvas-based certificate PNG generator
│       └── getRandomColor.ts
│
├── public/
├── tailwind.config.ts
├── next.config.mjs
└── tsconfig.json
```

---

## Adding New Challenges

All quiz content lives in [`src/data/challenges.ts`](src/data/challenges.ts). Each entry is a `Challenge` object:

```typescript
{
  id: "flex-16",                   // unique string — never reuse
  category: "flexbox",             // "flexbox" | "grid"
  difficulty: "intermediate",      // "beginner" | "intermediate" | "advanced"
  title: "My New Challenge",
  question: "Which property does X?",
  property: "the-css-property",    // shown as a badge label
  preview: {
    containerStyle: { display: "flex", gap: 8 },
    items: [
      { label: "1", color: "bg-indigo-400" },
      { label: "2", color: "bg-purple-400", className: "flex-1" },
    ],
  },
  options: ["wrong A", "correct B", "wrong C", "wrong D"],
  correctIndex: 1,                 // 0-based index into options[]
  explanation: "Because...",       // shown after the user answers
}
```

Append to `flexChallenges` or `gridChallenges` — the UI picks it up automatically with no other changes required.

---

## Adding a New Learn Section

Each learning guide (`FlexLearn.tsx` / `GridLearn.tsx`) is a list of `<Sec>` components. To add a new property section:

1. Add an entry to the `TOC` array at the top of the file (provides the navigation chip and anchor).
2. Add a `<Sec id="…" badge="…" title="…" desc={…}>` block anywhere in the JSX.
3. Inside the section, use `<InteractiveDemo>` for a clickable live demo or `<ValCard>` for static value comparisons, then close with a `<CodeBlock>`.

---

## Adding a New Studio Layout

1. Create `src/components/studio/MyStudio.tsx` implementing `StudioProps` from `@/utils/types`.
2. Add the new `LayoutMode` literal to the `LayoutMode` union in `src/utils/types.ts`.
3. Add the tab button in `src/components/studio/LayoutSelector.tsx`.
4. Register the component in `src/components/studio/StudioContent.tsx`.
5. Add the matching code generator export in `src/utils/codeGenerator.ts`.

---

## License

MIT — free to use, fork, and modify.

---

*Made with love by [adilaben](https://adilaben.com)*
