export type Module = { name: string; isNew: boolean; lessons: string[]; intro: string };

export const MODULES: Module[] = [
  { name: "Flexbox", isNew: false, intro: "", lessons: ["display: flex", "flex-direction", "justify-content", "align-items", "flex-wrap", "gap", "align-content", "order", "flex-grow", "flex-shrink", "flex-basis", "align-self"] },
  { name: "Grid", isNew: false, intro: "Grid places boxes in rows and columns at the same time. It’s the tool for whole-page layouts and anything that needs to line up both ways.",
    lessons: ["display: grid", "grid-template-columns", "the fr unit", "repeat() & minmax()", "gap", "grid-column", "grid-row", "grid-template-areas", "auto-fill vs auto-fit", "justify-items", "align-items", "place-items"] },
  { name: "Position", isNew: true, intro: "Take a box out of the normal flow and put it exactly where you want: on top of something, stuck to the screen, or pinned while you scroll.",
    lessons: ["static & relative", "absolute", "fixed", "sticky", "z-index", "inset"] },
  { name: "Container queries", isNew: true, intro: "Let a component adapt to the space it’s given, not the size of the screen. The same card works in a sidebar and in a wide grid.",
    lessons: ["container-type", "@container", "cqi & cqb units", "named containers", "cards that adapt"] },
  { name: "Sizing & aspect-ratio", isNew: true, intro: "Keep images and boxes in shape. Fixed ratios, sizes with limits, and values that grow smoothly between a minimum and a maximum.",
    lessons: ["aspect-ratio", "min- & max-width", "clamp()", "object-fit"] },
];

export type Lesson = { prop: string; opts: string[]; def: string; goal: string; task: string; n: number; explain: string; tip: string };

/** The interactive Flexbox lessons. Lessons 7 to 12 follow the same format once written. */
export const FLEX_LESSONS: Lesson[] = [
  { prop: "display", opts: ["block", "flex"], def: "block", goal: "flex", task: "Turn the container into a flex container.", n: 3,
    explain: "Boxes stack on top of each other by default. Give their parent display: flex and they line up in a row, ready for every other property in this module.",
    tip: "display: flex only changes the direct children. Boxes inside those children keep their normal layout." },
  { prop: "flex-direction", opts: ["row", "row-reverse", "column", "column-reverse"], def: "row", goal: "column", task: "Stack the boxes from top to bottom.", n: 3,
    explain: "flex-direction picks the main axis. row runs left to right, column runs top to bottom. Every other flex property follows this axis.",
    tip: "When the direction is column, justify-content works vertically and align-items works horizontally." },
  { prop: "justify-content", opts: ["flex-start", "center", "flex-end", "space-between", "space-around", "space-evenly"], def: "flex-start", goal: "center", task: "Put the three boxes in the middle of the row.", n: 3,
    explain: "justify-content decides what happens to the free space along the main axis: pack the boxes at the start, the end, the middle, or spread them out.",
    tip: "It only does something when there is free space. If the boxes already fill the row, nothing moves." },
  { prop: "align-items", opts: ["stretch", "flex-start", "center", "flex-end", "baseline"], def: "stretch", goal: "flex-end", task: "Line the boxes up along the bottom edge.", n: 3,
    explain: "align-items places the boxes on the cross axis, the one that runs across the main axis. In a row, that means top, middle, bottom or full height.",
    tip: "stretch only works when the boxes have no fixed height. That is why they grow to fill the container." },
  { prop: "flex-wrap", opts: ["nowrap", "wrap", "wrap-reverse"], def: "nowrap", goal: "wrap", task: "Let the boxes move to a second line instead of squeezing.", n: 6,
    explain: "By default flex items stay on one line and shrink to fit. flex-wrap: wrap lets them break onto new lines when they run out of room.",
    tip: "Once items wrap, align-content controls how the lines are spaced. That is lesson 7." },
  { prop: "gap", opts: ["0px", "8px", "16px", "24px", "40px"], def: "0px", goal: "24px", task: "Give the boxes 24px of space between them.", n: 3,
    explain: "gap adds space between the boxes, never on the outside edges. It replaces the old trick of adding margins to every item.",
    tip: "gap works the same way in Grid. You can also set row-gap and column-gap separately." },
];
