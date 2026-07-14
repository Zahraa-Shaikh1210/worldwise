"use client";

import { motion } from "framer-motion";
import HeroContent from "./HeroContent";
import FloatingCards from "./FloatingCards";
import AuroraBackground from "./AuroraBackground";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#f8fbff]">

      {/* Aurora Background */}
      <AuroraBackground />

      {/* Large Glow Left */}
      <div className="absolute -left-40 top-32 h-[500px] w-[500px] rounded-full bg-blue-300/20 blur-[140px]" />

      {/* Large Glow Right */}
      <div className="absolute right-0 top-52 h-[600px] w-[600px] rounded-full bg-cyan-300/20 blur-[160px]" />

      {/* Floating Light */}
      <div className="absolute left-1/2 top-40 h-56 w-56 -translate-x-1/2 rounded-full bg-blue-400/10 blur-[120px]" />

      {/* Grid */}
      <div className="absolute inset-0 opacity-[0.05]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "linear-gradient(rgba(15,23,42,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,.08) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      {/* Noise Texture */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(0,0,0,.4) 1px, transparent 0)",
          backgroundSize: "22px 22px",
        }}
      />

      {/* Decorative Circles */}
      <div className="absolute right-[18%] top-[24%] h-[380px] w-[380px] rounded-full border border-slate-300/40" />

      <div className="absolute right-[15%] top-[28%] h-[280px] w-[280px] rounded-full border border-slate-300/30" />

      {/* Main Layout */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center justify-between px-8 pt-28"
      >
        <HeroContent />

        <FloatingCards />
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: 1.2,
          duration: 0.8,
          repeat: Infinity,
          repeatType: "reverse",
        }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-center"
      >
        <p className="mb-3 text-xs tracking-[0.4em] text-slate-500 uppercase">
          Scroll to Discover
        </p>

        <div className="mx-auto flex h-10 w-6 items-start justify-center rounded-full border border-slate-400">
          <div className="mt-2 h-2 w-2 rounded-full bg-blue-600" />
        </div>
      </motion.div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 h-56 w-full bg-gradient-to-t from-white via-white/90 to-transparent" />
    </section>
  );
}