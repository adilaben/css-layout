import { FC } from "react";
import { Quote } from "lucide-react";

interface Testimonial {
  name: string;
  role: string;
  text: string;
  initials: string;
  gradient: string;
  bgColor: string;
  textColor: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Jamie Davis",
    role: "Frontend Developer",
    text: "Before CSS Master, I struggled with complex layouts. The interactive challenges helped me understand flexbox and grid concepts in a way documentation never could. Now I can build responsive layouts without guessing!",
    initials: "JD",
    gradient: "from-indigo-500 to-purple-500",
    bgColor: "bg-indigo-100",
    textColor: "text-indigo-600",
  },
  {
    name: "Sarah Lin",
    role: "UI Designer",
    text: "The visual studio is a game-changer. I can quickly design layouts by dragging elements around and get clean Tailwind code instantly. It's cut my development time in half and made my projects look more professional.",
    initials: "SL",
    gradient: "from-purple-500 to-pink-500",
    bgColor: "bg-purple-100",
    textColor: "text-purple-600",
  },
  {
    name: "Michael Rodriguez",
    role: "Web Development Instructor",
    text: "I use CSS Master to teach my web development students. The interactive challenges keep them engaged, and seeing their progress through the gamified learning has drastically improved retention of CSS concepts.",
    initials: "MR",
    gradient: "from-blue-500 to-indigo-500",
    bgColor: "bg-blue-100",
    textColor: "text-blue-600",
  },
];

const TestimonialCard: FC<Testimonial> = ({ name, role, text, initials, gradient, bgColor, textColor }) => (
  <div className="bg-white rounded-xl shadow-md p-6 relative">
    <div className={`absolute -top-3 -left-3 w-10 h-10 ${bgColor} rounded-full flex items-center justify-center shadow`}>
      <Quote className={`w-5 h-5 ${textColor}`} />
    </div>
    <div className="text-gray-700 italic mb-4">{`"${text}"`}</div>
    <div className="flex items-center">
      <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center text-white font-bold text-sm`}>
        {initials}
      </div>
      <div className="ml-3">
        <p className="font-medium text-gray-900">{name}</p>
        <p className="text-sm text-gray-500">{role}</p>
      </div>
    </div>
  </div>
);

const Testimonials: FC = () => {
  return (
    <section className="bg-gradient-to-r from-indigo-50 to-purple-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-sm font-medium text-indigo-600 uppercase tracking-wider">Success Stories</p>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">From Confused to Confident</h2>
          <div className="h-1 w-24 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mx-auto mt-4"></div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
