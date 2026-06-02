# CSS Master

> An interactive playground to learn, practice, and perfect modern CSS layouts — visually.

CSS Master is a free, no-login-required web application that teaches CSS layout techniques through two complementary tools:

- **Learning Mode** — Quiz-style challenges that test your knowledge of Flexbox and Grid properties, with instant visual feedback, streak tracking, and progress saving.
- **Layout Studio** — A drag-and-drop canvas where you build Flexbox and Grid layouts visually and instantly get production-ready CSS or Tailwind code.

---

## Features

### Learning Mode
- **30 challenges** across Flexbox (15) and CSS Grid (15)
- Three difficulty levels: Beginner, Intermediate, Advanced
- Multiple-choice questions with live CSS visual previews
- Instant explanation after every answer
- Streak counter and per-challenge progress dots
- **Sandbox tab** — free-form playground to explore properties without pressure
- Progress persisted to `localStorage` — survives page refresh
- Zero login required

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
│   │   │   └── page.tsx        # Learning Mode page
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
