import { FC } from "react";
import { Users, Sparkles, Globe } from "lucide-react";

interface Step {
  title: string;
  text: string;
  Icon: typeof Users;
  iconBg: string;
  iconColor: string;
}

const steps: Step[] = [
  {
    title: "Built for my team",
    text: "Layout Lab started as an internal tool to help my team get comfortable with Flexbox and Grid: read a property, see it live, then practise it.",
    Icon: Users,
    iconBg: "bg-sky-100 dark:bg-sky-900/50",
    iconColor: "text-sky-600 dark:text-sky-400",
  },
  {
    title: "Grown with AI",
    text: "Later, I used AI-assisted development to add more features, faster, while reviewing every change myself.",
    Icon: Sparkles,
    iconBg: "bg-violet-100 dark:bg-violet-900/50",
    iconColor: "text-violet-600 dark:text-violet-400",
  },
  {
    title: "Free for everyone",
    text: "Now it's public: no account, no paywall, and the code is open on GitHub.",
    Icon: Globe,
    iconBg: "bg-amber-100 dark:bg-amber-900/50",
    iconColor: "text-amber-600 dark:text-amber-400",
  },
];

const StepCard: FC<Step & { n: number }> = ({ n, title, text, Icon, iconBg, iconColor }) => (
  <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
    <div className="flex items-center gap-3 mb-4">
      <div className={`w-10 h-10 ${iconBg} rounded-xl flex items-center justify-center`}>
        <Icon size={18} className={iconColor} />
      </div>
      <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">0{n}</span>
    </div>
    <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-2">{title}</h3>
    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{text}</p>
  </div>
);

const Testimonials: FC = () => (
  <section className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 transition-colors">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">

      <div className="text-center mb-12">
        <p className="text-xs font-semibold text-sky-600 dark:text-sky-400 uppercase tracking-widest mb-2">Why I built it</p>
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
          Made for my team, now free for everyone
        </h2>
        <div className="h-1 w-16 bg-sky-500 rounded-full mx-auto mt-4" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {steps.map((s, i) => <StepCard key={s.title} n={i + 1} {...s} />)}
      </div>

      <p className="text-center text-sm text-slate-500 dark:text-slate-400 mt-10">
        — <a href="https://www.adilaben.com" className="font-semibold text-slate-700 dark:text-slate-200 hover:text-sky-600 dark:hover:text-sky-400">Aâdila Bendahou</a>, creator of Layout Lab
      </p>

    </div>
  </section>
);

export default Testimonials;
