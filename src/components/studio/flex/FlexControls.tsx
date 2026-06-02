import React from "react";
import { HelpCircle, Plus, RotateCcw } from "lucide-react";
import InstructionsTooltip from "./InstructionsTooltip";
import DirectionControls from "./DirectionControls";
import SpreadControls from "./SpreadControls";
import AlignControls from "./AlignControls";
import WrapControls from "./WrapControls";
import { FlexControlsProps } from "@/utils/types";
import AlignContentControls from "./AlignContentControls";

const FlexControls: React.FC<FlexControlsProps> = ({
  flexDirection,
  justifyContent,
  alignItems,
  alignContent,
  flexWrap,
  gap,
  padding,
  selectedContainerId,
  setFlexDirection,
  setJustifyContent,
  setAlignItems,
  setAlignContent,
  setFlexWrap,
  setGap,
  setPadding,
  handleAddItem,
  handleReset,
}) => {
  const colors = {
    normal1: "#6366F1", // Indigo
    normal2: "#10B981", // Emerald
    normal3: "#F59E0B", // Amber
  };

  const svg = {
    width: 30,
    height: 30,
    viewBox: "0 0 22 22",
  };

  return (
    <div>
      {/* <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
        <span className="bg-gradient-to-r from-indigo-600 to-purple-600 text-transparent bg-clip-text">
          Flexbox Playground
        </span>
        <div className="relative group ml-3">
          <button className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 transition-colors">
            <Info size={16} />
          </button>
          <div className="absolute z-10 invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all duration-300 bottom-full left-1/2 transform -translate-x-1/2 w-64 p-3 bg-gray-900 text-white text-xs rounded-lg shadow-lg mb-2">
            This playground lets you experiment with CSS Flexbox properties in
            real-time.
            <div className="absolute h-2 w-2 bg-gray-900 transform rotate-45 left-1/2 bottom-0 -mb-1 -ml-1"></div>
          </div>
        </div>
      </h2> */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-4">
        <div className="bg-gradient-to-br from-sky-50 to-cyan-50 dark:from-sky-950/20 dark:to-cyan-950/20 rounded-xl shadow-sm border border-sky-100 dark:border-sky-900/50 overflow-hidden">
          <div className="bg-sky-600 dark:bg-sky-700 text-white px-4 py-2.5 font-medium flex items-center">
            <svg
              className="w-5 h-5 mr-2 opacity-80"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M3 6H21M3 12H21M3 18H21"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            Layout Direction
          </div>
          <div className="p-4 space-y-6">
            <DirectionControls
              svg={svg}
              flexDirection={flexDirection}
              setFlexDirection={setFlexDirection}
              colors={colors}
            />

            <WrapControls
              svg={svg}
              flexWrap={flexWrap}
              setFlexWrap={setFlexWrap}
              colors={colors}
            />
          </div>
        </div>

        <div className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/20 dark:to-teal-950/20 rounded-xl shadow-sm border border-emerald-100 dark:border-emerald-900/50 overflow-hidden">
          <div className="bg-emerald-600 dark:bg-emerald-700 text-white px-4 py-2.5 font-medium flex items-center">
            <svg
              className="w-5 h-5 mr-2 opacity-80"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4 21V3M20 21V3M12 8V16M9 8H15M9 16H15"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Item Positioning
          </div>
          <div className="p-4 space-y-6">
            <SpreadControls
              svg={svg}
              flexDirection={flexDirection}
              justifyContent={justifyContent}
              setJustifyContent={setJustifyContent}
              colors={colors}
            />

            <AlignControls
              svg={svg}
              flexDirection={flexDirection}
              alignItems={alignItems}
              setAlignItems={setAlignItems}
              colors={colors}
            />
          </div>
        </div>

        <div className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20 rounded-xl shadow-sm border border-amber-100 dark:border-amber-900/50 overflow-hidden">
          <div className="bg-amber-600 dark:bg-amber-700 text-white px-4 py-2.5 font-medium flex items-center">
            <svg
              className="w-5 h-5 mr-2 opacity-80"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4 6H20M4 12H20M4 18H20"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M9 3L9 21M15 3L15 21"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            Multi-line Behavior
          </div>
          <div className="p-4 space-y-6">
            <AlignContentControls
              svg={svg}
              alignContent={alignContent}
              setAlignContent={setAlignContent}
              colors={colors}
            />

            {/* Gap & Padding with improved styling */}
            <div className="space-y-3">
              <span className="text-sm font-medium">Spacing</span>
              <div className="grid grid-cols-2 gap-3">
                {/* Gap control with visual slider */}
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between">
                    <span className="text-xs text-gray-600 dark:text-gray-400">Gap</span>
                    <span className="text-xs font-semibold text-amber-700 dark:text-amber-400">
                      {gap}px
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="range"
                      value={gap}
                      onChange={(e) => setGap(parseInt(e.target.value))}
                      min="0"
                      max="50"
                      aria-label="Gap in pixels"
                      className="w-full h-2 bg-amber-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
                    />
                    <input
                      type="number"
                      value={gap}
                      onChange={(e) =>
                        setGap(Math.max(0, parseInt(e.target.value) || 0))
                      }
                      min="0"
                      aria-label="Gap in pixels"
                      className="w-14 p-1 text-center text-sm border border-slate-200 dark:border-slate-600 rounded bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                    />
                  </div>
                </div>

                {/* Padding control with visual slider */}
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between">
                    <span className="text-xs text-gray-600 dark:text-gray-400">Padding</span>
                    <span className="text-xs font-semibold text-amber-700 dark:text-amber-400">
                      {padding}px
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="range"
                      value={padding}
                      onChange={(e) => setPadding(parseInt(e.target.value))}
                      min="0"
                      max="50"
                      aria-label="Padding in pixels"
                      className="w-full h-2 bg-amber-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
                    />
                    <input
                      type="number"
                      value={padding}
                      onChange={(e) =>
                        setPadding(Math.max(0, parseInt(e.target.value) || 0))
                      }
                      min="0"
                      aria-label="Padding in pixels"
                      className="w-14 p-1 text-center text-sm border border-slate-200 dark:border-slate-600 rounded bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 pt-3">
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => handleAddItem()}
            className="px-4 py-2 bg-sky-500 hover:bg-sky-600 text-white rounded-lg transition shadow-sm hover:shadow-md flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
          >
            <Plus className="w-4 h-4" /> Add Item
          </button>
          <button
            onClick={handleReset}
            className="px-4 py-2 border-2 border-red-200 text-red-600 rounded-lg hover:bg-red-50 transition flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-red-300 focus:ring-offset-2"
          >
            <RotateCcw className="w-4 h-4" /> Reset
          </button>
        </div>

        <div className="rounded-lg ring-2 ring-sky-400 dark:ring-sky-600 bg-sky-50 dark:bg-sky-950/30 px-3 py-2 text-sm text-sky-700 dark:text-sky-300 flex items-center">
          <div className="w-3 h-3 rounded-full bg-sky-500 mr-2 animate-pulse"></div>
          Currently editing:
          <span className="font-medium ml-1">
            {selectedContainerId
              ? `Container ${selectedContainerId.split("-")[1]}`
              : "Main Container"}
          </span>
        </div>

        <div className="flex md:justify-end relative group">
          <button className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold rounded-lg flex items-center justify-center gap-2 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-300 dark:focus:ring-slate-600">
            <HelpCircle className="w-5 h-5 text-slate-500 dark:text-slate-400" />
            How to Use
          </button>
          <InstructionsTooltip />
        </div>
      </div>
    </div>
  );
};

export default FlexControls;
