"use client";

import React, { useState, useCallback } from "react";
import CodeBlock from "@/components/CodeBlock";
import type { CodeOutputProps, OutputFormat } from "@/utils/types";
import {
  Download,
  Share,
  Copy,
  Code2,
  Layers,
  FileCode,
  Check,
} from "lucide-react";

// ─────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────

type CodeObject = Record<string, string>;

function assembleCode(codeObj: CodeObject, format: OutputFormat): string {
  const parts: string[] = [];
  if (format === "css" && codeObj.css) parts.push(`/* CSS */\n${codeObj.css}`);
  if (codeObj.html) parts.push(`/* HTML */\n${codeObj.html}`);
  if (codeObj.jsx) parts.push(`/* JSX */\n${codeObj.jsx}`);
  return parts.join("\n\n");
}

// ─────────────────────────────────────────────
// Component
// ─────────────────────────────────────────────

const AVAILABLE_FORMATS: OutputFormat[] = ["tailwind", "css"];

const formatIcon: Record<string, React.ReactNode> = {
  tailwind: <Layers size={16} />,
  css: <FileCode size={16} />,
};

const formatLabel: Record<string, string> = {
  tailwind: "Tailwind",
  css: "CSS",
};

const CodeOutput: React.FC<CodeOutputProps> = ({
  generatedCode,
  outputFormat,
  onFormatChange,
  copiedState,
  setCopiedState,
}) => {
  const [copyAllDone, setCopyAllDone] = useState(false);

  const copyToClipboard = useCallback(
    async (text: string, key: string) => {
      try {
        await navigator.clipboard.writeText(text);
        setCopiedState((prev) => ({ ...prev, [key]: true }));
        setTimeout(
          () => setCopiedState((prev) => ({ ...prev, [key]: false })),
          2000
        );
      } catch {
        // Clipboard API unavailable — silently ignore
      }
    },
    [setCopiedState]
  );

  const hasCode =
    typeof generatedCode === "object" && Object.keys(generatedCode).length > 0;
  const codeObj = hasCode ? (generatedCode as CodeObject) : null;

  const copyAll = useCallback(async () => {
    if (!codeObj) return;
    await navigator.clipboard.writeText(assembleCode(codeObj, outputFormat));
    setCopyAllDone(true);
    setTimeout(() => setCopyAllDone(false), 2000);
  }, [codeObj, outputFormat]);

  const downloadAsTxt = useCallback(() => {
    if (!codeObj) return;
    const text = assembleCode(codeObj, outputFormat);
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `layout-${outputFormat}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }, [codeObj, outputFormat]);

  const shareCode = useCallback(async () => {
    if (!codeObj) return;
    const text = assembleCode(codeObj, outputFormat);
    if (navigator.share) {
      try {
        await navigator.share({ title: `Generated ${outputFormat} Layout`, text });
      } catch {
        // User cancelled or API not available
      }
    } else {
      await navigator.clipboard.writeText(text);
    }
  }, [codeObj, outputFormat]);

  return (
    <div className="rounded-xl shadow-lg p-4 sm:p-6 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 transition-colors">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Code2 className="text-sky-500" size={20} />
            Generated Code
          </h3>
          <p className="text-sm mt-1 text-slate-500 dark:text-slate-400">
            Copy, preview, or download the generated code
          </p>
        </div>

        {/* Format selector */}
        <div className="flex flex-wrap gap-2" role="group" aria-label="Output format">
          {AVAILABLE_FORMATS.map((format) => (
            <button
              key={format}
              onClick={() => onFormatChange(format)}
              aria-pressed={outputFormat === format}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium flex items-center gap-1.5 transition-all ${
                outputFormat === format
                  ? "bg-sky-500 text-white shadow-sm"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              }`}
            >
              {formatIcon[format]}
              <span>{formatLabel[format]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Action bar */}
      {hasCode && codeObj && (
        <div className="flex gap-2 mb-4 pb-3 border-b border-slate-200 dark:border-slate-700 flex-wrap">
          <button
            onClick={copyAll}
            aria-label="Copy all generated code"
            className="px-3 py-1.5 rounded-md text-sm flex items-center gap-1.5 transition-colors bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300"
          >
            {copyAllDone ? <Check size={14} className="text-green-600" /> : <Copy size={14} />}
            <span>{copyAllDone ? "Copied!" : "Copy All"}</span>
          </button>

          <button
            onClick={downloadAsTxt}
            aria-label="Download as text file"
            className="ml-auto px-3 py-1.5 rounded-md text-sm flex items-center gap-1.5 transition-colors bg-gray-100 hover:bg-gray-200 text-gray-700"
          >
            <Download size={14} />
            <span className="hidden sm:inline">Download</span>
          </button>

          <button
            onClick={shareCode}
            aria-label="Share generated code"
            className="px-3 py-1.5 rounded-md text-sm flex items-center gap-1.5 transition-colors bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300"
          >
            <Share size={14} />
            <span className="hidden sm:inline">Share</span>
          </button>
        </div>
      )}

      {/* Code blocks */}
      {hasCode && codeObj ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {outputFormat === "tailwind" && (
            <>
              {codeObj.html && (
                <CodeBlock
                  label="HTML"
                  code={codeObj.html}
                  type="tailwind"
                  copyToClipboard={copyToClipboard}
                  copiedState={copiedState}
                />
              )}
              {codeObj.jsx && (
                <CodeBlock
                  label="JSX"
                  code={codeObj.jsx}
                  type="jsx"
                  copyToClipboard={copyToClipboard}
                  copiedState={copiedState}
                />
              )}
            </>
          )}

          {outputFormat === "css" && (
            <>
              {codeObj.css && (
                <CodeBlock
                  label="CSS"
                  code={codeObj.css}
                  type="css"
                  copyToClipboard={copyToClipboard}
                  copiedState={copiedState}
                />
              )}
              <div className="flex flex-col gap-6">
                {codeObj.html && (
                  <CodeBlock
                    label="HTML"
                    code={codeObj.html}
                    type="html"
                    copyToClipboard={copyToClipboard}
                    copiedState={copiedState}
                  />
                )}
                {codeObj.jsx && (
                  <CodeBlock
                    label="JSX"
                    code={codeObj.jsx}
                    type="jsx"
                    copyToClipboard={copyToClipboard}
                    copiedState={copiedState}
                  />
                )}
              </div>
            </>
          )}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-700 text-slate-400 dark:text-slate-500">
          <Code2 size={32} className="opacity-40 mb-3" />
          <p className="text-lg font-medium">No code generated yet</p>
          <p className="mt-1 text-sm opacity-70 text-center max-w-sm">
            Adjust the layout controls above to generate code snippets
          </p>
        </div>
      )}
    </div>
  );
};

export default CodeOutput;
