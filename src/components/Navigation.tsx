"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Code, Menu, X, Sun, Moon, Layers } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";

const Navigation = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 8);
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navLink = (href: string, icon: React.ReactNode, label: string) => {
    const active = pathname === href;
    return (
      <Link
        href={href}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
          active
            ? "bg-sky-500/10 text-sky-600 dark:text-sky-400"
            : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800"
        }`}
      >
        {icon}
        {label}
      </Link>
    );
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 ${
        scrolled
          ? "bg-white/90 dark:bg-slate-950/90 backdrop-blur-md shadow-sm shadow-slate-200/50 dark:shadow-slate-900/50 border-b border-slate-200 dark:border-slate-800"
          : "bg-white/70 dark:bg-slate-950/70 backdrop-blur-sm border-b border-slate-200/50 dark:border-slate-800/50"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group" aria-label="Layout Lab home">
          <div className="w-7 h-7 rounded-lg bg-sky-500 flex items-center justify-center shadow-sm group-hover:bg-sky-600 transition-colors">
            <Layers className="w-4 h-4 text-white" strokeWidth={2.5} />
          </div>
          <span className="font-bold text-slate-900 dark:text-white tracking-tight">
            Layout<span className="text-sky-500"> Lab</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLink("/learning", <BookOpen size={15} />, "Learn")}
          {navLink("/studio",   <Code size={15} />,     "Studio")}

          {/* Dark mode toggle */}
          <button
            onClick={toggle}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="ml-2 p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>

        {/* Mobile controls */}
        <div className="md:hidden flex items-center gap-1">
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            className="p-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      {isOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 animate-fadeIn">
          <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col gap-1">
            <Link
              href="/learning"
              onClick={() => setIsOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors ${
                pathname === "/learning"
                  ? "bg-sky-50 dark:bg-sky-950/30 text-sky-600 dark:text-sky-400"
                  : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900"
              }`}
            >
              <div className={`p-1.5 rounded-lg ${pathname === "/learning" ? "bg-sky-100 dark:bg-sky-900/50" : "bg-slate-100 dark:bg-slate-800"}`}>
                <BookOpen size={16} className={pathname === "/learning" ? "text-sky-600 dark:text-sky-400" : "text-slate-500 dark:text-slate-400"} />
              </div>
              <div>
                <p className="font-medium text-sm">Learning Mode</p>
                <p className="text-xs text-slate-500 dark:text-slate-500">Guides, sandbox & challenges</p>
              </div>
            </Link>

            <Link
              href="/studio"
              onClick={() => setIsOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors ${
                pathname === "/studio"
                  ? "bg-sky-50 dark:bg-sky-950/30 text-sky-600 dark:text-sky-400"
                  : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900"
              }`}
            >
              <div className={`p-1.5 rounded-lg ${pathname === "/studio" ? "bg-sky-100 dark:bg-sky-900/50" : "bg-slate-100 dark:bg-slate-800"}`}>
                <Code size={16} className={pathname === "/studio" ? "text-sky-600 dark:text-sky-400" : "text-slate-500 dark:text-slate-400"} />
              </div>
              <div>
                <p className="font-medium text-sm">Layout Studio</p>
                <p className="text-xs text-slate-500 dark:text-slate-500">Build layouts, export code</p>
              </div>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navigation;
