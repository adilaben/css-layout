"use client";

import { ArrowRight, Code, BookOpen } from "lucide-react";
import Link from "next/link";

interface FeatureProps {
  title: string;
  description: string;
  color: "blue" | "purple";
}

const FeatureItem: React.FC<FeatureProps> = ({ title, description, color }) => {
  const Circle = color === "blue" ? BlueCircle : PurpleCircle;
  return (
    <li className="flex items-start">
      <Circle />
      <div className="ml-3">
        <span className="font-medium text-gray-900">{title}</span>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
    </li>
  );
};

const BlueCircle: React.FC = () => (
  <div className="flex-shrink-0 w-5 h-5 rounded-full bg-indigo-100 flex items-center justify-center mt-1">
    <div className="w-2 h-2 bg-indigo-600 rounded-full"></div>
  </div>
);

const PurpleCircle: React.FC = () => (
  <div className="flex-shrink-0 w-5 h-5 rounded-full bg-purple-100 flex items-center justify-center mt-1">
    <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
  </div>
);

const CTA: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white to-indigo-50 py-16">
      <div className="absolute inset-0 overflow-hidden opacity-10">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-indigo-400 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 -left-24 w-80 h-80 bg-purple-400 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <p className="text-sm font-medium text-indigo-600 uppercase tracking-wider">
            Take the next step
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">
            Start Mastering CSS Today
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mx-auto mt-4"></div>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            Choose your path to beautiful, responsive layouts with confidence
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <CTACard
            title="Learning Mode"
            buttonText="Start Learning Now"
            buttonColor="bg-indigo-600 hover:bg-indigo-700"
            features={[
              {
                title: "Visual Learning Guide",
                description: "12 Flexbox + 12 Grid properties explained with interactive live demos",
                color: "blue",
              },
              {
                title: "Free-form Sandbox",
                description: "Experiment with every property — no scoring, no pressure",
                color: "blue",
              },
              {
                title: "30 Quiz Challenges",
                description: "Test yourself across Beginner, Intermediate, and Advanced levels",
                color: "blue",
              },
              {
                title: "Earn a Certificate",
                description: "Complete all levels to download a free certificate — no account needed.",
                color: "blue",
              },
            ]}
          />
          <CTACard
            title="Layout Studio"
            buttonText="Open Layout Studio"
            buttonColor="bg-purple-600 hover:bg-purple-700"
            features={[
              {
                title: "Drag & Drop Interface",
                description: "Design visually without coding",
                color: "purple",
              },
              {
                title: "Real-time Code Generation",
                description: "See code update as you design",
                color: "purple",
              },
              {
                title: "Multiple Export Formats",
                description: "Export to CSS, Tailwind in (HTML & JSX)",
                color: "purple",
              },
              {
                title: "Production-Ready Code",
                description: "Clean, optimized code",
                color: "purple",
              },
            ]}
          />
        </div>
      </div>
    </section>
  );
};

interface CTACardProps {
  title: string;
  buttonText: string;
  buttonColor: string;
  features: FeatureProps[];
}

const CTACard: React.FC<CTACardProps> = ({
  title,
  buttonText,
  buttonColor,
  features,
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden group hover:border-opacity-60 transition-all duration-300 transform hover:-translate-y-2">
      <div className="p-8">
        {title == "Learning Mode" && (
          <div className="w-16 h-16 mb-6 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300">
            <BookOpen className="w-8 h-8" />
          </div>
        )}

        {title == "Layout Studio" && (
          <div className="w-16 h-16 mb-6 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300">
            <Code className="w-8 h-8" />
          </div>
        )}

        <h3 className="text-2xl font-bold text-gray-900 mb-4">{title}</h3>
        <ul className="space-y-4 mb-8">
          {features.map((feature, index) => (
            <FeatureItem key={index} {...feature} />
          ))}
        </ul>

        <Link
          href={title == "Learning Mode" ? "/learning" : "/studio"}
          className={`w-full px-6 py-4 ${buttonColor} text-white font-medium rounded-xl transition-colors shadow-md inline-flex items-center justify-center group`}
        >
          <span>{buttonText}</span>
          <ArrowRight className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
};

export default CTA;
