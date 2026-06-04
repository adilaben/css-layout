"use client";

import { ChevronDown, ChevronUp, MessageCircle } from "lucide-react";
import { useState } from "react";

interface FaqItem { id: string; question: string; answer: string; }
interface FaqCategory { key: string; label: string; }

const faqData: Record<string, FaqItem[]> = {
  general: [
    { id: "faq1", question: "What is Layout Lab and how does it work?", answer: "Layout Lab is a free interactive platform to learn and master CSS layouts through a guided reading experience, hands-on sandbox, visual challenges, and a drag-and-drop Layout Studio. No account required." },
    { id: "faq2", question: "Is Layout Lab suitable for beginners?", answer: "Absolutely. Start with the Learn tab to read every property explained with live demos, then practice in the Sandbox, then test yourself with the challenges. Beginners and experienced developers both benefit." },
    { id: "faq3", question: "Do I need to create an account?", answer: "No account is needed. Layout Lab is completely free with no login required. Your challenge progress is saved automatically in your browser's localStorage." },
    { id: "faq4", question: "Which browsers are supported?", answer: "Layout Lab works best in modern browsers — Chrome, Firefox, Safari, and Edge. We recommend using the latest version for the best experience." },
  ],
  learning: [
    { id: "learning1", question: "What does the Learn tab cover?", answer: "The Learn tab is a comprehensive visual reference: 12 Flexbox sections and 12 CSS Grid sections. Each property is explained with text, an interactive live demo where you click values to see them applied, static value comparison cards, and a copy-ready code example." },
    { id: "learning2", question: "How do the challenges work?", answer: "Each challenge presents a CSS layout visually and asks you to pick the correct property value. You get instant feedback, a streak counter, and a full explanation after answering. 30 challenges across Beginner, Intermediate, and Advanced levels." },
    { id: "learning3", question: "Can I track my progress?", answer: "Yes. Progress is saved to localStorage automatically. The level select screen shows your best score and attempt count for each level. Complete all 6 levels to unlock a downloadable certificate — no account required." },
  ],
  studio: [
    { id: "studio1", question: "What is Layout Studio?", answer: "Layout Studio is a visual design canvas. Drag and arrange items, adjust flex or grid properties, and watch production-ready code generate in real time. Export to Tailwind CSS, native CSS, or JSX." },
    { id: "studio2", question: "What code formats can I export?", answer: "Tailwind CSS, native CSS with a <style> block, and HTML/JSX. Select the format from the format buttons and copy individual snippets or all code at once." },
    { id: "studio3", question: "Can I save my designs?", answer: "Designs are currently not persisted between sessions. Export your code before closing. Local persistence (redux-persist) is on the roadmap." },
    { id: "studio4", question: "Is the generated code production-ready?", answer: "Yes. The generator outputs clean, idiomatic code — real Tailwind utility classes or readable CSS properties. No inline hacks or placeholder values." },
  ],
};

const faqCategories: FaqCategory[] = [
  { key: "general",  label: "General"       },
  { key: "learning", label: "Learning Mode"  },
  { key: "studio",   label: "Layout Studio"  },
];

const FAQ: React.FC = () => {
  const [activeTab, setActiveTab] = useState("general");
  const [open, setOpen]           = useState<string | null>(null);

  return (
    <section className="bg-slate-50 dark:bg-slate-900/40 border-y border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">

        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-xs font-semibold text-sky-600 dark:text-sky-400 uppercase tracking-widest mb-2">Got Questions?</p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
            Frequently Asked Questions
          </h2>
          <div className="h-1 w-16 bg-sky-500 rounded-full mx-auto mt-4" />
          <p className="mt-4 text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
            Find answers to common questions about Layout Lab.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1 bg-slate-200 dark:bg-slate-800 rounded-xl">
            {faqCategories.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => { setActiveTab(key); setOpen(null); }}
                className={`px-5 py-2 text-sm font-medium rounded-lg transition-all ${
                  activeTab === key
                    ? "bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 shadow-sm"
                    : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Accordion */}
        <div className="max-w-3xl mx-auto space-y-2">
          {faqData[activeTab].map(({ id, question, answer }) => (
            <div
              key={id}
              className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden"
            >
              <button
                className="w-full px-5 py-4 text-left flex justify-between items-center gap-4 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
                onClick={() => setOpen(open === id ? null : id)}
              >
                <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">{question}</span>
                {open === id
                  ? <ChevronUp size={16} className="flex-shrink-0 text-sky-500" />
                  : <ChevronDown size={16} className="flex-shrink-0 text-slate-400 dark:text-slate-500" />
                }
              </button>
              {open === id && (
                <div className="px-5 pb-5 border-t border-slate-100 dark:border-slate-800">
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed pt-3">{answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Help CTA */}
        <div className="mt-12 max-w-3xl mx-auto bg-sky-50 dark:bg-sky-950/20 border border-sky-100 dark:border-sky-900/50 rounded-2xl p-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-5">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Still have questions?</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">We&apos;re happy to help with anything else.</p>
            </div>
            <button className="flex-shrink-0 inline-flex items-center gap-2 px-5 py-2.5 bg-sky-500 hover:bg-sky-600 text-white font-semibold rounded-xl transition-colors shadow-sm">
              <MessageCircle size={16} />
              Contact Support
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default FAQ;
