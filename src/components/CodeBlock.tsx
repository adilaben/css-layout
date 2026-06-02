"use client";

import { CodeBlockProps } from "@/utils/types";
import { Check, Copy, EyeOff, Eye, ChevronUp, ChevronDown, Sun, Moon } from "lucide-react";
import { useState, useEffect, useRef } from "react";

const CodeBlock: React.FC<CodeBlockProps> = ({
  label,
  code,
  type,
  copyToClipboard,
  copiedState,
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [showLineNumbers, setShowLineNumbers] = useState(true);
  const [isOverflowing, setIsOverflowing] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isLightMode, setIsLightMode] = useState(false);
  const [isFullHeight, setIsFullHeight] = useState(false);
  const [hasVerticalOverflow, setHasVerticalOverflow] = useState(false);
  const codeRef = useRef<HTMLPreElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Default max height in pixels (around 20 lines of code)
  const DEFAULT_MAX_HEIGHT = 400;

  // Handle window resize for responsive behavior
  useEffect(() => {
    const handleResize = () => {
      if (codeRef.current) {
        // Check if code block is horizontally overflowing
        const isCodeOverflowing =
          codeRef.current.scrollWidth > codeRef.current.clientWidth;
        setIsOverflowing(isCodeOverflowing);
        
        // Check if code block is vertically overflowing
        const isVerticallyOverflowing = 
          codeRef.current.scrollHeight > DEFAULT_MAX_HEIGHT;
        setHasVerticalOverflow(isVerticallyOverflowing);
        
        // Check if we're in mobile view
        setIsMobile(window.innerWidth < 640);
      }
    };

    window.addEventListener("resize", handleResize);
    // Initial check
    setTimeout(handleResize, 0); // Put at end of event queue for more accurate measurement
    
    return () => window.removeEventListener("resize", handleResize);
  }, [code]);

  // Create line numbers for the code
  const codeLines = code.split("\n");
  const lineNumbers = showLineNumbers ? (
    <div className={`select-none pr-4 text-right border-r mr-4 text-xs md:text-sm ${
      isLightMode ? "text-gray-500 border-gray-300" : "text-gray-500 border-gray-700"
    }`}>
      {codeLines.map((_, i) => (
        <div key={i} className="line-number">
          {i + 1}
        </div>
      ))}
    </div>
  ) : null;

  // Handle copy action with visual feedback
  const handleCopy = () => {
    copyToClipboard(code, type);
    
    // Optional: Add vibration feedback on mobile
    if ('vibrate' in navigator) {
      navigator.vibrate(50);
    }
  };

  // Toggle between truncated and full height view
  const toggleFullHeight = () => {
    setIsFullHeight(!isFullHeight);
    
    // Auto-scroll to show the rest of the code when expanding
    if (!isFullHeight && codeRef.current) {
      setTimeout(() => {
        codeRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  };

  // Theme classes based on current mode
  const themeClasses = {
    container: isLightMode 
      ? "border-gray-300" 
      : "border-gray-700",
    header: isLightMode 
      ? "bg-gray-100 text-gray-800" 
      : "bg-gray-800 text-white",
    badge: isLightMode 
      ? "bg-gray-200 text-gray-800" 
      : "bg-gray-700 text-white",
    codeBlock: isLightMode 
      ? "bg-white text-gray-800" 
      : "bg-gray-900 text-white",
    button: isLightMode 
      ? "text-gray-600 dark:text-gray-400 hover:text-gray-800 hover:bg-gray-200" 
      : "text-gray-600 dark:text-gray-400 hover:text-white hover:bg-gray-700",
    copyButton: isLightMode 
      ? "text-gray-800 bg-gray-200 hover:bg-gray-300" 
      : "text-white bg-gray-700 hover:bg-gray-600",
    fadeGradient: isLightMode 
      ? "from-white" 
      : "from-gray-900",
    scrollIndicator: isLightMode 
      ? "from-white to-transparent" 
      : "from-gray-900 to-transparent",
    showMoreButton: isLightMode
      ? "bg-gray-100 text-gray-800 hover:bg-gray-200 border-t border-gray-300"
      : "bg-gray-800 text-gray-200 hover:bg-gray-700 border-t border-gray-700"
  };

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-fit shadow-lg rounded-lg overflow-hidden border group ${themeClasses.container}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Header with improved styling */}
      <div className={`flex items-center justify-between px-2 sm:px-4 py-2 select-none ${themeClasses.header}`}>
        {/* Label with language badge */}
        <div className="flex items-center gap-2">
          <span className={`px-2 py-1 text-xs rounded-md capitalize ${themeClasses.badge}`}>
            {label}
          </span>
          {/* Optional: Show overflow indicator */}
          {isOverflowing && !isMobile && (
            <span className="hidden sm:inline-block text-xs text-white-500">
              ↔️ Scroll to view all
            </span>
          )}
        </div>

        {/* Controls */}
        <div className="flex items-center gap-1 sm:gap-2">
          {/* Theme Toggle */}
          <button
            onClick={() => setIsLightMode(!isLightMode)}
            className={`p-1 sm:p-1.5 rounded-md transition-colors ${themeClasses.button}`}
            title={isLightMode ? "Switch to dark mode" : "Switch to light mode"}
          >
            {isLightMode ? <Moon size={14} /> : <Sun size={14} />}
          </button>

          {/* Toggle Line Numbers - hide on very small screens */}
          <button
            onClick={() => setShowLineNumbers(!showLineNumbers)}
            className={`p-1 sm:p-1.5 rounded-md transition-colors hidden sm:block ${themeClasses.button}`}
            title={showLineNumbers ? "Hide line numbers" : "Show line numbers"}
          >
            {showLineNumbers ? <EyeOff size={14} /> : <Eye size={14} />}
          </button>

          {/* Collapse/Expand */}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className={`p-1 sm:p-1.5 rounded-md transition-colors ${themeClasses.button}`}
            title={isCollapsed ? "Expand code" : "Collapse code"}
          >
            {isCollapsed ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
          </button>

          {/* Copy Button with improved feedback */}
          <button
            onClick={handleCopy}
            className={`flex gap-1 sm:gap-2 items-center px-2 sm:px-3 py-1 rounded-md text-xs font-medium transition-all duration-200 ${themeClasses.copyButton}`}
            aria-label="Copy code"
          >
            {copiedState[type] ? (
              <>
                <Check size={14} className="text-green-500" />
                <span className="hidden sm:inline">Copied!</span>
              </>
            ) : (
              <>
                <Copy size={14} />
                <span className="hidden sm:inline">Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Code Block with conditional collapse */}
      <div
        className={`transition-all duration-300 overflow-hidden ${
          isCollapsed ? "max-h-0 opacity-0" : "opacity-100"
        }`}
        style={{
          maxHeight: isCollapsed ? 0 : isFullHeight ? '100000px' : `${DEFAULT_MAX_HEIGHT}px`
        }}
      >
        <div className="relative">
          {/* Horizontal scroll indicator shadows */}
          {isOverflowing && (
            <>
              <div className={`absolute left-0 top-0 bottom-0 w-6 bg-gradient-to-r ${themeClasses.scrollIndicator} pointer-events-none z-10`} />
              <div className={`absolute right-0 top-0 bottom-0 w-6 bg-gradient-to-l ${themeClasses.scrollIndicator} pointer-events-none z-10`} />
            </>
          )}
          
          <pre
            ref={codeRef}
            className={`p-0 overflow-x-auto max-w-full text-xs sm:text-sm ${themeClasses.codeBlock}`}
            style={{
              scrollbarWidth: "thin",
              scrollbarColor: isLightMode ? "#D1D5DB #F3F4F6" : "#4B5563 #1F2937",
            }}
          >
            <div className="p-2 sm:p-4 flex">
              {lineNumbers}
              <code className={`whitespace-pre label-${label} font-mono`}>{code}</code>
            </div>
          </pre>
          
          {/* Bottom fade gradient for truncated view */}
          {!isCollapsed && hasVerticalOverflow && !isFullHeight && (
            <div className={`absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t ${themeClasses.fadeGradient} to-transparent pointer-events-none`} />
          )}
        </div>
      </div>
      
      {/* Show More/Less button for vertically overflowing content */}
      {!isCollapsed && hasVerticalOverflow && (
        <button
          onClick={toggleFullHeight}
          className={`w-full py-2 flex items-center justify-center text-sm transition-colors ${themeClasses.showMoreButton}`}
        >
          {isFullHeight ? (
            <>
              <span>Show Less</span>
              <ChevronUp size={16} className="ml-2" />
            </>
          ) : (
            <>
              <span>Show More</span>
              <ChevronDown size={16} className="ml-2" />
            </>
          )}
        </button>
      )}

      {/* Touch hint overlay for mobile - shows briefly */}
      {isOverflowing && isMobile && isHovered && (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center pointer-events-none z-20 animate-fadeOut">
          <div className={`text-sm px-4 py-2 rounded-lg ${isLightMode ? "bg-white text-gray-800" : "bg-gray-800 text-white"}`}>
            Swipe to scroll →
          </div>
        </div>
      )}
    </div>
  );
};

export default CodeBlock;