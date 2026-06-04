"use client";

import React, { useState, useCallback } from "react";
import type { LayoutMode, OutputFormat } from "@/utils/types";
import LayoutSelector from "@/components/studio/LayoutSelector";
import StudioContent from "@/components/studio/StudioContent";
import CodeOutput from "@/components/studio/CodeOutput";

type GeneratedCode = string | { html: string; jsx: string } | { css?: string; html: string; jsx: string };

const LayoutStudio: React.FC = () => {
  const [selectedLayout, setSelectedLayout] = useState<LayoutMode>("flex");
  const [outputFormat, setOutputFormat] = useState<OutputFormat>("tailwind");
  const [generatedCode, setGeneratedCode] = useState<GeneratedCode>("");
  const [copiedState, setCopiedState] = useState<Record<string, boolean>>({});

  const handleCodeGenerate = useCallback((code: GeneratedCode) => {
    setGeneratedCode(code);
  }, []);

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50 dark:bg-slate-950 py-8 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <LayoutSelector
          selectedLayout={selectedLayout}
          onLayoutChange={setSelectedLayout}
        />

        <div className="grid grid-cols-1 gap-6 mt-6">
          <StudioContent
            selectedLayout={selectedLayout}
            outputFormat={outputFormat}
            onCodeGenerate={handleCodeGenerate}
          />
          <CodeOutput
            generatedCode={generatedCode}
            outputFormat={outputFormat}
            onFormatChange={setOutputFormat}
            copiedState={copiedState}
            setCopiedState={setCopiedState}
          />
        </div>
      </div>
    </div>
  );
};

export default LayoutStudio;
