import { WrapControlsProps } from "@/utils/types";

const WrapControls: React.FC<WrapControlsProps> = ({
  flexWrap,
  setFlexWrap,
  colors,
  svg,
}) => {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium" title="flex-wrap property in CSS">
          Wrap (flex-wrap):
        </span>
        <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full font-mono">
          {flexWrap}
        </span>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => setFlexWrap("nowrap")}
          className={`p-2 rounded-lg border-2 ${
            flexWrap === "nowrap"
              ? "border-indigo-500 bg-indigo-100"
              : "border-gray-300 bg-white dark:bg-slate-800 dark:border-sky-900/50"
          }`}
          title="Single Line"
        >
          <svg width={svg.width} height={svg.height} viewBox={svg.viewBox}>
            <rect x="2" y="10" width="4" height="4" fill={colors.normal1} />
            <rect x="6" y="10" width="4" height="4" fill={colors.normal2} />
            <rect x="10" y="10" width="4" height="4" fill={colors.normal3} />
            <rect x="14" y="10" width="4" height="4" fill={colors.normal1} />
            <rect x="18" y="10" width="4" height="4" fill={colors.normal2} />
          </svg>
        </button>
        <button
          onClick={() => setFlexWrap("wrap")}
          className={`p-2 rounded-lg border-2 ${
            flexWrap === "wrap"
              ? "border-indigo-500 bg-indigo-100"
              : "border-gray-300 bg-white dark:bg-slate-800 dark:border-sky-900/50"
          }`}
          title="Wrap to Next"
        >
          <svg width={svg.width} height={svg.height} viewBox={svg.viewBox}>
            <rect x="2" y="2" width="4" height="4" fill={colors.normal1} />
            <rect x="6" y="2" width="4" height="4" fill={colors.normal2} />
            <rect x="10" y="2" width="4" height="4" fill={colors.normal3} />
            <rect x="2" y="8" width="4" height="4" fill={colors.normal1} />
            <rect x="6" y="8" width="4" height="4" fill={colors.normal2} />
          </svg>
        </button>
        <button
          onClick={() => setFlexWrap("wrap-reverse")}
          className={`p-2 rounded-lg border-2 ${
            flexWrap === "wrap-reverse"
              ? "border-indigo-500 bg-indigo-100"
              : "border-gray-300 bg-white dark:bg-slate-800 dark:border-sky-900/50"
          }`}
          title="Wrap Reverse"
        >
          <svg width={svg.width} height={svg.height} viewBox={svg.viewBox}>
            <rect x="2" y="8" width="4" height="4" fill={colors.normal1} />
            <rect x="6" y="8" width="4" height="4" fill={colors.normal2} />
            <rect x="10" y="8" width="4" height="4" fill={colors.normal3} />
            <rect x="2" y="2" width="4" height="4" fill={colors.normal1} />
            <rect x="6" y="2" width="4" height="4" fill={colors.normal2} />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default WrapControls;
