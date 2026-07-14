"use client";

import { motion } from "framer-motion";

export default function FloatingCards() {
  return (
    <div className="relative hidden h-[620px] w-[520px] lg:block">

      {/* Glowing Orb */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          y: [0, -20, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
        }}
        className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 blur-sm shadow-[0_0_80px_rgba(59,130,246,.45)]"
      />

      {/* Card 1 */}
      <motion.div
        animate={{
          y: [0, -18, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
        }}
        className="absolute right-0 top-10 w-72 rounded-3xl border border-white/40 bg-white/70 p-6 shadow-2xl backdrop-blur-xl"
      >
        <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
          LIVE CASE
        </p>

        <h3 className="mt-4 text-2xl font-bold text-slate-900">
          MH370
        </h3>

        <p className="mt-2 text-sm text-slate-500">
          New satellite evidence processed.
        </p>

        <div className="mt-5">
          <div className="mb-2 flex justify-between text-xs">
            <span>Confidence</span>
            <span>94%</span>
          </div>

          <div className="h-2 rounded-full bg-slate-200">
            <div className="h-2 w-[94%] rounded-full bg-gradient-to-r from-blue-600 to-cyan-400"></div>
          </div>
        </div>
      </motion.div>

      {/* Card 2 */}
      <motion.div
        animate={{
          y: [0, 18, 0],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
        }}
        className="absolute bottom-16 left-0 w-72 rounded-3xl border border-white/40 bg-white/70 p-6 shadow-2xl backdrop-blur-xl"
      >
        <p className="text-xs font-bold uppercase tracking-widest text-green-600">
          VERIFIED SOURCE
        </p>

        <h3 className="mt-4 text-xl font-bold text-slate-900">
          Ocean Scan
        </h3>

        <p className="mt-2 text-sm text-slate-500">
          AI confidence increased after satellite comparison.
        </p>

        <div className="mt-5 flex items-center gap-3">
          <div className="h-3 w-3 rounded-full bg-green-500"></div>

          <span className="text-sm font-medium">
            Verified • 98%
          </span>
        </div>
      </motion.div>

      {/* Small Card */}
      <motion.div
        animate={{
          y: [0, -12, 0],
          x: [0, 10, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
        }}
        className="absolute bottom-44 right-6 rounded-2xl border border-white/40 bg-white/70 px-5 py-4 shadow-xl backdrop-blur-xl"
      >
        <p className="text-xs text-slate-500">
          AI Analysis
        </p>

        <h4 className="mt-1 text-lg font-bold text-slate-900">
          1,248 Sources
        </h4>
      </motion.div>

      {/* Ring */}
      <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-200/60"></div>

      <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-100/40"></div>

    </div>
  );
}