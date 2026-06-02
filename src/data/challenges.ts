// ─────────────────────────────────────────────
// Challenge data — all quiz content lives here.
// To add a new challenge, append an entry to the relevant array.
// ─────────────────────────────────────────────

export type Difficulty = "beginner" | "intermediate" | "advanced";
export type Category = "flexbox" | "grid";

export interface PreviewItem {
  label: string;
  /** Tailwind colour classes, e.g. "bg-indigo-400" */
  color: string;
  /** Extra Tailwind classes applied to this individual item */
  className?: string;
}

export interface ChallengePreview {
  /** Inline styles on the container */
  containerStyle: React.CSSProperties;
  /** Tailwind classes on the container */
  containerClass?: string;
  items: PreviewItem[];
}

export interface Challenge {
  id: string;
  category: Category;
  difficulty: Difficulty;
  title: string;
  /** One-sentence question shown to the user */
  question: string;
  preview: ChallengePreview;
  /** 3–4 answer options */
  options: string[];
  /** Zero-based index into options */
  correctIndex: number;
  /** Shown after the user answers */
  explanation: string;
  /** The CSS property being tested, shown as a hint label */
  property: string;
}

// ─────────────────────────────────────────────
// Flexbox challenges
// ─────────────────────────────────────────────

const flexChallenges: Challenge[] = [
  {
    id: "flex-01",
    category: "flexbox",
    difficulty: "beginner",
    title: "Row or Column?",
    question: "Which property stacks items vertically (top to bottom)?",
    property: "flex-direction",
    preview: {
      containerStyle: { display: "flex", flexDirection: "column", gap: 8, padding: 12 },
      items: [
        { label: "1", color: "bg-indigo-400" },
        { label: "2", color: "bg-purple-400" },
        { label: "3", color: "bg-pink-400" },
      ],
    },
    options: [
      "flex-direction: row",
      "flex-direction: column",
      "align-items: column",
      "display: column",
    ],
    correctIndex: 1,
    explanation:
      "flex-direction: column makes the main axis run top-to-bottom, stacking items vertically. The default (row) places them side by side.",
  },
  {
    id: "flex-02",
    category: "flexbox",
    difficulty: "beginner",
    title: "Center Everything",
    question: "Which combination centers items both horizontally and vertically?",
    property: "justify-content + align-items",
    preview: {
      containerStyle: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: 8,
        padding: 12,
        minHeight: 120,
      },
      items: [
        { label: "1", color: "bg-indigo-400" },
        { label: "2", color: "bg-purple-400" },
        { label: "3", color: "bg-pink-400" },
      ],
    },
    options: [
      "justify-content: center",
      "align-items: center",
      "justify-content: center + align-items: center",
      "margin: auto",
    ],
    correctIndex: 2,
    explanation:
      "justify-content: center aligns items along the main axis (horizontally for row); align-items: center aligns on the cross axis (vertically). Both together create perfect centering.",
  },
  {
    id: "flex-03",
    category: "flexbox",
    difficulty: "beginner",
    title: "Space Between",
    question: "Which value pushes items to the ends with equal space between them?",
    property: "justify-content",
    preview: {
      containerStyle: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 12,
      },
      items: [
        { label: "1", color: "bg-indigo-400" },
        { label: "2", color: "bg-purple-400" },
        { label: "3", color: "bg-pink-400" },
      ],
    },
    options: [
      "justify-content: space-around",
      "justify-content: space-evenly",
      "justify-content: space-between",
      "justify-content: flex-end",
    ],
    correctIndex: 2,
    explanation:
      "space-between places equal space between items but no space at the edges. space-around adds half-size space at the edges; space-evenly adds equal space everywhere.",
  },
  {
    id: "flex-04",
    category: "flexbox",
    difficulty: "beginner",
    title: "Wrap It Up",
    question: "What makes items wrap to a new line when they run out of space?",
    property: "flex-wrap",
    preview: {
      containerStyle: {
        display: "flex",
        flexWrap: "wrap",
        gap: 8,
        padding: 12,
        maxWidth: 200,
      },
      items: [
        { label: "1", color: "bg-indigo-400", className: "w-16" },
        { label: "2", color: "bg-purple-400", className: "w-16" },
        { label: "3", color: "bg-pink-400", className: "w-16" },
        { label: "4", color: "bg-blue-400", className: "w-16" },
        { label: "5", color: "bg-emerald-400", className: "w-16" },
      ],
    },
    options: [
      "flex-wrap: nowrap",
      "overflow: wrap",
      "flex-wrap: wrap",
      "flex-direction: row-wrap",
    ],
    correctIndex: 2,
    explanation:
      "flex-wrap: wrap allows items to move to a new line when the container is full. The default nowrap forces all items onto a single line, causing overflow.",
  },
  {
    id: "flex-05",
    category: "flexbox",
    difficulty: "intermediate",
    title: "Reversed Row",
    question: "Which value renders items right-to-left?",
    property: "flex-direction",
    preview: {
      containerStyle: {
        display: "flex",
        flexDirection: "row-reverse",
        gap: 8,
        padding: 12,
      },
      items: [
        { label: "1", color: "bg-indigo-400" },
        { label: "2", color: "bg-purple-400" },
        { label: "3", color: "bg-pink-400" },
      ],
    },
    options: [
      "flex-direction: reverse",
      "flex-direction: row-reverse",
      "direction: rtl",
      "justify-content: flex-end",
    ],
    correctIndex: 1,
    explanation:
      "flex-direction: row-reverse reverses the main axis so item 1 appears last (on the right). This also flips start and end for justify-content.",
  },
  {
    id: "flex-06",
    category: "flexbox",
    difficulty: "intermediate",
    title: "Grow to Fill",
    question: "An item has flex-grow: 1 while others have flex-grow: 0. What happens?",
    property: "flex-grow",
    preview: {
      containerStyle: {
        display: "flex",
        gap: 8,
        padding: 12,
      },
      items: [
        { label: "shrink", color: "bg-indigo-400" },
        { label: "GROW", color: "bg-purple-500", className: "flex-1" },
        { label: "shrink", color: "bg-pink-400" },
      ],
    },
    options: [
      "All items share space equally",
      "The item hides the others",
      "The item expands to fill all remaining space",
      "The item doubles in width",
    ],
    correctIndex: 2,
    explanation:
      "flex-grow: 1 tells an item to absorb any free space in the container. Items with flex-grow: 0 (default) keep their intrinsic size; only the growing item expands.",
  },
  {
    id: "flex-07",
    category: "flexbox",
    difficulty: "intermediate",
    title: "Align One Item",
    question: "Which property overrides align-items for a single flex item?",
    property: "align-self",
    preview: {
      containerStyle: {
        display: "flex",
        alignItems: "flex-start",
        gap: 8,
        padding: 12,
        minHeight: 120,
      },
      items: [
        { label: "start", color: "bg-indigo-400" },
        { label: "center", color: "bg-purple-500", className: "self-center" },
        { label: "start", color: "bg-pink-400" },
      ],
    },
    options: [
      "justify-self: center",
      "align-self: center",
      "margin: auto 0",
      "position: center",
    ],
    correctIndex: 1,
    explanation:
      "align-self overrides the container's align-items for one specific item. justify-self doesn't apply to flex items — only to grid items.",
  },
  {
    id: "flex-08",
    category: "flexbox",
    difficulty: "advanced",
    title: "Order Override",
    question: "Item C has order: -1. Where does it appear?",
    property: "order",
    preview: {
      containerStyle: {
        display: "flex",
        gap: 8,
        padding: 12,
      },
      items: [
        { label: "C (order:-1)", color: "bg-pink-500", className: "order-[-1]" },
        { label: "A", color: "bg-indigo-400" },
        { label: "B", color: "bg-purple-400" },
      ],
    },
    options: [
      "Last, after B",
      "In its source position (between A and B)",
      "First, before A and B",
      "Hidden from view",
    ],
    correctIndex: 2,
    explanation:
      "Lower order values appear first. All items default to order: 0. order: -1 is less than 0, so C moves before A and B regardless of its DOM position.",
  },
  {
    id: "flex-09",
    category: "flexbox",
    difficulty: "beginner",
    title: "Push to End",
    question: "Which value aligns all items to the right end of the container?",
    property: "justify-content",
    preview: {
      containerStyle: {
        display: "flex",
        justifyContent: "flex-end",
        gap: 8,
        padding: 12,
      },
      items: [
        { label: "1", color: "bg-indigo-400" },
        { label: "2", color: "bg-purple-400" },
        { label: "3", color: "bg-pink-400" },
      ],
    },
    options: [
      "justify-content: flex-start",
      "justify-content: flex-end",
      "align-items: flex-end",
      "text-align: right",
    ],
    correctIndex: 1,
    explanation:
      "justify-content: flex-end pushes items to the end of the main axis — the right side in a row container. align-items: flex-end moves items to the bottom (cross axis), not the right.",
  },
  {
    id: "flex-10",
    category: "flexbox",
    difficulty: "beginner",
    title: "Why Same Height?",
    question: "Items A and C are shorter than B, yet all become the same height. Which default property causes this?",
    property: "align-items",
    preview: {
      containerStyle: {
        display: "flex",
        alignItems: "stretch",
        gap: 8,
        padding: 12,
      },
      items: [
        { label: "A", color: "bg-indigo-400" },
        { label: "B", color: "bg-purple-400", className: "py-6" },
        { label: "C", color: "bg-pink-400" },
      ],
    },
    options: [
      "height: 100% on each item",
      "align-items: stretch (default)",
      "flex-grow: 1",
      "align-content: stretch",
    ],
    correctIndex: 1,
    explanation:
      "align-items: stretch is the default value. It makes all flex items expand along the cross axis to match the tallest sibling. This is why items in a row automatically share the same height.",
  },
  {
    id: "flex-11",
    category: "flexbox",
    difficulty: "intermediate",
    title: "Shrink Factor",
    question: "Item B shrinks much more than A and C when space runs out. Which property on B controls this?",
    property: "flex-shrink",
    preview: {
      containerStyle: {
        display: "flex",
        gap: 4,
        padding: 12,
      },
      items: [
        { label: "A", color: "bg-indigo-400", className: "w-20" },
        { label: "B (3×)", color: "bg-purple-500", className: "w-8" },
        { label: "C", color: "bg-pink-400", className: "w-20" },
      ],
    },
    options: [
      "flex-grow: 3 on item B",
      "flex-shrink: 3 on item B",
      "min-width: 0 on item B",
      "flex-basis: 0 on item B",
    ],
    correctIndex: 1,
    explanation:
      "flex-shrink determines how much an item shrinks relative to siblings when the container is too small. flex-shrink: 3 means B loses 3× more space than items with the default flex-shrink: 1.",
  },
  {
    id: "flex-12",
    category: "flexbox",
    difficulty: "intermediate",
    title: "The flex Shorthand",
    question: "What does flex: 1 actually expand to?",
    property: "flex (shorthand)",
    preview: {
      containerStyle: {
        display: "flex",
        gap: 8,
        padding: 12,
      },
      items: [
        { label: "flex:1", color: "bg-indigo-500", className: "flex-1" },
        { label: "flex:1", color: "bg-purple-500", className: "flex-1" },
        { label: "flex:2", color: "bg-pink-500", className: "flex-[2]" },
      ],
    },
    options: [
      "flex-grow: 1 only",
      "flex-grow: 1, flex-shrink: 1, flex-basis: 0%",
      "flex-grow: 1, flex-shrink: 0, flex-basis: auto",
      "width: 1fr",
    ],
    correctIndex: 1,
    explanation:
      "flex: 1 expands to flex-grow: 1, flex-shrink: 1, flex-basis: 0%. The 0% basis makes items start from zero and grow proportionally — unlike flex-basis: auto which respects content size first, often causing unequal widths.",
  },
  {
    id: "flex-13",
    category: "flexbox",
    difficulty: "intermediate",
    title: "Item Spacing",
    question: "Which property adds consistent spacing between flex items without adding space at the outer edges?",
    property: "gap",
    preview: {
      containerStyle: {
        display: "flex",
        gap: 16,
        padding: 12,
      },
      items: [
        { label: "1", color: "bg-indigo-400" },
        { label: "2", color: "bg-purple-400" },
        { label: "3", color: "bg-pink-400" },
        { label: "4", color: "bg-blue-400" },
      ],
    },
    options: [
      "margin: 0 8px on each item",
      "padding: 16px on the container",
      "gap: 16px",
      "justify-content: space-between",
    ],
    correctIndex: 2,
    explanation:
      "gap adds space only between items, not at the outer edges. margin: 0 8px adds space on both sides of each item, creating double-gaps and unwanted outer spacing. space-between stretches across the full available area rather than using a fixed pixel value.",
  },
  {
    id: "flex-14",
    category: "flexbox",
    difficulty: "advanced",
    title: "Fixed-Size Item",
    question: "What does flex: 0 0 200px mean for a flex item?",
    property: "flex-grow + flex-shrink + flex-basis",
    preview: {
      containerStyle: {
        display: "flex",
        gap: 8,
        padding: 12,
      },
      items: [
        { label: "grow", color: "bg-indigo-400", className: "flex-1" },
        { label: "fixed 80px", color: "bg-purple-600", className: "w-20 shrink-0" },
        { label: "grow", color: "bg-pink-400", className: "flex-1" },
      ],
    },
    options: [
      "Grows and shrinks, starting at 200px",
      "Cannot grow or shrink — stays exactly 200px",
      "Grows up to a maximum of 200px",
      "Sets width: 200px with auto margins",
    ],
    correctIndex: 1,
    explanation:
      "flex: 0 0 200px sets flex-grow: 0 (no growing), flex-shrink: 0 (no shrinking), flex-basis: 200px. The result is a rigid item locked at 200px regardless of container size — the classic pattern for a fixed sidebar.",
  },
  {
    id: "flex-15",
    category: "flexbox",
    difficulty: "advanced",
    title: "The Overflow Trap",
    question: "A flex item with flex: 1 contains a very long word that overflows its container. What is the minimal CSS fix?",
    property: "min-width",
    preview: {
      containerStyle: {
        display: "flex",
        gap: 8,
        padding: 12,
      },
      items: [
        { label: "sidebar", color: "bg-indigo-400", className: "w-16 shrink-0" },
        { label: "averylongword", color: "bg-purple-500", className: "flex-1 min-w-0 truncate" },
      ],
    },
    options: [
      "overflow: hidden on the flex container",
      "min-width: 0 on the flex item",
      "flex-shrink: 999 on the flex item",
      "word-break: break-all on the flex item",
    ],
    correctIndex: 1,
    explanation:
      "Flex items have min-width: auto by default, which prevents them from shrinking below their content's intrinsic width. Setting min-width: 0 removes this floor so the item can shrink normally, allowing overflow: hidden or truncation to work as expected.",
  },
];

