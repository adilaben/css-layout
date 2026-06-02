import React from "react";

const tips = [
  { label: "Grid Size",    text: "Use Columns and Rows inputs to define your grid dimensions." },
  { label: "Spacing",      text: "Adjust Gap and Padding for precise layout control." },
  { label: "Create Zones", text: "Drag across cells to select an area, then release. Double-click for a single cell." },
  { label: "Edit Zones",   text: 'Hover a zone and click the "×" button to remove it.' },
  { label: "Reset",        text: '"Reset" clears all zones and returns to the default grid.' },
  { label: "Export",       text: "Copy the generated CSS from the code output panel below." },
];

const InstructionsTooltip: React.FC = () => (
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
      <h3 className="font-bold text-sm text-slate-800 dark:text-slate-100">How to Use Grid Studio</h3>
      <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Quick reference guide</p>
    </div>

    {/* Tips */}
    <ul className="p-3 space-y-2">
      {tips.map(({ label, text }) => (
        <li key={label} className="flex items-start gap-2.5">
          <span className="flex-shrink-0 mt-0.5 px-1.5 py-0.5 rounded text-[10px] font-bold bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300">
            {label}
          </span>
          <span className="text-xs text-slate-600 dark:text-slate-400 leading-snug">{text}</span>
        </li>
      ))}
    </ul>
  </div>
);

export default InstructionsTooltip;
