"use client";

import { ArrowRight, Code, BookOpen } from "lucide-react";
import Link from "next/link";

interface FeatureProps {
  title: string;
  description: string;
  accent: "sky" | "violet";
}

const dot = {
  sky:    "bg-sky-500",
  violet: "bg-violet-500",
};

const dotOuter = {
  sky:    "bg-sky-100 dark:bg-sky-900/40",
  violet: "bg-violet-100 dark:bg-violet-900/40",
};

const FeatureItem: React.FC<FeatureProps> = ({ title, description, accent }) => (
  <li className="flex items-start gap-3">
    <div className={`flex-shrink-0 w-5 h-5 rounded-full ${dotOuter[accent]} flex items-center justify-center mt-0.5`}>
      <div className={`w-2 h-2 ${dot[accent]} rounded-full`} />
    </div>
    <div>
      <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{title}</p>
      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">{description}</p>
    </div>
  </li>
);

interface CardProps {
  title: string;
  href: string;
  buttonLabel: string;
  buttonClass: string;
  icon: React.ReactNode;
  iconBg: string;
  features: FeatureProps[];
}

const CTACard: React.FC<CardProps> = ({ title, href, buttonLabel, buttonClass, icon, iconBg, features }) => (
  <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md dark:hover:shadow-slate-900/60 transition-all duration-300 hover:-translate-y-1 overflow-hidden flex flex-col">
    <div className="p-8 flex-1">
      <div className={`w-14 h-14 mb-6 ${iconBg} rounded-2xl flex items-center justify-center shadow-sm`}>
        {icon}
      </div>
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-5">{title}</h3>
      <ul className="space-y-3.5">
        {features.map((f) => <FeatureItem key={f.title} {...f} />)}
      </ul>
    </div>
    <div className="px-8 pb-8">
      <Link
        href={href}
        className={`w-full px-5 py-3.5 ${buttonClass} text-white font-semibold rounded-xl transition-all shadow-sm hover:shadow-md inline-flex items-center justify-center gap-2 group`}
      >
        {buttonLabel}
        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
      </Link>
    </div>
  </div>
);

const CTA: React.FC = () => (
  <section className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 py-20 transition-colors">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

      <div className="text-center mb-12">
        <p className="text-xs font-semibold text-sky-600 dark:text-sky-400 uppercase tracking-widest mb-2">Take the next step</p>
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
          Start Mastering CSS Today
        </h2>
        <div className="h-1 w-16 bg-sky-500 rounded-full mx-auto mt-4" />
        <p className="mt-4 text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
          Choose your path to beautiful, responsive layouts with confidence.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        <CTACard
          title="Learning Mode"
          href="/learning"
          buttonLabel="Start Learning Now"
          buttonClass="bg-sky-500 hover:bg-sky-600"
          iconBg="bg-sky-100 dark:bg-sky-900/40"
          icon={<BookOpen className="w-7 h-7 text-sky-600 dark:text-sky-400" />}
          features={[
            { title: "Visual Learning Guide", description: "12 Flexbox + 12 Grid properties with interactive live demos", accent: "sky" },
            { title: "Free-form Sandbox", description: "Experiment with every property — no scoring, no pressure", accent: "sky" },
            { title: "30 Quiz Challenges", description: "Beginner, Intermediate, and Advanced levels", accent: "sky" },
            { title: "Earn a Certificate", description: "Complete all levels to download a free certificate — no account needed.", accent: "sky" },
          ]}
        />
        <CTACard
          title="Layout Studio"
          href="/studio"
          buttonLabel="Open Layout Studio"
          buttonClass="bg-violet-600 hover:bg-violet-700"
          iconBg="bg-violet-100 dark:bg-violet-900/40"
          icon={<Code className="w-7 h-7 text-violet-600 dark:text-violet-400" />}
          features={[
            { title: "Drag & Drop Interface", description: "Design visually without writing any code", accent: "violet" },
            { title: "Real-time Code Generation", description: "Watch code update as you drag and adjust", accent: "violet" },
            { title: "Multiple Export Formats", description: "Tailwind CSS, native CSS — HTML & JSX variants", accent: "violet" },
            { title: "Production-Ready Code", description: "Clean, optimized output you can paste directly", accent: "violet" },
          ]}
        />
      </div>
    </div>
  </section>
);

export default CTA;
