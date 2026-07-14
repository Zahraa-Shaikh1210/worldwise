"use client";

import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
      className="fixed top-6 left-1/2 z-50 w-full max-w-7xl -translate-x-1/2 px-6"
    >
      <div className="flex items-center justify-between rounded-full border border-white/30 bg-white/70 px-8 py-4 shadow-2xl backdrop-blur-2xl">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-cyan-400 text-lg font-bold text-white shadow-lg">
            W
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900">
              WorldWise
            </h2>

            <p className="text-xs text-slate-500">
              Investigate Smarter
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="hidden items-center gap-10 text-sm font-medium text-slate-700 md:flex">
          <a href="#" className="transition hover:text-blue-600">
            Explore
          </a>

          <a href="#" className="transition hover:text-blue-600">
            Cases
          </a>

          <a href="#" className="transition hover:text-blue-600">
            AI
          </a>

          <a href="#" className="transition hover:text-blue-600">
            Community
          </a>
        </nav>

        {/* Button */}
        <button className="rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-7 py-3 font-semibold text-white shadow-lg transition hover:scale-105">
          Get Started
        </button>

      </div>
    </motion.header>
  );
}