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
    { id: "learning", label: "Learning Mode", color: "indigo" },
    { id: "studio", label: "Layout Studio", color: "purple" },
  ];

  const learningSteps = [
    {
      icon: BookOpen,
      bgColor: "bg-amber-100",
      textColor: "text-amber-600",
      numberBgColor: "bg-amber-500",
      title: "Read the Guide",
      text: "Study every Flexbox & Grid property with interactive live demos and code examples",
    },
    {
      icon: FlaskConical,
      bgColor: "bg-indigo-100",
      textColor: "text-indigo-600",
      numberBgColor: "bg-indigo-500",
      title: "Practice in Sandbox",
      text: "Experiment freely with CSS properties — no pressure, no scoring",
    },
    {
      icon: Code2,
      bgColor: "bg-purple-100",
      textColor: "text-purple-600",
      numberBgColor: "bg-purple-500",
      title: "Take the Challenges",
      text: "Quiz yourself with 30 challenges across Beginner, Intermediate, and Advanced levels",
    },
    {
      icon: FileBadge2,
      bgColor: "bg-green-100",
      textColor: "text-green-600",
      numberBgColor: "bg-green-500",
      title: "Earn a Certificate",
      text: "Complete all levels to download a free certificate — no account needed.",
    },
  ];

  const studioSteps = [
    {
      icon: LayoutGrid,
      color: "blue",
      bgColor: "bg-amber-100",
      textColor: "text-amber-600",
      numberBgColor: "bg-amber-500",
      title: "Create Layout",
      text: "Drag and arrange elements visually on your canvas",
    },
    {
      icon: Settings,
      color: "purple",
      bgColor: "bg-indigo-100",
      textColor: "text-indigo-600",
      numberBgColor: "bg-indigo-500",
      title: "Adjust Properties",
      text: "Fine-tune spacing, alignment, and other CSS properties",
    },
    {
      icon: Code,
      color: "indigo",
      bgColor: "bg-purple-100",
      textColor: "text-purple-600",
      numberBgColor: "bg-purple-500",
      title: "See Code",
      text: "Watch the code generate in real-time as you design",
    },
    {
      icon: Clipboard,
      color: "green",
      bgColor: "bg-green-100",
      textColor: "text-green-600",
      numberBgColor: "bg-green-500",
      title: "Export Code",
      text: "Copy Tailwind, or native CSS code for your project",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <p className="text-sm font-medium text-indigo-600 uppercase tracking-wider">
          Simple Process
        </p>
        <h2 className="text-3xl md:text-4xl font-bold mt-2">
          How CSS Master Works
        </h2>
        <div className="h-1 w-24 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mx-auto mt-4"></div>
        <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
          Choose your path: practice through challenges or design visually with
          instant code generation.
        </p>
      </div>

      {/* Tabs */}
      <div className="max-w-3xl mx-auto mb-10">
        <div className="flex justify-center">
          <div className="inline-flex p-1 bg-gray-100 rounded-lg">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={`px-6 py-2 font-medium transition-all ${
                  activeTab === tab.id
                    ? "bg-white shadow-sm rounded-md text-" + tab.color + "-600"
                    : "text-gray-500 hover:text-gray-700"
                }`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Learning Mode Process */}
      <div className="grid md:grid-cols-4 gap-8">
        {(activeTab === "learning" ? learningSteps : studioSteps).map(
          (step, index) => (
            <div key={index} className="text-center">
              <div className="relative inline-block">
                <div
                  className={`w-16 h-16 ${step.bgColor} rounded-full flex items-center justify-center mx-auto mb-4`}
                >
                  <step.icon className={`w-8 h-8 ${step.textColor}`} />
                </div>
                <div
                  className={`absolute top-0 right-0 w-6 h-6 ${step.numberBgColor} bg-${step.numberBgColor}-500 rounded-full text-white flex items-center justify-center text-sm font-bold`}
                >
                  {index + 1}
                </div>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {step.title}
              </h3>
              <p className="text-gray-600">{step.text}</p>
            </div>
          )
        )}
      </div>

      {/* Example Preview */}
      <div className="mt-16 mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-gray-700">
              {activeTab === "learning"
                ? "Learning Mode Example"
                : "Layout Studio Example"}
            </h3>
            <div className="px-3 py-1 text-xs bg-indigo-100 text-indigo-700 rounded-full font-medium">
              {activeTab === "learning" ? "Grid Challenge" : "Code Generation"}
            </div>
          </div>
        </div>

        <div className="p-6">
          {activeTab === "learning" && (
            <div className="flex flex-col md:flex-row gap-6 items-center">
              <div className="w-full md:w-1/2">
                <div className="p-4 bg-gray-100 rounded-lg border-2 border-dashed border-gray-300">
                  <div className="grid grid-cols-3 gap-2 h-32">
                    <div className="bg-indigo-200 rounded flex items-center justify-center text-indigo-700 font-medium">
                      1
                    </div>
                    <div className="bg-indigo-300 rounded flex items-center justify-center text-indigo-800 font-medium">
                      2
                    </div>
                    <div className="bg-indigo-400 rounded flex items-center justify-center text-white font-medium">
                      3
                    </div>
                    <div className="bg-purple-200 rounded flex items-center justify-center text-purple-700 font-medium">
                      4
                    </div>
                    <div className="bg-purple-300 col-span-2 rounded flex items-center justify-center text-purple-800 font-medium">
                      5
                    </div>
                  </div>
                </div>
              </div>

              <div className="w-full md:w-1/2">
                <p className="text-gray-700 mb-3 font-medium" id="grid">
                  Create this grid layout:
                </p>
                <div className="space-y-2">
                  <div className="p-2 bg-gray-50 border border-gray-200 rounded-md">
                    <div className="flex items-center">
                      <input
                        type="radio"
                        id="option1"
                        name="grid"
                        className="mr-2"
                        aria-labelledby="grid option1"
                        readOnly
                      />
                      <code className="text-sm text-gray-800">
                        grid-template-columns: repeat(3, 2fr);
                      </code>
                    </div>
                  </div>
                  <div className="p-2 bg-gray-50 border border-gray-200 rounded-md">
                    <div className="flex items-center">
                      <input
                        type="radio"
                        id="option2"
                        name="grid"
                        className="mr-2"
                        aria-labelledby="grid option2"
                        readOnly
                      />
                      <code className="text-sm text-gray-800">
                        grid-template-columns: 1fr 2fr 1fr;
                      </code>
                    </div>
                  </div>
                  <div className="p-2 bg-indigo-50 border border-indigo-200 rounded-md">
                    <div className="flex items-center">
                      <input
                        type="radio"
                        id="option3"
                        name="grid"
                        className="mr-2"
                        checked
                        aria-labelledby="grid option3"
                        readOnly
                      />
                      <code className="text-sm text-indigo-800">
                        grid-template-columns: repeat(3, 1fr);
                      </code>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "studio" && (
            <div className="flex flex-col md:flex-row gap-6 items-center">
              <div className="w-full md:w-1/2">
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                  <div className="bg-white p-3 rounded border border-gray-200 shadow-sm">
                    <div className="flex flex-col gap-2">
                      <div className="w-full h-8 bg-indigo-200 rounded flex items-center justify-center text-indigo-700 font-medium">
                        1
                      </div>
                      <div className="flex gap-2">
                        <div className="w-1/3 h-20 bg-purple-200 rounded flex items-center justify-center text-indigo-700 font-medium">
                          2
                        </div>
                        <div className="w-2/3 h-20 bg-blue-100 rounded flex items-center justify-center text-indigo-700 font-medium">
                          3
                        </div>
                      </div>
                      <div className="w-full h-8 bg-indigo-200 rounded flex items-center justify-center text-indigo-700 font-medium">
                        4
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="w-full md:w-1/2">
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                  <div className="flex mb-3">
                    <div className="px-2 py-1 rounded-t-md bg-indigo-100 text-indigo-700 text-xs font-medium border border-indigo-200 border-b-0">
                      Tailwind CSS
                    </div>
                    {/* <div className="px-2 py-1 rounded-t-md bg-gray-100 text-gray-500 text-xs font-medium border border-gray-200 border-b-0 ml-1">
                      Bootstrap
                    </div> */}
                    <div className="px-2 py-1 rounded-t-md bg-gray-100 text-gray-500 text-xs font-medium border border-gray-200 border-b-0 ml-1">
                      CSS
                    </div>
                  </div>

                  <div className="bg-gray-800 rounded-md p-3 font-mono text-xs text-gray-200 overflow-x-auto">
                    <pre>{`<div class="flex flex-col gap-2 p-3 bg-white rounded border border-gray-200 shadow-sm">
  <div class="w-full h-8 bg-indigo-200 rounded">1</div>
  <div class="flex gap-2">
    <div class="w-1/3 h-20 bg-purple-200 rounded">2</div>
    <div class="w-2/3 h-20 bg-blue-100 rounded">3</div>
  </div>
  <div class="w-full h-8 bg-indigo-200 rounded">4</div>
</div>`}</pre>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
