import React from "react";
import Cell from "./Cell";
import Preview from "./Preview";
import { GridDisplayProps } from "@/utils/types";

const GridDisplay: React.FC<GridDisplayProps> = ({
  cols, rows, colGap, rowGap, padding,
  grid, zones, currentSelection,
  onMouseDown, onMouseUp, onMouseEnter, onRemoveZone,
}) => (
  <div className="relative flex flex-col items-center text-center">
    <div
      className="relative border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-xl grid w-full md:h-[25vw] h-[50vh] transition-colors"
      style={{
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
        gridTemplateRows: `repeat(${rows}, 1fr)`,
        columnGap: `${colGap}px`,
        rowGap: `${rowGap}px`,
        padding: `${padding}px`,
        backgroundColor: "var(--canvas)",
      }}
    >
      {Array.from({ length: rows * cols }).map((_, index) => {
        const x = index % cols;
        const y = Math.floor(index / cols);
        return (
          <Cell
            key={`${x}-${y}`}
            onMouseDown={(e) => onMouseDown(x, y, e)}
            onMouseUp={onMouseUp}
            onMouseEnter={() => onMouseEnter(x, y)}
            selected={grid[y][x]}
          />
        );
      })}
    </div>
    <Preview
      zones={zones}
      current={currentSelection}
      removeZone={onRemoveZone}
      cols={cols}
      rows={rows}
      colGap={colGap}
      rowGap={rowGap}
      padding={padding}
    />
  </div>
);

export default GridDisplay;
