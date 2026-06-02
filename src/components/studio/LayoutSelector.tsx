import React from "react";
import { Grid, StretchHorizontal } from "lucide-react";
import { LayoutSelectorProps } from "@/utils/types";

const layouts = [
  {
    type: "flex" as const,
    icon: <StretchHorizontal className="w-5 h-5" />,
    title: "Flex Studio",
    description: "Create flexible layouts using Flexbox"
  },
  {
    type: "grid" as const,
    icon: <Grid className="w-5 h-5" />,
    title: "Grid Studio",
    description: "Design with CSS Grid layouts"
  },
  // {
  //   type: "position" as const,
  //   icon: <Move className="w-5 h-5" />,
  //   title: "Position Studio",
  //   description: "Use absolute positioning"
  // },
];

const LayoutSelector: React.FC<LayoutSelectorProps> = ({
  selectedLayout,
  onLayoutChange,
}) => (
  <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {layouts.map(({ type, icon, title, description }) => (
        <button
          key={type}
          onClick={() => onLayoutChange(type)}
          aria-pressed={selectedLayout === type}
          className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-200 ${
            selectedLayout === type
              ? "bg-purple-100 text-purple-800 border-l-4 border-purple-600"
              : "hover:bg-gray-100 text-gray-700"
          }`}
        >
          <div className={`p-2 rounded-lg ${
            selectedLayout === type ? "bg-purple-200" : "bg-gray-100"
          }`}>
            {icon}
          </div>
          <div className="text-left">
            <div className="font-medium">{title}</div>
            <div className="text-xs text-gray-500">{description}</div>
          </div>
        </button>
      ))}
    </div>
  </div>
);

export default LayoutSelector;