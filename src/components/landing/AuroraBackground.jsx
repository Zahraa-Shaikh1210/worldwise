"use client";

import { motion } from "framer-motion";

export default function AuroraBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">

      {/* Aurora 1 */}
      <motion.div
        animate={{
          x: [0, 120, 0],
          y: [0, -80, 0],
          rotate: [0, 20, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -left-40 top-20 h-[550px] w-[550px] rounded-full bg-blue-400/20 blur-[140px]"
      />

      {/* Aurora 2 */}
      <motion.div
        animate={{
          x: [0, -100, 0],
          y: [0, 60, 0],
          rotate: [0, -15, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-0 top-40 h-[500px] w-[500px] rounded-full bg-cyan-300/20 blur-[140px]"
      />

      {/* Aurora 3 */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.4, 0.7, 0.4],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
        className="absolute bottom-0 left-1/3 h-[420px] w-[420px] rounded-full bg-indigo-400/15 blur-[120px]"
      />
    </div>
  );
}