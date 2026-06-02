"use client";

import React, { useEffect } from "react";
import "@/app/style.css";
import type { StudioProps } from "@/utils/types";
import { generateGridCode } from "@/utils/codeGenerator";
import GridControls from "./grid/GridControls";
import GridDisplay from "./grid/GridDisplay";
import { useGridStudio } from "@/hooks/useGridStudio";

const GridStudio: React.FC<StudioProps> = ({ outputFormat, onCodeGenerate }) => {
  const {
    cols,
    rows,
    colGap,
    rowGap,
    padding,
    grid,
    zones,
    currentSelection,
    handleGridChange,
    handleReset,
    handleMouseDown,
    handleMouseUp,
    handleMouseEnter,
    removeZone,
  } = useGridStudio();

  useEffect(() => {
    const code = generateGridCode(
      { columns: cols, rows, colGap, rowGap, padding, zones },
      outputFormat
    );
    onCodeGenerate(code);
  }, [cols, rows, colGap, rowGap, padding, zones, outputFormat, onCodeGenerate]);

  return (
    <div className="space-y-6">
      <GridControls
        cols={cols}
        rows={rows}
        colGap={colGap}
        rowGap={rowGap}
        padding={padding}
        onGridChange={handleGridChange}
        onReset={handleReset}
      />
      <GridDisplay
        cols={cols}
        rows={rows}
        rowGap={rowGap}
        colGap={colGap}
        padding={padding}
        grid={grid}
        zones={zones}
        currentSelection={currentSelection}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseEnter={handleMouseEnter}
        onRemoveZone={removeZone}
      />
    </div>
  );
};

export default GridStudio;
