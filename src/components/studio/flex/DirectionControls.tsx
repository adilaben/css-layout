import { DirectionControlsProps } from "@/utils/types";

const DirectionControls: React.FC<DirectionControlsProps> = ({
  flexDirection,
  setFlexDirection,
  colors,
  svg,
}) => {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span
          className="text-sm font-medium"
          title="flex-direction property in CSS"
        >
          Direction (flex-direction):
        </span>
        <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full font-mono">
          {flexDirection}
        </span>
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setFlexDirection("row")}
          className={`p-2 rounded-lg border-2 ${
            flexDirection === "row"
              ? "border-indigo-500 bg-indigo-100"
              : "border-gray-300 bg-white dark:bg-slate-800 dark:border-sky-900/50"
          }`}
          title="Side by Side"
        >
          <svg width={svg.width} height={svg.height} viewBox={svg.viewBox}>
            <rect x="2" y="10" width="6" height="4" fill={colors.normal1} />
            <rect x="9" y="10" width="6" height="4" fill={colors.normal2} />
            <rect x="16" y="10" width="6" height="4" fill={colors.normal3} />
          </svg>
        </button>
        <button
          onClick={() => setFlexDirection("row-reverse")}
          className={`p-2 rounded-lg border-2 ${
            flexDirection === "row-reverse"
              ? "border-indigo-500 bg-indigo-100"
              : "border-gray-300 bg-white dark:bg-slate-800 dark:border-sky-900/50"
          }`}
          title="Side by Side (Reversed)"
        >
          <svg width={svg.width} height={svg.height} viewBox={svg.viewBox}>
            <rect x="16" y="10" width="6" height="4" fill={colors.normal1} />
            <rect x="9" y="10" width="6" height="4" fill={colors.normal2} />
            <rect x="2" y="10" width="6" height="4" fill={colors.normal3} />
          </svg>
        </button>
        <button
          onClick={() => setFlexDirection("column")}
          className={`p-2 rounded-lg border-2 ${
            flexDirection === "column"
              ? "border-indigo-500 bg-indigo-100"
              : "border-gray-300 bg-white dark:bg-slate-800 dark:border-sky-900/50"
          }`}
          title="Stacked"
        >
          <svg width={svg.width} height={svg.height} viewBox={svg.viewBox}>
            <rect x="10" y="2" width="4" height="6" fill={colors.normal1} />
            <rect x="10" y="9" width="4" height="6" fill={colors.normal2} />
            <rect x="10" y="16" width="4" height="6" fill={colors.normal3} />
          </svg>
        </button>
        <button
          onClick={() => setFlexDirection("column-reverse")}
          className={`p-2 rounded-lg border-2 ${
            flexDirection === "column-reverse"
              ? "border-indigo-500 bg-indigo-100"
              : "border-gray-300 bg-white dark:bg-slate-800 dark:border-sky-900/50"
          }`}
          title="Stacked (Reversed)"
        >
          <svg width={svg.width} height={svg.height} viewBox={svg.viewBox}>
            <rect x="10" y="16" width="4" height="6" fill={colors.normal1} />
            <rect x="10" y="9" width="4" height="6" fill={colors.normal2} />
            <rect x="10" y="2" width="4" height="6" fill={colors.normal3} />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default DirectionControls;
