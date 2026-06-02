import React from "react";
import { ChevronsUpDown } from "lucide-react";
import type { AlignContent, SvgColors } from "@/utils/types";

interface AdvancedFlexControlsProps {
  alignContent: AlignContent;
  setAlignContent: (value: AlignContent) => void;
  showAdvancedControls: boolean;
  setShowAdvancedControls: (value: boolean) => void;
  colors: SvgColors;
}

const AdvancedFlexControls: React.FC<AdvancedFlexControlsProps> = ({
  alignContent,
  setAlignContent,
  showAdvancedControls,
  setShowAdvancedControls,
  colors
}) => {
  return (
    <div className="w-full mt-4">
      <button
        onClick={() => setShowAdvancedControls(!showAdvancedControls)}
        className="flex items-center gap-2 text-sm font-medium text-indigo-700 mb-2"
      >
        <ChevronsUpDown className="w-4 h-4" />
        {showAdvancedControls ? "Hide Advanced Controls" : "Show Advanced Controls"}
      </button>
      
      {showAdvancedControls && (
        <div className="flex flex-wrap w-full justify-between gap-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
          {/* Align Content */}
          <div className="flex flex-col gap-2">
            <span className="text-sm font-medium" title="align-content">
              Align Content:
            </span>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setAlignContent("flex-start")}
                className={`p-2 rounded-lg border-2 ${
                  alignContent === "flex-start"
                    ? "border-indigo-500 bg-indigo-100"
                    : "border-gray-300"
                }`}
                title="Align content at the start"
              >
                <svg width={40} height={40} viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="2" fill={colors.normal1} />
                  <rect x="2" y="5" width="20" height="2" fill={colors.normal2} />
                  <rect x="2" y="8" width="20" height="2" fill={colors.normal3} />
                </svg>
              </button>
              <button
                onClick={() => setAlignContent("flex-end")}
                className={`p-2 rounded-lg border-2 ${
                  alignContent === "flex-end"
                    ? "border-indigo-500 bg-indigo-100"
                    : "border-gray-300"
                }`}
                title="Align content at the end"
              >
                <svg width={40} height={40} viewBox="0 0 24 24">
                  <rect x="2" y="14" width="20" height="2" fill={colors.normal1} />
                  <rect x="2" y="17" width="20" height="2" fill={colors.normal2} />
                  <rect x="2" y="20" width="20" height="2" fill={colors.normal3} />
                </svg>
              </button>
              <button
                onClick={() => setAlignContent("center")}
                className={`p-2 rounded-lg border-2 ${
                  alignContent === "center"
                    ? "border-indigo-500 bg-indigo-100"
                    : "border-gray-300"
                }`}
                title="Align content at the center"
              >
                <svg width={40} height={40} viewBox="0 0 24 24">
                  <rect x="2" y="8" width="20" height="2" fill={colors.normal1} />
                  <rect x="2" y="11" width="20" height="2" fill={colors.normal2} />
                  <rect x="2" y="14" width="20" height="2" fill={colors.normal3} />
                </svg>
              </button>
              <button
                onClick={() => setAlignContent("space-between")}
                className={`p-2 rounded-lg border-2 ${
                  alignContent === "space-between"
                    ? "border-indigo-500 bg-indigo-100"
                    : "border-gray-300"
                }`}
                title="Space between"
              >
                <svg width={40} height={40} viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="2" fill={colors.normal1} />
                  <rect x="2" y="11" width="20" height="2" fill={colors.normal2} />
                  <rect x="2" y="20" width="20" height="2" fill={colors.normal3} />
                </svg>
              </button>
              <button
                onClick={() => setAlignContent("space-around")}
                className={`p-2 rounded-lg border-2 ${
                  alignContent === "space-around"
                    ? "border-indigo-500 bg-indigo-100"
                    : "border-gray-300"
                }`}
                title="Space around"
              >
                <svg width={40} height={40} viewBox="0 0 24 24">
                  <rect x="2" y="4" width="20" height="2" fill={colors.normal1} />
                  <rect x="2" y="11" width="20" height="2" fill={colors.normal2} />
                  <rect x="2" y="18" width="20" height="2" fill={colors.normal3} />
                </svg>
              </button>
              <button
                onClick={() => setAlignContent("stretch")}
                className={`p-2 rounded-lg border-2 ${
                  alignContent === "stretch"
                    ? "border-indigo-500 bg-indigo-100"
                    : "border-gray-300"
                }`}
                title="Stretch"
              >
                <svg width={40} height={40} viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="4" fill={colors.normal1} />
                  <rect x="2" y="10" width="20" height="4" fill={colors.normal2} />
                  <rect x="2" y="18" width="20" height="4" fill={colors.normal3} />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdvancedFlexControls;