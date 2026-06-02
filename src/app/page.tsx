"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Grid,
  StretchHorizontal,
  ArrowRight,
  CheckCircle,
  Zap,
  BookOpen,
  Code,
} from "lucide-react";
import Testimonials from "@/components/home/Testimonials";
import HowItWorks from "@/components/home/HowItWorks";
import FAQ from "@/components/home/FAQ";
import CTA from "@/components/home/CTA";

const Home = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedLayout, setSelectedLayout] =
    useState<keyof typeof layouts>("flex");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    // Simulate progress loading animation
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 4;
      });
    }, 100);

    return () => clearInterval(progressInterval);
  }, []);

  // The three layout types
  const layouts = {
    flex: {
      containerClass: "flex justify-between items-center gap-4",
      elements: [
        { color: "bg-indigo-100 border-indigo-200", size: "h-16 w-24" },
        { color: "bg-purple-100 border-purple-200", size: "h-16 w-24" },
        { color: "bg-blue-100 border-blue-200", size: "h-16 w-24" },
      ],
      css: `display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;`,
    },
    grid: {
      containerClass: "grid grid-cols-3 gap-4",
      elements: [
        { color: "bg-indigo-100 border-indigo-200", size: "h-12" },
        { color: "bg-purple-100 border-purple-200", size: "h-12" },
        { color: "bg-blue-100 border-blue-200", size: "h-12 col-span-3" },
      ],
      css: `display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 1rem;`,
    },
  //   position: {
  //     containerClass: "relative h-32",
  //     elements: [
  //       {
  //         color: "bg-indigo-100 border-indigo-200",
  //         size: "h-16 w-24 absolute top-0 left-0",
  //       },
  //       {
  //         color: "bg-purple-100 border-purple-200",
  //         size: "h-16 w-24 absolute top-4 left-24",
  //       },
  //       {
  //         color: "bg-blue-100 border-blue-200",
  //         size: "h-16 w-24 absolute top-8 left-48",
  //       },
  //     ],
  //     css: `position: relative;
  // height: 8rem;
  // /* Children use absolute positioning */`,
  //   },
  };

  return (
    <div className="min-h-screen bg-white text-gray-800 overflow-hidden">
      {/* Hero Section*/}
      <section className="relative overflow-hidden pb-16 pt-16 lg:pt-24 lg:pb-24">
        {/* Animated background with better performance */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-indigo-100/70 via-purple-100/60 to-blue-100/70 blur-3xl animate-slow-spin"></div>
          <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-br from-indigo-100/60 via-purple-100/70 to-blue-100/60 blur-3xl animate-slow-spin-reverse"></div>
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMyMDIwMjAiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0aDJ2MmgtMnptMC00aDJ2MmgtMnptLTRoMnYyaC0yem0tNGg0djRoLTR6bTAgNGg0djRoLTR6bTAgNGgydjJoLTJ6bTQtMTZoMnYyaC0yek0xNiAyMGg0djRoLTR6bTQgNGgydjJoLTJ6bTQgMGgydjJoLTJ6bTQgMGg0djRoLTR6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-20"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div
              className={`w-full lg:w-1/2 space-y-6 transition-all duration-1000 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="inline-block px-4 py-2 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-full mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></div>
                  <span className="text-xs font-medium text-indigo-700 uppercase tracking-wide">
                    Learn CSS Without The Frustration
                  </span>
                </div>
              </div>

              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Master{" "}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
                  CSS Layouts
                </span>{" "}
                Visually
              </h1>

              <p className="text-xl text-gray-700 max-w-lg">
                An interactive playground to learn, practice, and perfect modern
                CSS layouts through challenges and visual tools
              </p>

              <div className="flex flex-wrap gap-4 text-sm text-gray-700 pt-2">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span>Learn by practice</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span>Visual code generation</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span>No login required</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  href="/learning"
                  className="px-8 py-3 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium shadow-lg shadow-indigo-200 hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 group"
                >
                  <BookOpen className="w-5 h-5" />
                  Start Learning
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/studio"
                  className="px-8 py-3 rounded-lg bg-gray-100 text-gray-800 font-medium hover:bg-gray-200 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 border border-gray-200"
                >
                  <Code className="w-5 h-5" />
                  Open Studio
                </Link>
              </div>

              <div className="flex items-center gap-4 pt-4">
                <div className="flex -space-x-3">
                  {/* User avatars with slight animation hover effect */}
                  <div className="w-8 h-8 rounded-full bg-indigo-100 border border-indigo-300 flex items-center justify-center text-xs font-medium text-indigo-700 transition-transform hover:scale-110 hover:z-10">
                    JD
                  </div>
                  <div className="w-8 h-8 rounded-full bg-purple-100 border border-purple-300 flex items-center justify-center text-xs font-medium text-purple-700 transition-transform hover:scale-110 hover:z-10">
                    KM
                  </div>
                  <div className="w-8 h-8 rounded-full bg-pink-100 border border-pink-300 flex items-center justify-center text-xs font-medium text-pink-700 transition-transform hover:scale-110 hover:z-10">
                    RS
                  </div>
                  <div className="w-8 h-8 rounded-full bg-gray-100 border border-gray-300 flex items-center justify-center text-xs font-medium text-gray-700 transition-transform hover:scale-110 hover:z-10">
                    +5
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-700">
                    Used by{" "}
                    <span className="font-medium text-gray-900">300+</span>{" "}
                    developers
                  </p>
                </div>
              </div>
            </div>

            <div
              className={`w-full lg:w-1/2 transition-all duration-1000 delay-300 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="relative">
                {/* Background gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-xl -z-10"></div>

                <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-200">
                  {/* Header with browser-like dots */}
                  <div className="h-10 bg-gray-100 flex items-center px-4 gap-2">
                    <div className="flex gap-2 items-center">
                      <div className="w-3 h-3 rounded-full bg-red-400"></div>
                      <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                      <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    </div>
                    <div className="flex-grow text-sm font-medium text-gray-600">
                      CSS Master: Layout Studio
                    </div>
                    {/* Added loading progress indicator */}
                    <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-300"
                        style={{ width: `${progress}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Layout Navigation with improved active states */}
                  <div className="bg-white border-b border-gray-200 flex px-4 pt-4">
                    {Object.keys(layouts).map((layout) => (
                      <button
                        key={layout}
                        onClick={() =>
                          setSelectedLayout(layout as keyof typeof layouts)
                        }
                        className={`px-4 py-2 text-sm font-medium rounded-t transition-all ${
                          selectedLayout === layout
                            ? "bg-gray-100 text-indigo-600 border-t border-l border-r border-gray-200"
                            : "text-gray-600 hover:text-indigo-600"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          {layout === "flex" && (
                            <StretchHorizontal
                              className={`w-4 h-4 ${
                                selectedLayout === layout
                                  ? "text-indigo-600"
                                  : "text-gray-600"
                              }`}
                            />
                          )}
                          {layout === "grid" && (
                            <Grid
                              className={`w-4 h-4 ${
                                selectedLayout === layout
                                  ? "text-indigo-600"
                                  : "text-gray-600"
                              }`}
                            />
                          )}
                          {/* {layout === "position" && (
                            <Move
                              className={`w-4 h-4 ${
                                selectedLayout === layout
                                  ? "text-indigo-600"
                                  : "text-gray-600"
                              }`}
                            />
                          )} */}
                          {layout.charAt(0).toUpperCase() + layout.slice(1)}
                        </div>
                      </button>
                    ))}
                  </div>

                  {/* Layout Preview Area with smoother transitions */}
                  <div className="bg-gray-100 p-6">
                    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm transition-all duration-300">
                      {/* Dynamic Layout Container */}
                      <div
                        className={`w-full ${layouts[selectedLayout].containerClass} transition-all duration-300`}
                      >
                        {layouts[selectedLayout].elements.map(
                          (element, index) => (
                            <div
                              key={index}
                              className={`${element.color} ${element.size} rounded border flex items-center justify-center shadow-sm transition-all duration-300`}
                            >
                              <span className="text-sm text-gray-700">
                                Item {index + 1}
                              </span>
                            </div>
                          )
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Code Output with syntax highlighting */}
                  <div className="bg-gray-50 p-4 border-t border-gray-200">
                    <div className="bg-white rounded-lg p-3 font-mono text-xs border border-gray-200">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-gray-400">
                          {"/* Generated CSS */"}
                        </span>
                        <div className="flex gap-1 text-xs">
                          <span className="bg-indigo-100 text-indigo-600 px-1.5 py-0.5 rounded">
                            {selectedLayout}.css
                          </span>
                        </div>
                      </div>
                      <span className="text-purple-600">.container</span>{" "}
                      <span className="text-gray-500">&#123;</span>
                      {layouts[selectedLayout].css
                        .split("\n")
                        .map((line, index) => {
                          const parts = line.includes(":")
                            ? line.split(":")
                            : [line, ""];
                          return (
                            <div key={index} className="pl-4">
                              {parts[1] ? (
                                <>
                                  <span className="text-blue-600">
                                    {parts[0]}:
                                  </span>
                                  <span className="text-green-600">
                                    {parts[1]};
                                  </span>
                                </>
                              ) : (
                                <span className="text-gray-500">
                                  {parts[0]}
                                </span>
                              )}
                            </div>
                          );
                        })}
                      <span className="text-gray-500">&#125;</span>
                    </div>
                  </div>

                  {/* Interactive message with improved call-to-action */}
                  <div className="bg-gray-50 p-3 border-t border-gray-200 flex items-center justify-between">
                    <div className="sm:flex items-center gap-2 hidden">
                      <Zap className="w-4 h-4 text-indigo-500" />
                      <span className="text-xs text-indigo-600 font-medium">
                        Click tabs to explore layout methods
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <button className="text-xs bg-indigo-600 text-white px-3 py-1 rounded hover:bg-indigo-700 transition-colors">
                        Copy Code
                      </button>
                      <button className="text-xs bg-gray-200 text-gray-700 px-3 py-1 rounded hover:bg-gray-300 transition-colors">
                        Open in Studio
                      </button>
                    </div>
                  </div>
                </div>

                {/* Decorative elements with animation */}
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-indigo-200 border border-indigo-300 rounded-xl -z-10 rotate-6 hover:rotate-3 transition-transform"></div>
                <div className="absolute -top-4 -left-4 w-16 h-16 bg-purple-200 border border-purple-300 rounded-xl -z-10 -rotate-6 hover:-rotate-3 transition-transform"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <HowItWorks />
      <Testimonials />
      <FAQ />
      <CTA/>
    </div>
  );
};

export default Home;
