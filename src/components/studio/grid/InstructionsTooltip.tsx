import React from "react";

const InstructionsTooltip: React.FC = () => (
  <div
    className="absolute z-50 md:left-1/2 md:transform md:-translate-x-1/2 mt-3 w-80 
               bg-gradient-to-br from-indigo-50 via-white to-purple-50 
               text-gray-800 text-sm p-5 rounded-xl shadow-2xl border border-indigo-100 
               hidden group-hover:flex flex-col gap-3 
               transition-all duration-300 ease-in-out 
               hover:shadow-[0_10px_20px_rgba(99,102,241,0.2)]"
  >
    <h2
      className="text-xl font-bold text-indigo-700 
                 bg-gradient-to-r from-indigo-600 to-purple-600 
                 bg-clip-text text-transparent"
    >
      How to Use GridStudio
    </h2>
    <ul className="space-y-2 pl-0">
      <li className="flex items-start gap-2">
        <span className="flex-shrink-0 w-2 h-2 mt-1.5 rounded-full bg-indigo-500" />
        <span>
          <strong className="font-semibold text-indigo-600">Set Grid Size:</strong>{" "}
          Use &ldquo;Columns&rdquo; and &ldquo;Rows&rdquo; inputs to define your grid.
        </span>
      </li>
      <li className="flex items-start gap-2">
        <span className="flex-shrink-0 w-2 h-2 mt-1.5 rounded-full bg-indigo-500" />
        <span>
          <strong className="font-semibold text-indigo-600">Adjust Spacing:</strong>{" "}
          Modify &ldquo;Gap&rdquo; and &ldquo;Padding&rdquo; for perfect layout control.
        </span>
      </li>
      <li className="flex items-start gap-2">
        <span className="flex-shrink-0 w-2 h-2 mt-1.5 rounded-full bg-indigo-500" />
        <span>
          <strong className="font-semibold text-indigo-600">Create Zones:</strong>{" "}
          Drag across cells to select an area, then release. Or double-click for a single cell.
        </span>
      </li>
      <li className="flex items-start gap-2">
        <span className="flex-shrink-0 w-2 h-2 mt-1.5 rounded-full bg-indigo-500" />
        <span>
          <strong className="font-semibold text-indigo-600">Edit Zones:</strong>{" "}
          Click the &ldquo;X&rdquo; to remove any zone.
        </span>
      </li>
      <li className="flex items-start gap-2">
        <span className="flex-shrink-0 w-2 h-2 mt-1.5 rounded-full bg-indigo-500" />
        <span>
          <strong className="font-semibold text-indigo-600">Reset:</strong>{" "}
          Hit &ldquo;Reset&rdquo; to start fresh.
        </span>
      </li>
      <li className="flex items-start gap-2">
        <span className="flex-shrink-0 w-2 h-2 mt-1.5 rounded-full bg-indigo-500" />
        <span>
          <strong className="font-semibold text-indigo-600">Generated Code:</strong>{" "}
          Copy your grid code from the output below.
        </span>
      </li>
    </ul>
  </div>
);

export default InstructionsTooltip;