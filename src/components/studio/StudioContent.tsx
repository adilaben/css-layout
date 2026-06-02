import React from "react";
import PositionStudio from "@/components/studio/PositionStudio";
import FlexStudio from "@/components/studio/FlexStudio";
import GridStudio from "@/components/studio/GridStudio";
import { StudioContentProps } from "@/utils/types";


const StudioContent: React.FC<StudioContentProps> = ({
  selectedLayout,
  outputFormat,
  onCodeGenerate,
}) => (
  <div className="bg-white dark:bg-slate-900 rounded-xl shadow-lg p-8">
    {selectedLayout === "flex" && (
      <FlexStudio outputFormat={outputFormat} onCodeGenerate={onCodeGenerate} />
    )}
    {selectedLayout === "grid" && (
      <GridStudio outputFormat={outputFormat} onCodeGenerate={onCodeGenerate} />
    )}
    {selectedLayout === "position" && (
      <PositionStudio outputFormat={outputFormat} onCodeGenerate={onCodeGenerate} />
    )}
  </div>
);

export default StudioContent;