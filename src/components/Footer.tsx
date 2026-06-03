"use client";

import Link from "next/link";
import { Github, Twitter, Linkedin, Heart } from "lucide-react";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="w-full border-t border-gray-200 py-4 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Logo and copyright */}
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="font-bold text-sm bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600"
            >
              Layout Lab
            </Link>
            <div className="text-sm text-gray-600">
              © {currentYear} All rights reserved.
            </div>
          </div>

          {/* Center section with made with love */}
          <div className="flex items-center gap-2 order-first md:order-none text-sm">
            <span className="text-gray-600">Made with</span>
            <Heart className="w-4 h-4 text-pink-500 fill-pink-500 animate-pulse" />
            <span className="text-gray-600">by</span>
            <Link
              href="https://adilaben.com"
              className="font-medium text-indigo-600 hover:text-purple-600 transition-colors"
            >
              adilaben
            </Link>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-4">
            <Link
              href="https://github.com/adilaben"
              className="p-2 rounded-full bg-white border border-gray-200 text-gray-600 hover:text-indigo-600 hover:border-indigo-300 hover:shadow-md transition-all"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </Link>
            <Link
              href="https://twitter.com/adiladev"
              className="p-2 rounded-full bg-white border border-gray-200 text-gray-600 hover:text-indigo-600 hover:border-indigo-300 hover:shadow-md transition-all"
              aria-label="Twitter"
            >
              <Twitter className="w-5 h-5" />
            </Link>
            <Link
              href="https://linkedin.com/in/aadila-bendahou"
              className="p-2 rounded-full bg-white border border-gray-200 text-gray-600 hover:text-indigo-600 hover:border-indigo-300 hover:shadow-md transition-all"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Background decorative elements */}
      <div className="relative overflow-hidden">
        <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-purple-200 rounded-full opacity-20 blur-2xl"></div>
        <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-indigo-200 rounded-full opacity-20 blur-2xl"></div>
      </div>
    </footer>
  );
};

export default Footer;
