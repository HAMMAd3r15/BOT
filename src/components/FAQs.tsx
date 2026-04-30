"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Terminal } from "lucide-react";
import Image from "next/image";

const faqs = [
  {
    question: "HOW DOES THE AI CHOOSE ITS SIDE?",
    answer: "Once you input a topic and select your stance, the AI immediately locks into the logical opposite. It is programmed to find the most challenging counters to your position, ensuring a true test of your convictions.",
  },
  {
    question: "WHAT TOPICS ARE ALLOWED?",
    answer: "Most real-world topics can be debated. If the AI detects a topic that is purely factual or violates safety guidelines, it will gracefully prompt you to choose a more subjective subject.",
  },
  {
    question: "IS THE DEBATE TRULY INFINITE?",
    answer: "The debate continues as long as you have points to make. However, the AI's goal is to ultimately deconstruct your argument until no logical ground remains. There is no middle ground here.",
  },
  {
    question: "ARE THESE DEBATES SAVED?",
    answer: "Currently, debates are stateless and disappear once you refresh the page. This is a pure combat arena experience designed for immediate intellectual combat.",
  },
];

export default function FAQs() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="bg-black py-32 px-6 relative overflow-hidden border-t border-white/5">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-white/[0.02] blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: -50 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative aspect-[4/5] w-full max-w-md mx-auto">
              <div className="absolute inset-x-0 bottom-0 top-1/2 bg-gradient-to-t from-black to-transparent z-10" />
              <Image
                src="/AI.02.png"
                alt="AI Thinking"
                fill
                className="object-cover grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
              />
              {/* Futuristic Frame */}
              <div className="absolute inset-0 border border-white/10" />
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-white/40" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-white/40" />
            </div>
            
            <div className="mt-8 flex items-center gap-4 justify-center lg:justify-start">
                <Terminal className="w-4 h-4 text-white/30" />
                <span className="font-mono text-[10px] tracking-[0.3em] text-white/30 uppercase">
                    Core_Logic_Processing_Inquiries
                </span>
            </div>
          </motion.div>

          {/* Content Side */}
          <div className="order-1 lg:order-2">
            <h2 className="font-display text-5xl md:text-7xl tracking-tighter uppercase mb-12">
              FREQUENTLY <br /> ASKED <span className="text-white/20">LOGS</span>
            </h2>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="border border-white/10 bg-white/[0.02] backdrop-blur-sm"
                >
                  <button
                    onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                    className="w-full px-8 py-6 flex items-center justify-between text-left group"
                  >
                    <span className="font-ui text-lg md:text-xl font-bold tracking-wide group-hover:text-white transition-colors">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-white/40 transition-transform duration-500 ${
                        activeIndex === index ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  
                  <AnimatePresence>
                    {activeIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-8 pb-8 font-mono text-sm leading-relaxed text-white/60 border-t border-white/5 pt-4">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
