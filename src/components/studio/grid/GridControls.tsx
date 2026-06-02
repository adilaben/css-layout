import React from "react";
import { HelpCircle, RotateCcw } from "lucide-react";
import InstructionsTooltip from "./InstructionsTooltip";
import { GridControlsProps } from "@/utils/types";

const GridControls: React.FC<GridControlsProps> = ({
  cols,
  rows,
  colGap,
  rowGap,
  padding,
  onGridChange,
  onReset,
}) => {
  return (
    <div>
      {/* <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
        <span className="bg-gradient-to-r from-indigo-600 to-purple-600 text-transparent bg-clip-text">
          Grid Playground
        </span>
        <div className="relative group ml-3">
          <button className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 transition-colors">
            <Info size={16} />
          </button>
          <div className="absolute z-10 invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all duration-300 bottom-full left-1/2 transform -translate-x-1/2 w-64 p-3 bg-gray-900 text-white text-xs rounded-lg shadow-lg mb-2">
            This playground lets you experiment with CSS Grid properties in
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
            Grid Structure
          </div>
          <div className="p-4 space-y-6">
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                {/* Columns control */}
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between">
                    <span className="text-xs text-gray-600 dark:text-gray-400">Columns</span>
                    <span className="text-xs font-semibold text-sky-700 dark:text-sky-300">
                      {cols}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="range"
                      value={cols}
                      onChange={(e) =>
                        onGridChange({
                          ...e,
                          target: {
                            ...e.target,
                            name: "cols",
                            value: e.target.value,
                          },
                        })
                      }
                      min="1"
                      max="12"
                      aria-label="Number of columns"
                      className="w-full h-2 bg-sky-200 dark:bg-sky-900/50 rounded-lg appearance-none cursor-pointer accent-sky-600"
                    />
                    <input
                      type="number"
                      name="cols"
                      value={cols}
                      onChange={(e) => onGridChange(e)}
                      min="1"
                      className="w-14 p-1 text-center text-sm border border-slate-200 dark:border-slate-600 rounded bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                    />
                  </div>
                </div>

                {/* Rows control */}
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between">
                    <span className="text-xs text-gray-600 dark:text-gray-400">Rows</span>
                    <span className="text-xs font-semibold text-sky-700 dark:text-sky-300">
                      {rows}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="range"
                      value={rows}
                      onChange={(e) =>
                        onGridChange({
                          ...e,
                          target: {
                            ...e.target,
                            name: "rows",
                            value: e.target.value,
                          },
                        })
                      }
                      min="1"
                      max="12"
                      aria-label="Number of rows"
                      className="w-full h-2 bg-sky-200 dark:bg-sky-900/50 rounded-lg appearance-none cursor-pointer accent-sky-600"
                    />
                    <input
                      type="number"
                      name="rows"
                      value={rows}
                      onChange={(e) => onGridChange(e)}
                      min="1"
                      className="w-14 p-1 text-center text-sm border border-slate-200 dark:border-slate-600 rounded bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                    />
                  </div>
                </div>
              </div>
            </div>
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
                d="M3 15V9C3 7.34 4.33 6 6 6H18C19.66 6 21 7.34 21 9V15C21 16.66 19.66 18 18 18H6C4.33 18 3 16.66 3 15Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M12 9V15"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            Gap
          </div>
          <div className="p-4 space-y-6">
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                {/* Column Gap control */}
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between">
                    <span className="text-xs text-gray-600 dark:text-gray-400">Column Gap</span>
                    <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      {colGap}px
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="range"
                      value={colGap}
                      onChange={(e) =>
                        onGridChange({
                          target: { name: "colGap", value: e.target.value },
                        } as React.ChangeEvent<HTMLInputElement>)
                      }
                      min="0"
                      max="50"
                      aria-label="Column gap in pixels"
                      className="w-full h-2 bg-emerald-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                    />
                    <input
                      type="number"
                      name="colGap"
                      value={colGap}
                      onChange={(e) => onGridChange(e)}
                      min="0"
                      className="w-14 p-1 text-center text-sm border border-slate-200 dark:border-slate-600 rounded bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                    />
                  </div>
                </div>

                {/* Row Gap control */}
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between">
                    <span className="text-xs text-gray-600 dark:text-gray-400">Row Gap</span>
                    <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      {rowGap}px
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="range"
                      value={rowGap}
                      onChange={(e) =>
                        onGridChange({
                          target: { name: "rowGap", value: e.target.value },
                        } as React.ChangeEvent<HTMLInputElement>)
                      }
                      min="0"
                      max="50"
                      aria-label="Row gap in pixels"
                      className="w-full h-2 bg-emerald-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                    />
                    <input
                      type="number"
                      name="rowGap"
                      value={rowGap}
                      onChange={(e) => onGridChange(e)}
                      min="0"
                      className="w-14 p-1 text-center text-sm border border-slate-200 dark:border-slate-600 rounded bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                    />
                  </div>
                </div>
              </div>
            </div>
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
                d="M3 5H21M3 5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5M3 5V19C3 19.5304 3.21071 20.0391 3.58579 20.4142C3.96086 20.7893 4.46957 21 5 21H19C19.5304 21 20.0391 20.7893 20.4142 20.4142C20.7893 20.0391 21 19.5304 21 19V5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Padding
          </div>
          <div className="p-4 space-y-6">
            <div className="space-y-3">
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
                    onChange={(e) =>
                      onGridChange({
                        target: { name: "padding", value: e.target.value },
                      } as React.ChangeEvent<HTMLInputElement>)
                    }
                    min="0"
                    max="50"
                    aria-label="Padding in pixels"
                    className="w-full h-2 bg-amber-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
                  />
                  <input
                    type="number"
                    name="padding"
                    value={padding}
                    onChange={(e) => onGridChange(e)}
                    min="0"
                    className="w-14 p-1 text-center text-sm border border-slate-200 dark:border-slate-600 rounded bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap justify-between items-center pt-3">
        <button
          onClick={onReset}
          className="px-4 py-2 border-2 border-red-200 text-red-600 rounded-lg hover:bg-red-50 transition flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-red-300 focus:ring-offset-2"
        >
          <RotateCcw className="w-4 h-4" /> Reset
        </button>
        <div className="relative group">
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

export default GridControls;
