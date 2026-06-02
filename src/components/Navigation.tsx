"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Layout, Code, Menu, X, BookOpen } from "lucide-react";

const Navigation = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Track scroll position to change navbar appearance
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Initialize scrolled state on component mount based on current scroll position
  useEffect(() => {
    setScrolled(window.scrollY > 20);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-white text-gray-800 shadow-md py-2"
          : `bg-gradient-to-r ${
              pathname === "/learning"
                ? "from-indigo-600 to-indigo-500"
                : pathname === "/studio"
                ? "from-purple-700 to-purple-600"
                : "from-indigo-600 to-purple-600"
            } text-white py-4`
      }`}
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className={`text-2xl font-bold flex items-center gap-2 transition-colors ${
              scrolled ? "text-indigo-600" : "text-white"
            }`}
          >
            <div
              className={`p-1.5 rounded-lg transition-colors ${
                scrolled ? "bg-indigo-100" : "bg-white/20"
              }`}
            >
              <Layout className="w-6 h-6" />
            </div>
            <span>CSS Master</span>
          </Link>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden p-2 rounded-lg transition-colors ${
              scrolled
                ? "text-gray-600 hover:bg-gray-100"
                : "text-white hover:bg-white/10"
            }`}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            <Link
              href="/learning"
              className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
                pathname === "/learning"
                  ? scrolled
                    ? "bg-indigo-100 text-indigo-700 font-medium"
                    : "bg-white/20 text-white font-medium"
                  : scrolled
                  ? "text-gray-700 hover:bg-gray-100"
                  : "text-white hover:bg-white/20"
              }`}
            >
              <BookOpen className="w-5 h-5" />
              <span>Learning Mode</span>
            </Link>

            <Link
              href="/studio"
              className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
                pathname === "/studio"
                  ? scrolled
                    ? "bg-indigo-100 text-indigo-700 font-medium"
                    : "bg-white/20 text-white font-medium"
                  : scrolled
                  ? "text-gray-700 hover:bg-gray-100"
                  : "text-white hover:bg-white/20"
              }`}
            >
              <Code className="w-5 h-5" />
              <span>Layout Studio</span>
            </Link>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden mt-4 p-4 rounded-xl bg-white shadow-lg border border-gray-100 text-gray-800 animate-fadeIn">
            <div className="flex flex-col gap-1">
              <Link
                href="/learning"
                className={`p-3 rounded-lg flex items-center gap-3 transition-colors ${
                  pathname === "/learning"
                    ? "bg-indigo-100 text-indigo-700 font-medium"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
                onClick={() => setIsOpen(false)}
              >
                <div className="p-2 bg-indigo-100 rounded-lg">
                  <BookOpen className="w-5 h-5 text-indigo-600" />
                </div>
                <div>
                  <span className="font-medium">Learning Mode</span>
                  <p className="text-sm text-gray-500">
                    Test your CSS layout knowledge
                  </p>
                </div>
              </Link>

              <Link
                href="/studio"
                className={`p-3 rounded-lg flex items-center gap-3 transition-colors ${
                  pathname === "/studio"
                    ? "bg-indigo-100 text-indigo-700 font-medium"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
                onClick={() => setIsOpen(false)}
              >
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Code className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <span className="font-medium">Layout Studio</span>
                  <p className="text-sm text-gray-500">
                    Generate layout code by dragging items
                  </p>
                </div>
              </Link>
            </div>

            {/* <div className="mt-4 pt-4 border-t border-gray-200">
              <p className="text-sm font-medium text-gray-500 mb-2">
                Layout Types
              </p>
              <div className="grid grid-cols-3 gap-2">
                <Link
                  href="/learning/flexbox"
                  className="p-2 flex flex-col items-center gap-1 rounded-lg text-center hover:bg-indigo-50 transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  <StretchHorizontal className="w-5 h-5 text-indigo-500" />
                  <span className="text-xs font-medium">Flexbox</span>
                </Link>
                <Link
                  href="/learning/grid"
                  className="p-2 flex flex-col items-center gap-1 rounded-lg text-center hover:bg-indigo-50 transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  <Grid className="w-5 h-5 text-indigo-500" />
                  <span className="text-xs font-medium">Grid</span>
                </Link>
                <Link
                  href="/learning/position"
                  className="p-2 flex flex-col items-center gap-1 rounded-lg text-center hover:bg-indigo-50 transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  <Move className="w-5 h-5 text-indigo-500" />
                  <span className="text-xs font-medium">Position</span>
                </Link>
              </div>
            </div> */}
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navigation;
