const tips = [
  { label: "Drag",       text: "Drag items to reorder them in the container." },
  { label: "Direction",  text: "Set main axis direction with flex-direction controls." },
  { label: "Spread",     text: "Distribute items along the main axis with justify-content." },
  { label: "Align",      text: "Align items on the cross axis with align-items." },
  { label: "Wrap",       text: "Allow items to wrap onto new lines with flex-wrap." },
  { label: "Gap",        text: "Set spacing between items (in pixels)." },
  { label: "Groups",     text: '"Make Group" converts an item into a nested flex container.' },
  { label: "Add/Reset",  text: '"Add Item" for more boxes, "Reset" to return to defaults.' },
];

const InstructionsTooltip = () => (
  <div className="
    absolute z-50 right-0 mt-2 w-72
    bg-white dark:bg-slate-900
    border border-slate-200 dark:border-slate-700
    rounded-xl shadow-xl shadow-slate-200/50 dark:shadow-black/40
    hidden group-hover:flex flex-col
    transition-all duration-200
  ">
    {/* Header */}
    <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800">
      <h3 className="font-bold text-sm text-slate-800 dark:text-slate-100">How to Use Flex Studio</h3>
      <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Quick reference guide</p>
    </div>

    {/* Tips */}
    <ul className="p-3 space-y-2">
      {tips.map(({ label, text }) => (
        <li key={label} className="flex items-start gap-2.5">
          <span className="flex-shrink-0 mt-0.5 px-1.5 py-0.5 rounded text-[10px] font-bold bg-sky-100 dark:bg-sky-900/40 text-sky-700 dark:text-sky-300">
            {label}
          </span>
          <span className="text-xs text-slate-600 dark:text-slate-400 leading-snug">{text}</span>
        </li>
      ))}
    </ul>
  </div>
);

export default InstructionsTooltip;
