"use client";

import { ChevronDown, ChevronUp, MessageCircle } from "lucide-react";
import { useState } from "react";

// Define types for FAQ items and categories
interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

interface FaqCategory {
  key: string;
  label: string;
  colorClass: string;
}

// FAQ Data
const faqData: Record<string, FaqItem[]> = {
  general: [
    {
      id: "faq1",
      question: "What is Layout Lab and how does it work?",
      answer:
        "Layout Lab is a free interactive platform designed to help you master CSS Flexbox & Grid through fun challenges and a visual studio. You can choose between Learning Mode to test your skills with interactive exercises or Layout Studio to visually design and instantly generate code.",
    },
    {
      id: "faq2",
      question: "Is Layout Lab suitable for beginners?",
      answer:
        "Absolutely! Layout Lab is designed for users of all skill levels. Beginners can start with fundamental Flexbox & Grid concepts and progress at their own pace, while advanced users can challenge themselves with complex layouts.",
    },
    {
      id: "faq3",
      question: "Do I need to create an account to use Layout Lab?",
      answer:
        "No account is needed! Layout Lab is completely free to use with no login required. Simply visit the website and start learning or designing immediately.",
    },
    {
      id: "faq4",
      question: "Which browsers are supported?",
      answer:
        "Layout Lab works best in modern browsers like Chrome, Firefox, Safari, and Edge. For the optimal experience, we recommend using the latest version of your preferred browser.",
    },
  ],
  learning: [
    {
      id: "learning1",
      question: "What can I learn in Learning Mode?",
      answer:
        "Learning Mode offers interactive challenges for mastering CSS layout concepts including Flexbox and Grid. Each concept features multiple difficulty levels with practical exercises that test your understanding through fun, game-like quizzes.",
    },
    {
      id: "learning2",
      question: "How do the challenges work?",
      answer:
        "Each challenge presents you with a layout goal and asks you to choose or write the correct CSS properties to achieve it. You'll get immediate feedback on your answers, and can see the visual result of your code in real-time. Challenges progress from basic concepts to more complex layouts.",
    },
    {
      id: "learning3",
      question: "Can I track my progress in Learning Mode?",
      answer:
        "Yes! You can see your progress within each concept area, including which challenges you've completed and your scores. The app uses local storage to remember your progress between sessions, so you can pick up where you left off even without an account.",
    },
  ],
  studio: [
    {
      id: "studio1",
      question: "What is Layout Studio mode?",
      answer:
        "Layout Studio is a visual design environment that lets you create layouts by dragging and arranging elements on a canvas. As you design, the app generates clean, optimized code in real-time that you can copy and use in your projects.",
    },
    {
      id: "studio2",
      question: "What code formats can I export?",
      answer:
        "Layout Studio generates code in multiple formats to fit your project needs: Tailwind CSS, native CSS, as well as HTML and JSX. Simply select your preferred format from the export options and copy the generated code to your clipboard.",
    },
    {
      id: "studio3",
      question: "Can I save my designs in Layout Studio?",
      answer:
        "Currently, designs in Layout Studio are temporary and not saved between sessions. We recommend exporting your code before closing the browser. We're planning to add local storage functionality in the future to allow saving designs without requiring an account.",
    },
    {
      id: "studio4",
      question: "Is the generated code production-ready?",
      answer:
        "Yes! We generate clean, optimized code that follows best practices. The code is minified by default for production use, but you can also view an expanded, commented version to better understand how it works. All generated code is fully responsive and cross-browser compatible.",
    },
  ],
};

// FAQ Categories
const faqCategories: FaqCategory[] = [
  { key: "general", label: "General", colorClass: "text-indigo-600" },
  { key: "learning", label: "Learning Mode", colorClass: "text-purple-600" },
  { key: "studio", label: "Layout Studio", colorClass: "text-blue-600" },
];

const FAQ: React.FC = () => {
  const [activeFaqTab, setActiveFaqTab] = useState<string>("general");
  const [openFaq, setOpenFaq] = useState<string | null>(null);

  const toggleFaq = (faqId: string) => {
    setOpenFaq((prev) => (prev === faqId ? null : faqId));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Section Header */}
      <div className="text-center mb-12">
        <p className="text-sm font-medium text-indigo-600 uppercase tracking-wider">
          Got Questions?
        </p>
        <h2 className="text-3xl md:text-4xl font-bold mt-2">
          Frequently Asked Questions
        </h2>
        <div className="h-1 w-24 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mx-auto mt-4"></div>
        <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
          Find answers to common questions about Layout Lab
        </p>
      </div>

      {/* FAQ Categories */}
      <div className="max-w-3xl mx-auto mb-10">
        <div className="flex justify-center">
          <div className="inline-flex p-1 bg-gray-100 rounded-lg">
            {faqCategories.map(({ key, label, colorClass }) => (
              <button
                key={key}
                className={`px-6 py-2 font-medium transition-all ${
                  activeFaqTab === key
                    ? `bg-white shadow-sm rounded-md ${colorClass}`
                    : "text-gray-500 hover:text-gray-700"
                }`}
                onClick={() => setActiveFaqTab(key)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ Accordion */}
      <div className="max-w-3xl mx-auto space-y-4">
        {faqData[activeFaqTab].map(({ id, question, answer }) => (
          <div
            key={id}
            className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
          >
            <button
              className="w-full px-6 py-4 text-left flex justify-between items-center focus:outline-none"
              onClick={() => toggleFaq(id)}
            >
              <h3 className="text-lg font-medium text-gray-900">{question}</h3>
              {openFaq === id ? (
                <ChevronUp className="w-5 h-5 text-gray-500" />
              ) : (
                <ChevronDown className="w-5 h-5 text-gray-500" />
              )}
            </button>
            {openFaq === id && (
              <div className="px-6 pb-4">
                <p className="text-gray-600">{answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Help Center CTA */}
      <div className="mt-12 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 max-w-3xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold text-gray-900">
              Still have questions?
            </h3>
            <p className="text-gray-600 mt-2">
              We&apos;re happy to help with any other questions you might have.
            </p>
          </div>
          <div>
            <button className="px-5 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors shadow-sm inline-flex items-center">
              <MessageCircle className="w-5 h-5 mr-2" />
              Contact Support
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
