import { FC } from "react";
import { Quote } from "lucide-react";

interface Testimonial {
  name: string;
  role: string;
  text: string;
  initials: string;
  avatarClass: string;
  quoteIconBg: string;
  quoteIconColor: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Jamie Davis",
    role: "Frontend Developer",
    text: "Before Layout Lab, I struggled with complex layouts. The interactive challenges helped me understand flexbox and grid in a way documentation never could. Now I build responsive layouts without guessing.",
    initials: "JD",
    avatarClass: "bg-gradient-to-br from-sky-400 to-cyan-500",
    quoteIconBg: "bg-sky-100 dark:bg-sky-900/50",
    quoteIconColor: "text-sky-600 dark:text-sky-400",
  },
  {
    name: "Sarah Lin",
    role: "UI Designer",
    text: "The visual studio is a game-changer. I design layouts by dragging elements and get clean Tailwind code instantly. It's cut my development time in half and made my projects look far more professional.",
    initials: "SL",
    avatarClass: "bg-gradient-to-br from-violet-500 to-purple-600",
    quoteIconBg: "bg-violet-100 dark:bg-violet-900/50",
    quoteIconColor: "text-violet-600 dark:text-violet-400",
  },
  {
    name: "Michael Rodriguez",
    role: "Web Development Instructor",
    text: "I use Layout Lab to teach my students. The interactive challenges keep them engaged, and the guided learning flow — read, then practice, then challenge — has drastically improved retention of CSS concepts.",
    initials: "MR",
    avatarClass: "bg-gradient-to-br from-amber-400 to-orange-500",
    quoteIconBg: "bg-amber-100 dark:bg-amber-900/50",
    quoteIconColor: "text-amber-600 dark:text-amber-400",
  },
];

const TestimonialCard: FC<Testimonial> = ({ name, role, text, initials, avatarClass, quoteIconBg, quoteIconColor }) => (
  <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 relative shadow-sm hover:shadow-md dark:hover:shadow-slate-900/60 transition-shadow">
    <div className={`absolute -top-3 -left-3 w-9 h-9 ${quoteIconBg} rounded-full flex items-center justify-center shadow-sm`}>
      <Quote size={15} className={quoteIconColor} />
    </div>
    <p className="text-sm text-slate-600 dark:text-slate-400 italic leading-relaxed mb-5">&ldquo;{text}&rdquo;</p>
    <div className="flex items-center gap-3">
      <div className={`w-10 h-10 rounded-full ${avatarClass} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
        {initials}
      </div>
      <div>
        <p className="text-sm font-semibold text-slate-900 dark:text-white">{name}</p>
        <p className="text-xs text-slate-500 dark:text-slate-400">{role}</p>
      </div>
    </div>
  </div>
);

const Testimonials: FC = () => (
  <section className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 transition-colors">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">

      <div className="text-center mb-12">
        <p className="text-xs font-semibold text-sky-600 dark:text-sky-400 uppercase tracking-widest mb-2">Success Stories</p>
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
          From Confused to Confident
        </h2>
        <div className="h-1 w-16 bg-sky-500 rounded-full mx-auto mt-4" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {testimonials.map((t, i) => <TestimonialCard key={i} {...t} />)}
      </div>

    </div>
  </section>
);

export default Testimonials;
