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
  const [selectedLayout, setSelectedLayout] = useState<keyof typeof layouts>("flex");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    const t = setInterval(() => {
      setProgress((p) => { if (p >= 100) { clearInterval(t); return 100; } return p + 4; });
    }, 100);
    return () => clearInterval(t);
  }, []);

  const layouts = {
    flex: {
      containerClass: "flex justify-between items-center gap-4",
      elements: [
        { color: "bg-sky-100 dark:bg-sky-900/40 border-sky-200 dark:border-sky-800", size: "h-16 w-24" },
        { color: "bg-amber-100 dark:bg-amber-900/40 border-amber-200 dark:border-amber-800", size: "h-16 w-24" },
        { color: "bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700", size: "h-16 w-24" },
      ],
      css: `display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;`,
    },
    grid: {
      containerClass: "grid grid-cols-3 gap-4",
      elements: [
        { color: "bg-sky-100 dark:bg-sky-900/40 border-sky-200 dark:border-sky-800", size: "h-12" },
        { color: "bg-amber-100 dark:bg-amber-900/40 border-amber-200 dark:border-amber-800", size: "h-12" },
        { color: "bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700", size: "h-12 col-span-3" },
      ],
      css: `display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 1rem;`,
    },
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 overflow-hidden transition-colors">

      {/* ── Hero ──────────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden pb-20 pt-20 lg:pt-28 lg:pb-28">
        {/* Dot grid */}
        <div className="absolute inset-0 dot-grid" />

        {/* Corner glows */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-sky-400/20 dark:bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-amber-400/20 dark:bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-14">

            {/* Left — copy */}
            <div className={`w-full lg:w-1/2 space-y-6 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>

              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-sky-200 dark:border-sky-800 bg-sky-50 dark:bg-sky-950/50">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-pulse" />
                <span className="text-xs font-medium text-sky-700 dark:text-sky-300">Learn CSS Without The Frustration</span>
              </div>

              {/* Headline */}
              <h1 className="text-5xl md:text-6xl font-bold leading-tight tracking-tight">
                Master{" "}
                <span className="text-sky-500 dark:text-sky-400">CSS Layouts</span>{" "}
                Visually
              </h1>

              <p className="text-lg text-slate-600 dark:text-slate-400 max-w-lg leading-relaxed">
                An interactive platform to read, practice, and master modern CSS
                layouts — from a visual guide to hands-on challenges.
              </p>

              {/* Feature pills */}
              <div className="flex flex-wrap gap-3 text-sm">
                {[
                  "Learn by doing",
                  "Visual code generation",
                  "No login required",
                ].map((f) => (
                  <div key={f} className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400">
                    <CheckCircle className="w-4 h-4 text-sky-500 flex-shrink-0" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Link
                  href="/learning"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-semibold shadow-lg shadow-sky-500/25 transition-all hover:-translate-y-0.5 group"
                >
                  <BookOpen className="w-4 h-4" />
                  Start Learning
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/studio"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all hover:-translate-y-0.5"
                >
                  <Code className="w-4 h-4" />
                  Open Studio
                </Link>
              </div>

              {/* Social proof */}
              <div className="flex items-center gap-3 pt-2">
                <div className="flex -space-x-2.5">
                  {["JD", "KM", "RS", "+5"].map((initials, i) => (
                    <div key={initials}
                      className={`w-8 h-8 rounded-full border-2 border-white dark:border-slate-950 flex items-center justify-center text-[10px] font-bold text-white ${
                        ["bg-sky-500", "bg-amber-500", "bg-slate-500", "bg-slate-400 dark:bg-slate-600"][i]
                      }`}
                    >
                      {initials}
                    </div>
                  ))}
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Used by <span className="font-semibold text-slate-700 dark:text-slate-200">300+</span> developers
                </p>
              </div>
            </div>

            {/* Right — code preview */}
            <div className={`w-full lg:w-1/2 transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
              <div className="relative">
                {/* Card */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl shadow-slate-900/10 dark:shadow-black/40 border border-slate-200 dark:border-slate-800 overflow-hidden">

                  {/* Browser bar */}
                  <div className="flex items-center justify-between h-10 px-4 bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-400" />
                      <div className="w-3 h-3 rounded-full bg-amber-400" />
                      <div className="w-3 h-3 rounded-full bg-emerald-400" />
                    </div>
                    <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">CSS Master — Layout Studio</span>
                    <div className="w-20 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div className="h-full bg-sky-500 rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
                    </div>
                  </div>

                  {/* Tabs */}
                  <div className="flex px-4 pt-3 gap-1 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800">
                    {Object.keys(layouts).map((layout) => (
                      <button
                        key={layout}
                        onClick={() => setSelectedLayout(layout as keyof typeof layouts)}
                        className={`flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-t-lg transition-all ${
                          selectedLayout === layout
                            ? "bg-slate-100 dark:bg-slate-800 text-sky-600 dark:text-sky-400 border-t border-l border-r border-slate-200 dark:border-slate-700"
                            : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                        }`}
                      >
                        {layout === "flex" ? <StretchHorizontal size={12} /> : <Grid size={12} />}
                        {layout.charAt(0).toUpperCase() + layout.slice(1)}
                      </button>
                    ))}
                  </div>

                  {/* Preview area */}
                  <div className="p-5 bg-slate-50 dark:bg-slate-800/40">
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-5 shadow-sm">
                      <div className={`w-full ${layouts[selectedLayout].containerClass} transition-all duration-300`}>
                        {layouts[selectedLayout].elements.map((el, i) => (
                          <div key={i}
                            className={`${el.color} ${el.size} rounded-lg border flex items-center justify-center text-xs font-semibold text-slate-500 dark:text-slate-400 transition-all duration-300`}
                          >
                            {i + 1}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Code output */}
                  <div className="px-4 pb-4 bg-white dark:bg-slate-900">
                    <div className="bg-slate-950 rounded-xl p-4 font-mono text-xs">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-slate-500">{"/* generated CSS */"}</span>
                        <span className="text-sky-400 bg-sky-950/60 px-2 py-0.5 rounded-md text-[10px]">{selectedLayout}.css</span>
                      </div>
                      <span className="text-sky-400">.container</span>
                      <span className="text-slate-400"> {"{"}</span>
                      {layouts[selectedLayout].css.split("\n").map((line, i) => {
                        const [prop, val] = line.includes(":") ? line.split(":") : [line, ""];
                        return (
                          <div key={i} className="pl-4">
                            {val ? (
                              <><span className="text-amber-300">{prop}:</span><span className="text-emerald-400">{val};</span></>
                            ) : (
                              <span className="text-slate-500">{prop}</span>
                            )}
                          </div>
                        );
                      })}
                      <span className="text-slate-400">{"}"}</span>
                    </div>
                  </div>

                  {/* Footer bar */}
                  <div className="px-4 pb-4 flex items-center justify-between bg-white dark:bg-slate-900">
                    <div className="hidden sm:flex items-center gap-1.5 text-xs text-sky-600 dark:text-sky-400 font-medium">
                      <Zap size={12} className="fill-sky-500 text-sky-500" />
                      Click tabs to explore layouts
                    </div>
                    <div className="flex gap-2 ml-auto">
                      <button className="text-xs bg-sky-500 hover:bg-sky-600 text-white px-3 py-1.5 rounded-lg transition-colors font-medium">Copy Code</button>
                      <button className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-3 py-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">Open Studio</button>
                    </div>
                  </div>
                </div>

                {/* Decorative offset cards */}
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-sky-100 dark:bg-sky-900/30 border border-sky-200 dark:border-sky-800 rounded-xl -z-10 rotate-6" />
                <div className="absolute -top-4 -left-4 w-16 h-16 bg-amber-100 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-800 rounded-xl -z-10 -rotate-6" />
              </div>
            </div>

          </div>
        </div>
      </section>

      <HowItWorks />
      <Testimonials />
      <FAQ />
      <CTA />
    </div>
  );
};

export default Home;
