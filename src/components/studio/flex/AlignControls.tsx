import { AlignControlsProps } from "@/utils/types";

const AlignControls: React.FC<AlignControlsProps> = ({
  flexDirection,
  alignItems,
  setAlignItems,
  colors,
  svg,
}) => {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span
          className="text-sm font-medium"
          title="align-items property in CSS"
        >
          Align Items (align-items):
        </span>
        <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full font-mono">
          {alignItems}
        </span>
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setAlignItems("flex-start")}
          className={`p-2 rounded-lg border-2 ${
            alignItems === "flex-start"
              ? "border-indigo-500 bg-indigo-100"
              : "border-gray-300 bg-white dark:bg-slate-800 dark:border-sky-900/50"
          }`}
          title="Top/Left"
        >
          <svg width={svg.width} height={svg.height} viewBox={svg.viewBox}>
            {flexDirection.includes("row") ? (
              <>
                <rect x="2" y="2" width="4" height="4" fill={colors.normal1} />
                <rect x="9" y="2" width="4" height="6" fill={colors.normal2} />
                <rect x="16" y="2" width="4" height="8" fill={colors.normal3} />
              </>
            ) : (
              <>
                <rect x="2" y="2" width="3" height="4" fill={colors.normal1} />
                <rect x="2" y="7" width="4" height="4" fill={colors.normal2} />
                <rect x="2" y="12" width="5" height="4" fill={colors.normal3} />
              </>
            )}
          </svg>
        </button>
        <button
          onClick={() => setAlignItems("center")}
          className={`p-2 rounded-lg border-2 ${
            alignItems === "center"
              ? "border-indigo-500 bg-indigo-100"
              : "border-gray-300 bg-white dark:bg-slate-800 dark:border-sky-900/50"
          }`}
          title="Middle"
        >
          <svg width={svg.width} height={svg.height} viewBox={svg.viewBox}>
            {flexDirection.includes("row") ? (
              <>
                <rect x="2" y="10" width="4" height="4" fill={colors.normal1} />
                <rect x="9" y="9" width="4" height="6" fill={colors.normal2} />
                <rect x="16" y="8" width="4" height="8" fill={colors.normal3} />
              </>
            ) : (
              <>
                <rect x="11" y="2" width="3" height="4" fill={colors.normal1} />
                <rect x="10" y="7" width="4" height="4" fill={colors.normal2} />
                <rect x="9" y="12" width="5" height="4" fill={colors.normal3} />
              </>
            )}
          </svg>
        </button>
        <button
          onClick={() => setAlignItems("flex-end")}
          className={`p-2 rounded-lg border-2 ${
            alignItems === "flex-end"
              ? "border-indigo-500 bg-indigo-100"
              : "border-gray-300 bg-white dark:bg-slate-800 dark:border-sky-900/50"
          }`}
          title="Bottom/Right"
        >
          <svg width={svg.width} height={svg.height} viewBox={svg.viewBox}>
            {flexDirection.includes("row") ? (
              <>
                <rect x="2" y="18" width="4" height="4" fill={colors.normal1} />
                <rect x="9" y="16" width="4" height="6" fill={colors.normal2} />
                <rect
                  x="16"
                  y="14"
                  width="4"
                  height="8"
                  fill={colors.normal3}
                />
              </>
            ) : (
              <>
                <rect x="19" y="2" width="3" height="4" fill={colors.normal1} />
                <rect x="18" y="7" width="4" height="4" fill={colors.normal2} />
                <rect
                  x="17"
                  y="12"
                  width="5"
                  height="4"
                  fill={colors.normal3}
                />
              </>
            )}
          </svg>
        </button>

        <button
          onClick={() => setAlignItems("stretch")}
          className={`p-2 rounded-lg border-2 ${
            alignItems === "stretch"
              ? "border-indigo-500 bg-indigo-100"
              : "border-gray-300 bg-white dark:bg-slate-800 dark:border-sky-900/50"
          }`}
          title="Full Height/Width"
        >
          <svg width={svg.width} height={svg.height} viewBox={svg.viewBox}>
            {flexDirection.includes("row") ? (
              <>
                <rect x="2" y="2" width="4" height="20" fill={colors.normal1} />
                <rect x="9" y="2" width="4" height="20" fill={colors.normal2} />
                <rect
                  x="16"
                  y="2"
                  width="4"
                  height="20"
                  fill={colors.normal3}
                />
              </>
            ) : (
              <>
                <rect x="2" y="2" width="20" height="4" fill={colors.normal1} />
                <rect x="2" y="7" width="20" height="4" fill={colors.normal2} />
                <rect
                  x="2"
                  y="12"
                  width="20"
                  height="4"
                  fill={colors.normal3}
                />
              </>
            )}
          </svg>
        </button>
        <button
          onClick={() => setAlignItems("baseline")}
          className={`p-2 rounded-lg border-2 ${
            alignItems === "baseline"
              ? "border-indigo-500 bg-indigo-100"
              : "border-gray-300 bg-white dark:bg-slate-800 dark:border-sky-900/50"
          }`}
          title="Text Baseline"
        >
          <svg width={svg.width} height={svg.height} viewBox={svg.viewBox}>
            {flexDirection.includes("row") ? (
              <>
                <rect x="2" y="12" width="4" height="4" fill={colors.normal1} />
                <rect x="9" y="10" width="4" height="6" fill={colors.normal2} />
                <rect x="16" y="8" width="4" height="8" fill={colors.normal3} />
                <line
                  x1="0"
                  y1="16"
                  x2="24"
                  y2="16"
                  stroke="#000"
                  strokeDasharray="2"
                />
              </>
            ) : (
              <>
                <rect x="11" y="2" width="3" height="4" fill={colors.normal1} />
                <rect x="10" y="7" width="4" height="4" fill={colors.normal2} />
                <rect x="9" y="12" width="5" height="4" fill={colors.normal3} />
                <line
                  x1="14"
                  y1="0"
                  x2="14"
                  y2="24"
                  stroke="#000"
                  strokeDasharray="2"
                />
              </>
            )}
          </svg>
        </button>
      </div>
    </div>
  );
};

export default AlignControls;
