"use client";

import { motion } from "framer-motion";

export default function HeroContent() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="relative z-10 max-w-3xl"
    >
      <p className="inline-block rounded-full border border-blue-200 bg-white/70 px-4 py-2 text-sm font-medium text-blue-700 backdrop-blur">
        🌍 AI-Powered Investigation Platform
      </p>

      <h1 className="mt-8 text-6xl md:text-7xl font-extrabold leading-tight text-slate-900">
        Discover
        <span className="block bg-gradient-to-r from-blue-700 via-indigo-500 to-cyan-500 bg-clip-text text-transparent">
          Truth Beyond Headlines
        </span>
      </h1>

      <p className="mt-8 text-xl text-slate-600 leading-9">
        Investigate global mysteries with evidence, timelines,
        AI analysis, satellite imagery and verified sources—
        all in one place.
      </p>

      <div className="mt-10 flex flex-wrap gap-5">
        <button className="rounded-xl bg-blue-700 px-8 py-4 text-lg font-semibold text-white shadow-xl transition hover:-translate-y-1 hover:bg-blue-800">
          Start Investigation
        </button>

        <button className="rounded-xl border border-slate-300 bg-white px-8 py-4 text-lg font-semibold text-slate-800 transition hover:bg-slate-100">
          Watch Demo
        </button>
      </div>
    </motion.div>
  );
}