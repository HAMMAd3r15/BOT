"use client";

import Image from "next/image";
import GlitchText from "./GlitchText";
import { motion } from "framer-motion";

interface HeroProps {
  onEnter: () => void;
}

export default function Hero({ onEnter }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-start px-6 pt-12 md:pt-0 overflow-hidden">
      {/* Background Overlays */}
      <div className="noise-overlay" />
      <div className="scanline-overlay" />
      <div className="scanline-sweep" />

      {/* Hero Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-12">
        {/* Headline Side */}
        <div className="text-center md:text-left mt-[5vh]">
          <h1 className="flex flex-col leading-[0.8] mb-8">
            <GlitchText
              text="ARGUE."
              className="text-7xl sm:text-8xl lg:text-[9rem]"
            />
            <GlitchText
              text="DEFEND."
              className="text-7xl sm:text-8xl lg:text-[9rem]"
            />
            <GlitchText
              text="DESTROY."
              className="text-7xl sm:text-8xl lg:text-[9rem]"
            />
          </h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="flex flex-col items-center md:items-start gap-8"
          >
            <p className="font-mono text-sm md:text-lg max-w-md opacity-80 uppercase tracking-tight">
              Pick a topic. Choose your side. <br />
              The AI takes the other. No mercy.
            </p>

            <button
              onClick={onEnter}
              className="group relative px-8 py-4 bg-white text-black font-ui font-bold text-lg uppercase tracking-widest hover:bg-transparent hover:text-white transition-all duration-300 border border-white"
            >
              <span className="relative z-10">ENTER THE ARENA</span>
              <div className="absolute inset-0 bg-white group-hover:scale-x-0 transition-transform origin-left duration-300" />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Mascot Side - Positioned absolutely to the right and cropped */}
      <div className="absolute right-[-10%] md:right-[-5%] bottom-[-15%] top-0 w-full md:w-1/2 flex items-end justify-end pointer-events-none z-0">
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative h-full w-full flex items-end justify-end"
        >
          <div className="absolute inset-x-0 top-1/4 bottom-0 bg-white/5 blur-[120px] rounded-full animate-pulse" />
          <Image
            src="/ai_suited.png"
            alt="Bot Opponent"
            width={1200}
            height={1200}
            priority
            className="h-full w-auto object-contain object-right-bottom drop-shadow-[0_0_50px_rgba(255,255,255,0.1)] opacity-40 md:opacity-100"
          />
        </motion.div>
      </div>

      {/* Decorative Corner Notation */}
      <div className="absolute bottom-10 right-10 hidden lg:block font-mono text-[10px] opacity-40 uppercase tracking-widest">
        [ SYSTEM_STATUS: READY ]
      </div>
    </section>
  );
}
