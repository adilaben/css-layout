import { useState } from "react";
import {
  BookOpen,
  FlaskConical,
  Code2,
  FileBadge2,
  LayoutGrid,
  Settings,
  Code,
  Clipboard,
} from "lucide-react";

const HowItWorks = () => {
  const [activeTab, setActiveTab] = useState("learning");

  const tabs = [
    { id: "learning", label: "Learning Mode" },
    { id: "studio",   label: "Layout Studio"  },
  ];

  const learningSteps = [
    {
      icon: BookOpen,
      bg: "bg-amber-100 dark:bg-amber-900/30",
      color: "text-amber-600 dark:text-amber-400",
      badge: "bg-amber-500",
      title: "Read the Guide",
      text: "Study every Flexbox & Grid property with interactive live demos and code examples",
    },
    {
      icon: FlaskConical,
      bg: "bg-sky-100 dark:bg-sky-900/30",
      color: "text-sky-600 dark:text-sky-400",
      badge: "bg-sky-500",
      title: "Practice in Sandbox",
      text: "Experiment freely with CSS properties — no pressure, no scoring",
    },
    {
      icon: Code2,
      bg: "bg-violet-100 dark:bg-violet-900/30",
      color: "text-violet-600 dark:text-violet-400",
      badge: "bg-violet-500",
      title: "Take the Challenges",
      text: "Quiz yourself with 30 challenges across Beginner, Intermediate, and Advanced levels",
    },
    {
      icon: FileBadge2,
      bg: "bg-emerald-100 dark:bg-emerald-900/30",
      color: "text-emerald-600 dark:text-emerald-400",
      badge: "bg-emerald-500",
      title: "Earn a Certificate",
      text: "Complete all levels to download a free certificate — no account needed.",
    },
  ];

  const studioSteps = [
    {
      icon: LayoutGrid,
      bg: "bg-amber-100 dark:bg-amber-900/30",
      color: "text-amber-600 dark:text-amber-400",
      badge: "bg-amber-500",
      title: "Create Layout",
      text: "Drag and arrange elements visually on your canvas",
    },
    {
      icon: Settings,
      bg: "bg-sky-100 dark:bg-sky-900/30",
      color: "text-sky-600 dark:text-sky-400",
      badge: "bg-sky-500",
      title: "Adjust Properties",
      text: "Fine-tune spacing, alignment, and other CSS properties",
    },
    {
      icon: Code,
      bg: "bg-violet-100 dark:bg-violet-900/30",
      color: "text-violet-600 dark:text-violet-400",
      badge: "bg-violet-500",
      title: "See Code",
      text: "Watch the code generate in real-time as you design",
    },
    {
      icon: Clipboard,
      bg: "bg-emerald-100 dark:bg-emerald-900/30",
      color: "text-emerald-600 dark:text-emerald-400",
      badge: "bg-emerald-500",
      title: "Export Code",
      text: "Copy Tailwind or native CSS code for your project",
    },
  ];

  const steps = activeTab === "learning" ? learningSteps : studioSteps;

  return (
    <section className="bg-slate-50 dark:bg-slate-900/50 border-y border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">

        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-xs font-semibold text-sky-600 dark:text-sky-400 uppercase tracking-widest mb-2">
            Simple Process
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
            How CSS Master Works
          </h2>
          <div className="h-1 w-16 bg-sky-500 rounded-full mx-auto mt-4" />
          <p className="mt-4 text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            Choose your path: follow the guided learning flow or design visually with instant code generation.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1 bg-slate-200 dark:bg-slate-800 rounded-xl">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-2 text-sm font-medium rounded-lg transition-all ${
                  activeTab === tab.id
                    ? "bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 shadow-sm"
                    : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center group">
              <div className="relative inline-block mb-4">
                <div className={`w-16 h-16 ${step.bg} rounded-2xl flex items-center justify-center mx-auto transition-transform group-hover:-translate-y-1`}>
                  <step.icon className={`w-7 h-7 ${step.color}`} />
                </div>
                <div className={`absolute -top-1.5 -right-1.5 w-6 h-6 ${step.badge} rounded-full text-white text-xs font-bold flex items-center justify-center shadow-sm`}>
                  {index + 1}
                </div>
              </div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-1">{step.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{step.text}</p>
            </div>
          ))}
        </div>

        {/* Example preview */}
        <div className="mt-16 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800">
            <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300">
              {activeTab === "learning" ? "Challenge preview" : "Studio preview"}
            </h3>
            <span className="px-2.5 py-1 text-xs font-medium bg-sky-100 dark:bg-sky-900/40 text-sky-700 dark:text-sky-300 rounded-full">
              {activeTab === "learning" ? "Grid Challenge" : "Code Generation"}
            </span>
          </div>

          <div className="p-6">
            {activeTab === "learning" && (
              <div className="flex flex-col md:flex-row gap-6 items-center">
                <div className="w-full md:w-1/2">
                  <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 border-dashed">
                    <div className="grid grid-cols-3 gap-2 h-32">
                      <div className="bg-sky-200 dark:bg-sky-900/60 rounded-lg flex items-center justify-center text-sky-700 dark:text-sky-300 font-bold text-sm">1</div>
                      <div className="bg-sky-300 dark:bg-sky-800/80 rounded-lg flex items-center justify-center text-sky-800 dark:text-sky-200 font-bold text-sm">2</div>
                      <div className="bg-sky-400 dark:bg-sky-700 rounded-lg flex items-center justify-center text-white font-bold text-sm">3</div>
                      <div className="bg-amber-200 dark:bg-amber-900/60 rounded-lg flex items-center justify-center text-amber-700 dark:text-amber-300 font-bold text-sm">4</div>
                      <div className="bg-amber-300 dark:bg-amber-800/80 col-span-2 rounded-lg flex items-center justify-center text-amber-800 dark:text-amber-200 font-bold text-sm">5</div>
                    </div>
                  </div>
                </div>
                <div className="w-full md:w-1/2 space-y-2">
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Which CSS creates this layout?</p>
                  {[
                    { code: "grid-template-columns: repeat(3, 2fr);", correct: false },
                    { code: "grid-template-columns: 1fr 2fr 1fr;", correct: false },
                    { code: "grid-template-columns: repeat(3, 1fr);", correct: true },
                  ].map(({ code, correct }) => (
                    <div key={code}
                      className={`p-2.5 rounded-xl border flex items-center gap-2 ${
                        correct
                          ? "bg-sky-50 dark:bg-sky-950/30 border-sky-200 dark:border-sky-800"
                          : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700"
                      }`}
                    >
                      <input type="radio" readOnly checked={correct} className="accent-sky-500" />
                      <code className={`text-xs ${correct ? "text-sky-700 dark:text-sky-300 font-medium" : "text-slate-600 dark:text-slate-400"}`}>{code}</code>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "studio" && (
              <div className="flex flex-col md:flex-row gap-6 items-center">
                <div className="w-full md:w-1/2">
                  <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                    <div className="bg-white dark:bg-slate-900 p-3 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col gap-2">
                      <div className="w-full h-8 bg-sky-200 dark:bg-sky-900/60 rounded flex items-center justify-center text-sky-700 dark:text-sky-300 font-bold text-xs">1</div>
                      <div className="flex gap-2">
                        <div className="w-1/3 h-20 bg-amber-200 dark:bg-amber-900/60 rounded flex items-center justify-center text-amber-700 dark:text-amber-300 font-bold text-xs">2</div>
                        <div className="w-2/3 h-20 bg-slate-100 dark:bg-slate-800 rounded flex items-center justify-center text-slate-500 dark:text-slate-400 font-bold text-xs">3</div>
                      </div>
                      <div className="w-full h-8 bg-sky-200 dark:bg-sky-900/60 rounded flex items-center justify-center text-sky-700 dark:text-sky-300 font-bold text-xs">4</div>
                    </div>
                  </div>
                </div>
                <div className="w-full md:w-1/2">
                  <div className="bg-slate-950 rounded-xl p-4 font-mono text-xs text-slate-300 overflow-x-auto">
                    <pre>{`<div class="flex flex-col gap-2 p-3">
  <div class="h-8 bg-sky-200 rounded">1</div>
  <div class="flex gap-2">
    <div class="w-1/3 h-20 bg-amber-200">2</div>
    <div class="w-2/3 h-20 bg-slate-100">3</div>
  </div>
  <div class="h-8 bg-sky-200 rounded">4</div>
</div>`}</pre>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
