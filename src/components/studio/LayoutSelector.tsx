import React from "react";
import { Grid, StretchHorizontal } from "lucide-react";
import { LayoutSelectorProps } from "@/utils/types";

const layouts = [
  {
    type: "flex" as const,
    icon: <StretchHorizontal className="w-5 h-5" />,
    title: "Flex Studio",
    description: "Create flexible layouts using Flexbox",
  },
  {
    type: "grid" as const,
    icon: <Grid className="w-5 h-5" />,
    title: "Grid Studio",
    description: "Design with CSS Grid layouts",
  },
];

const LayoutSelector: React.FC<LayoutSelectorProps> = ({ selectedLayout, onLayoutChange }) => (
  <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-4 mb-6 transition-colors">
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {layouts.map(({ type, icon, title, description }) => {
        const active = selectedLayout === type;
        return (
          <button
            key={type}
            onClick={() => onLayoutChange(type)}
            aria-pressed={active}
            className={`flex items-center gap-3 p-3 rounded-xl border-l-4 transition-all duration-200 ${
              active
                ? "bg-sky-50 dark:bg-sky-950/30 border-sky-500 text-sky-800 dark:text-sky-200"
                : "border-transparent hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
            }`}
          >
            <div className={`p-2 rounded-lg transition-colors ${
              active
                ? "bg-sky-100 dark:bg-sky-900/50 text-sky-600 dark:text-sky-400"
                : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
            }`}>
              {icon}
            </div>
            <div className="text-left">
              <p className="font-semibold text-sm">{title}</p>
              <p className={`text-xs mt-0.5 ${active ? "text-sky-600 dark:text-sky-400" : "text-slate-400 dark:text-slate-500"}`}>
                {description}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  </div>
);

export default LayoutSelector;
