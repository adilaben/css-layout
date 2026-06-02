import React from "react";
import {  JustifyContent, SpreadControlsProps } from "@/utils/types";

const SpreadControls: React.FC<SpreadControlsProps> = ({
  flexDirection,
  justifyContent,
  setJustifyContent,
  colors,
  svg,
}) => {
  // Each option with its proper name and visual indicator
  const spreadOptions = [
    { value: "flex-start", label: "Start", title: "Items packed at the start" },
    { value: "center", label: "Center", title: "Items centered in the container" },
    { value: "flex-end", label: "End", title: "Items packed at the end" },
    { value: "space-between", label: "Between", title: "Items evenly distributed with first/last at edges" },
    { value: "space-around", label: "Around", title: "Items evenly distributed with equal space around" },
    { value: "space-evenly", label: "Evenly", title: "Items evenly distributed with equal space between" }
  ];

  // Helper function to determine the active state styling
  const getButtonStyles = (value: string) => {
    return justifyContent === value 
      ? "bg-gradient-to-r from-indigo-100 to-blue-100 border-indigo-500 shadow-sm" 
      : "border-gray-200 hover:border-indigo-300 hover:bg-indigo-50 bg-white dark:bg-slate-800 dark:border-sky-900/50";
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium" title="justify-content property in CSS">
          Spread (justify-content):
        </span>
        <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full font-mono">
          {justifyContent}
        </span>
      </div>
      
      <div className="flex flex-wrap gap-2">
        {spreadOptions.map((option) => (
          <button
            key={option.value}
            onClick={() => setJustifyContent(option.value as JustifyContent)}
            className={`p-2 rounded-lg border-2 transition-all duration-200 flex flex-col items-center ${getButtonStyles(option.value)}`}
            title={option.title}
          >
            <svg width={svg.width} height={svg.height} viewBox={svg.viewBox}>
              {flexDirection.includes("row") ? (
                option.value === "flex-start" ? (
                  <>
                    <rect x="2" y="10" width="4" height="4" fill={colors.normal1} />
                    <rect x="6" y="10" width="4" height="4" fill={colors.normal2} />
                    <rect x="10" y="10" width="4" height="4" fill={colors.normal3} />
                  </>
                ) : option.value === "center" ? (
                  <>
                    <rect x="6" y="10" width="4" height="4" fill={colors.normal1} />
                    <rect x="10" y="10" width="4" height="4" fill={colors.normal2} />
                    <rect x="14" y="10" width="4" height="4" fill={colors.normal3} />
                  </>
                ) : option.value === "flex-end" ? (
                  <>
                    <rect x="10" y="10" width="4" height="4" fill={colors.normal1} />
                    <rect x="14" y="10" width="4" height="4" fill={colors.normal2} />
                    <rect x="18" y="10" width="4" height="4" fill={colors.normal3} />
                  </>
                ) : option.value === "space-between" ? (
                  <>
                    <rect x="2" y="10" width="4" height="4" fill={colors.normal1} />
                    <rect x="10" y="10" width="4" height="4" fill={colors.normal2} />
                    <rect x="18" y="10" width="4" height="4" fill={colors.normal3} />
                  </>
                ) : option.value === "space-around" ? (
                  <>
                    <rect x="4" y="10" width="4" height="4" fill={colors.normal1} />
                    <rect x="10" y="10" width="4" height="4" fill={colors.normal2} />
                    <rect x="16" y="10" width="4" height="4" fill={colors.normal3} />
                  </>
                ) : (
                  <>
                    <rect x="3" y="10" width="4" height="4" fill={colors.normal1} />
                    <rect x="10" y="10" width="4" height="4" fill={colors.normal2} />
                    <rect x="17" y="10" width="4" height="4" fill={colors.normal3} />
                  </>
                )
              ) : option.value === "flex-start" ? (
                <>
                  <rect x="10" y="2" width="4" height="4" fill={colors.normal1} />
                  <rect x="10" y="6" width="4" height="4" fill={colors.normal2} />
                  <rect x="10" y="10" width="4" height="4" fill={colors.normal3} />
                </>
              ) : option.value === "center" ? (
                <>
                  <rect x="10" y="6" width="4" height="4" fill={colors.normal1} />
                  <rect x="10" y="10" width="4" height="4" fill={colors.normal2} />
                  <rect x="10" y="14" width="4" height="4" fill={colors.normal3} />
                </>
              ) : option.value === "flex-end" ? (
                <>
                  <rect x="10" y="10" width="4" height="4" fill={colors.normal1} />
                  <rect x="10" y="14" width="4" height="4" fill={colors.normal2} />
                  <rect x="10" y="18" width="4" height="4" fill={colors.normal3} />
                </>
              ) : option.value === "space-between" ? (
                <>
                  <rect x="10" y="2" width="4" height="4" fill={colors.normal1} />
                  <rect x="10" y="10" width="4" height="4" fill={colors.normal2} />
                  <rect x="10" y="18" width="4" height="4" fill={colors.normal3} />
                </>
              ) : option.value === "space-around" ? (
                <>
                  <rect x="10" y="4" width="4" height="4" fill={colors.normal1} />
                  <rect x="10" y="10" width="4" height="4" fill={colors.normal2} />
                  <rect x="10" y="16" width="4" height="4" fill={colors.normal3} />
                </>
              ) : (
                <>
                  <rect x="10" y="3" width="4" height="4" fill={colors.normal1} />
                  <rect x="10" y="10" width="4" height="4" fill={colors.normal2} />
                  <rect x="10" y="17" width="4" height="4" fill={colors.normal3} />
                </>
              )}
            </svg>
          </button>
        ))}
      </div>
    </div>
  );
};

export default SpreadControls;