// ─────────────────────────────────────────────
// Grid challenges
// ─────────────────────────────────────────────

const gridChallenges: Challenge[] = [
  {
    id: "grid-01",
    category: "grid",
    difficulty: "beginner",
    title: "Three Equal Columns",
    question: "Which creates three equal-width columns?",
    property: "grid-template-columns",
    preview: {
      containerStyle: {
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: 8,
        padding: 12,
      },
      items: [
        { label: "1", color: "bg-purple-400" },
        { label: "2", color: "bg-indigo-400" },
        { label: "3", color: "bg-pink-400" },
        { label: "4", color: "bg-purple-400" },
        { label: "5", color: "bg-indigo-400" },
        { label: "6", color: "bg-pink-400" },
      ],
    },
    options: [
      "grid-template-columns: 3fr",
      "grid-template-columns: repeat(3, 1fr)",
      "columns: 3",
      "grid-template-columns: 33% 33% 33%",
    ],
    correctIndex: 1,
    explanation:
      "repeat(3, 1fr) creates three columns each taking one equal fraction of available space. Using 33% doesn't account for gaps, so the columns would overflow.",
  },
  {
    id: "grid-02",
    category: "grid",
    difficulty: "beginner",
    title: "Column Span",
    question: "An item spans 3 columns. Which property achieves this?",
    property: "grid-column",
    preview: {
      containerStyle: {
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: 8,
        padding: 12,
      },
      items: [
        { label: "Header (spans 3)", color: "bg-purple-500", className: "[grid-column:1/-1]" },
        { label: "1", color: "bg-indigo-400" },
        { label: "2", color: "bg-purple-400" },
        { label: "3", color: "bg-pink-400" },
      ],
    },
    options: [
      "width: 100%",
      "grid-column: span 3",
      "colspan: 3",
      "flex-grow: 3",
    ],
    correctIndex: 1,
    explanation:
      "grid-column: span 3 tells the item to span 3 column tracks. You can also write grid-column: 1 / -1 to span from the first to last line.",
  },
  {
    id: "grid-03",
    category: "grid",
    difficulty: "beginner",
    title: "Grid Gap",
    question: "Which property adds equal spacing between all grid tracks?",
    property: "gap",
    preview: {
      containerStyle: {
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: 16,
        padding: 12,
      },
      items: [
        { label: "1", color: "bg-indigo-400" },
        { label: "2", color: "bg-purple-400" },
        { label: "3", color: "bg-pink-400" },
        { label: "4", color: "bg-indigo-400" },
        { label: "5", color: "bg-purple-400" },
        { label: "6", color: "bg-pink-400" },
      ],
    },
    options: [
      "margin: 16px",
      "padding: 16px",
      "gap: 16px",
      "grid-gap: all 16px",
    ],
    correctIndex: 2,
    explanation:
      "gap sets both row-gap and column-gap in one declaration. You can use gap: 16px 8px to set row and column gaps separately.",
  },
  {
    id: "grid-04",
    category: "grid",
    difficulty: "intermediate",
    title: "Holy Grail Layout",
    question: "Which template creates a header, sidebar, main, and footer layout?",
    property: "grid-template-areas",
    preview: {
      containerStyle: {
        display: "grid",
        gridTemplateAreas: '"header header" "sidebar main" "footer footer"',
        gridTemplateColumns: "1fr 3fr",
        gap: 8,
        padding: 12,
      },
      items: [
        { label: "Header", color: "bg-indigo-500", className: "[grid-area:header]" },
        { label: "Sidebar", color: "bg-purple-400", className: "[grid-area:sidebar]" },
        { label: "Main", color: "bg-pink-300", className: "[grid-area:main]" },
        { label: "Footer", color: "bg-indigo-300", className: "[grid-area:footer]" },
      ],
    },
    options: [
      `grid-template-areas: "header" "sidebar main" "footer"`,
      `grid-template-areas: "header header" "sidebar main" "footer footer"`,
      `grid-template-columns: header sidebar main footer`,
      `grid-areas: header full, sidebar left, main right, footer full`,
    ],
    correctIndex: 1,
    explanation:
      `grid-template-areas uses string rows where each word is a named area. "header header" spans header across both columns. Each row must have the same number of cells.`,
  },
  {
    id: "grid-05",
    category: "grid",
    difficulty: "intermediate",
    title: "Auto-Fill Responsive Grid",
    question: "Which creates as many columns as fit, each at least 150px wide?",
    property: "grid-template-columns",
    preview: {
      containerStyle: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(60px, 1fr))",
        gap: 8,
        padding: 12,
      },
      items: [
        { label: "1", color: "bg-purple-400" },
        { label: "2", color: "bg-indigo-400" },
        { label: "3", color: "bg-pink-400" },
        { label: "4", color: "bg-emerald-400" },
        { label: "5", color: "bg-amber-400" },
        { label: "6", color: "bg-blue-400" },
      ],
    },
    options: [
      "grid-template-columns: auto 150px",
      "grid-template-columns: repeat(auto, 150px)",
      "grid-template-columns: repeat(auto-fill, minmax(150px, 1fr))",
      "grid-template-columns: fit-content(150px)",
    ],
    correctIndex: 2,
    explanation:
      "repeat(auto-fill, minmax(150px, 1fr)) creates as many 150px-minimum columns as will fit, letting them grow to fill remaining space. This is the classic responsive grid pattern.",
  },
  {
    id: "grid-06",
    category: "grid",
    difficulty: "intermediate",
    title: "Row Height",
    question: "How do you make all grid rows 100px tall?",
    property: "grid-template-rows",
    preview: {
      containerStyle: {
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gridAutoRows: "60px",
        gap: 8,
        padding: 12,
      },
      items: [
        { label: "1", color: "bg-purple-400" },
        { label: "2", color: "bg-indigo-400" },
        { label: "3", color: "bg-pink-400" },
        { label: "4", color: "bg-purple-400" },
        { label: "5", color: "bg-indigo-400" },
        { label: "6", color: "bg-pink-400" },
      ],
    },
    options: [
      "height: 100px on each item",
      "grid-template-rows: 100px",
      "grid-auto-rows: 100px",
      "row-height: 100px",
    ],
    correctIndex: 2,
    explanation:
      "grid-auto-rows sets the height for implicitly-created rows (rows not defined by grid-template-rows). It's ideal when the number of rows is dynamic.",
  },
  {
    id: "grid-07",
    category: "grid",
    difficulty: "advanced",
    title: "Place Items",
    question: "Which shorthand centers items both axes inside their grid cells?",
    property: "place-items",
    preview: {
      containerStyle: {
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        placeItems: "center",
        gap: 8,
        padding: 12,
        minHeight: 160,
      },
      items: [
        { label: "1", color: "bg-indigo-400", className: "w-8 h-8" },
        { label: "2", color: "bg-purple-400", className: "w-12 h-12" },
        { label: "3", color: "bg-pink-400", className: "w-8 h-8" },
        { label: "4", color: "bg-blue-400", className: "w-10 h-10" },
        { label: "5", color: "bg-emerald-400", className: "w-8 h-8" },
        { label: "6", color: "bg-amber-400", className: "w-12 h-12" },
      ],
    },
    options: [
      "align-items: center + justify-items: center",
      "place-content: center",
      "place-items: center",
      "margin: auto on each item",
    ],
    correctIndex: 2,
    explanation:
      "place-items is the shorthand for align-items + justify-items. place-items: center centers every item within its own grid cell on both axes.",
  },
  {
    id: "grid-08",
    category: "grid",
    difficulty: "advanced",
    title: "Named Lines",
    question: "An item is placed with grid-column: main-start / main-end. What does that imply?",
    property: "grid-template-columns (named lines)",
    preview: {
      containerStyle: {
        display: "grid",
        gridTemplateColumns: "80px 1fr 80px",
        gap: 8,
        padding: 12,
      },
      items: [
        { label: "sidebar-l", color: "bg-purple-300" },
        { label: "main content", color: "bg-indigo-400" },
        { label: "sidebar-r", color: "bg-purple-300" },
      ],
    },
    options: [
      "The item uses the default first and last column lines",
      "The grid must have lines named main-start and main-end in grid-template-columns",
      "main-start and main-end are built-in CSS keywords",
      "The item stretches to 100% width automatically",
    ],
    correctIndex: 1,
    explanation:
      "Named lines let you reference column/row positions semantically. You define them in grid-template-columns: [main-start] 1fr [main-end]. Then grid-column: main-start / main-end places the item between those named lines.",
  },
  {
    id: "grid-09",
    category: "grid",
    difficulty: "beginner",
    title: "Row Span",
    question: "Which property makes a grid item span 2 rows?",
    property: "grid-row",
    preview: {
      containerStyle: {
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)",
        gridAutoRows: "50px",
        gap: 8,
        padding: 12,
      },
      items: [
        { label: "Tall (2 rows)", color: "bg-purple-500", className: "row-span-2" },
        { label: "1", color: "bg-indigo-400" },
        { label: "2", color: "bg-pink-400" },
        { label: "3", color: "bg-indigo-400" },
      ],
    },
    options: [
      "height: 2",
      "rowspan: 2",
      "grid-row: span 2",
      "grid-template-rows: span 2",
    ],
    correctIndex: 2,
    explanation:
      "grid-row: span 2 tells the item to occupy 2 row tracks. It mirrors grid-column: span N on the row axis. rowspan is an HTML table attribute — there is no equivalent CSS property with that name.",
  },
  {
    id: "grid-10",
    category: "grid",
    difficulty: "beginner",
    title: "Horizontal Cell Alignment",
    question: "Which property aligns items horizontally inside their own grid cells?",
    property: "justify-items",
    preview: {
      containerStyle: {
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        justifyItems: "center",
        gap: 8,
        padding: 12,
      },
      items: [
        { label: "1", color: "bg-indigo-400", className: "w-8" },
        { label: "2", color: "bg-purple-400", className: "w-10" },
        { label: "3", color: "bg-pink-400", className: "w-8" },
        { label: "4", color: "bg-indigo-400", className: "w-10" },
        { label: "5", color: "bg-purple-400", className: "w-8" },
        { label: "6", color: "bg-pink-400", className: "w-10" },
      ],
    },
    options: [
      "justify-content: center",
      "text-align: center",
      "justify-items: center",
      "align-content: center",
    ],
    correctIndex: 2,
    explanation:
      "justify-items aligns items inside their individual cells on the inline (horizontal) axis. justify-content is a higher-level property that moves the entire grid track group inside the container — only relevant when the grid is narrower than its container.",
  },
  {
    id: "grid-11",
    category: "grid",
    difficulty: "intermediate",
    title: "auto-fit vs auto-fill",
    question: "With only 2 items in a wide grid using minmax(100px, 1fr), how do auto-fit and auto-fill differ?",
    property: "auto-fit vs auto-fill",
    preview: {
      containerStyle: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(60px, 1fr))",
        gap: 8,
        padding: 12,
      },
      items: [
        { label: "1", color: "bg-indigo-400" },
        { label: "2", color: "bg-purple-400" },
      ],
    },
    options: [
      "auto-fill keeps empty column tracks; auto-fit collapses them so items grow to fill space",
      "auto-fit creates more columns; auto-fill creates fewer",
      "They behave identically in all cases",
      "auto-fill wraps items to new rows; auto-fit keeps them on one row",
    ],
    correctIndex: 0,
    explanation:
      "Both create as many columns as fit. The difference: auto-fill reserves empty column tracks, capping item width; auto-fit collapses empty tracks to zero so remaining items can expand via 1fr to fill the full container width.",
  },
  {
    id: "grid-12",
    category: "grid",
    difficulty: "intermediate",
    title: "Line-Based Placement",
    question: "An item has grid-column: 2 / 4. In a 4-column grid, how many column tracks does it actually span?",
    property: "grid-column",
    preview: {
      containerStyle: {
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: 8,
        padding: 12,
      },
      items: [
        { label: "col 1", color: "bg-indigo-300" },
        { label: "cols 2→3", color: "bg-purple-500", className: "[grid-column:2/4]" },
        { label: "col 4", color: "bg-pink-300" },
        { label: "5", color: "bg-indigo-300" },
        { label: "6", color: "bg-purple-300" },
        { label: "7", color: "bg-pink-300" },
        { label: "8", color: "bg-indigo-300" },
      ],
    },
    options: [
      "4 columns (starts at 2, ends at 4 inclusive)",
      "2 column tracks (from line 2 to line 4)",
      "3 columns (columns 2, 3, and 4)",
      "1 column (position 2 with width 4)",
    ],
    correctIndex: 1,
    explanation:
      "Grid line numbers start at 1 at the container edge. grid-column: 2 / 4 starts at line 2 and ends at line 4, spanning 2 column tracks (the 2nd and 3rd columns). A common mistake is treating the numbers as column indices rather than line positions.",
  },
  {
    id: "grid-13",
    category: "grid",
    difficulty: "intermediate",
    title: "minmax() Sizing",
    question: "What does minmax(150px, 1fr) define for a grid column?",
    property: "minmax()",
    preview: {
      containerStyle: {
        display: "grid",
        gridTemplateColumns: "repeat(3, minmax(50px, 1fr))",
        gap: 8,
        padding: 12,
      },
      items: [
        { label: "≥50px", color: "bg-purple-400" },
        { label: "≥50px", color: "bg-indigo-400" },
        { label: "≥50px", color: "bg-pink-400" },
      ],
    },
    options: [
      "The column is always exactly 150px",
      "The column is at least 150px and can grow up to its 1fr share of available space",
      "The column starts at 1fr and can shrink down to 150px",
      "Responsive: 150px on mobile, 1fr on desktop",
    ],
    correctIndex: 1,
    explanation:
      "minmax(min, max) defines a size range. minmax(150px, 1fr) means the column is at least 150px but expands proportionally with other 1fr columns when extra space is available. This is the core of the auto-fill/auto-fit responsive grid pattern.",
  },
  {
    id: "grid-14",
    category: "grid",
    difficulty: "advanced",
    title: "Fill the Gaps",
    question: "Large spanning items leave holes because subsequent items cannot fit beside them. Which value backfills those gaps?",
    property: "grid-auto-flow",
    preview: {
      containerStyle: {
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gridAutoFlow: "dense",
        gap: 8,
        padding: 12,
      },
      items: [
        { label: "wide", color: "bg-purple-500", className: "col-span-2" },
        { label: "1", color: "bg-indigo-400" },
        { label: "2", color: "bg-pink-400" },
        { label: "wide", color: "bg-purple-500", className: "col-span-2" },
        { label: "3", color: "bg-indigo-400" },
      ],
    },
    options: [
      "grid-auto-flow: column",
      "grid-auto-flow: dense",
      "grid-template: dense",
      "align-content: dense",
    ],
    correctIndex: 1,
    explanation:
      "grid-auto-flow: dense enables a backfilling algorithm. The browser searches earlier in the grid for holes and places smaller items into them, reducing whitespace. The trade-off is that visual order may no longer match source order.",
  },
  {
    id: "grid-15",
    category: "grid",
    difficulty: "advanced",
    title: "Implicit Row Height",
    question: "A grid defines columns but no rows. Items overflow onto implicit rows with content-based height. How do you give all implicit rows a fixed 100px height?",
    property: "grid-auto-rows",
    preview: {
      containerStyle: {
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gridAutoRows: "60px",
        gap: 8,
        padding: 12,
      },
      items: [
        { label: "1", color: "bg-purple-400" },
        { label: "2", color: "bg-indigo-400" },
        { label: "3", color: "bg-pink-400" },
        { label: "4 (implicit)", color: "bg-purple-300" },
        { label: "5", color: "bg-indigo-300" },
        { label: "6", color: "bg-pink-300" },
      ],
    },
    options: [
      "grid-template-rows: 100px (defines explicit rows)",
      "height: 100px on each item",
      "grid-auto-rows: 100px",
      "row-height: 100px",
    ],
    correctIndex: 2,
    explanation:
      "grid-auto-rows controls the size of implicitly-created rows. grid-template-rows only applies to explicitly defined rows and would need updating as item count changes. grid-auto-rows handles dynamic content gracefully without knowing the row count.",
  },
];

// ─────────────────────────────────────────────
// Exports
// ─────────────────────────────────────────────

export const ALL_CHALLENGES: Challenge[] = [...flexChallenges, ...gridChallenges];

export const CHALLENGES_BY_CATEGORY: Record<Category, Challenge[]> = {
  flexbox: flexChallenges,
  grid: gridChallenges,
};

export const TOTAL_CHALLENGES = ALL_CHALLENGES.length;

export const DIFFICULTIES: Difficulty[] = ["beginner", "intermediate", "advanced"];

/** Returns challenges filtered to exactly one category + difficulty level. */
export function getChallengesByLevel(category: Category, difficulty: Difficulty): Challenge[] {
  return CHALLENGES_BY_CATEGORY[category].filter((c) => c.difficulty === difficulty);
}
