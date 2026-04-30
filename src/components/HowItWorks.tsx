"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "TYPE A TOPIC",
    description: "Enter any real, debatable topic. Veganism, capitalism, social media, AI ethics.",
  },
  {
    number: "02",
    title: "PICK YOUR SIDE",
    description: "Choose to DEFEND or OPPOSE. The AI locks into the opposite position immediately.",
  },
  {
    number: "03",
    title: "DEBATE",
    description: "Message for message. You argue. The AI counters. No mercy, no agreements.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-black py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="relative group"
            >
              {/* Watermark Number */}
              <div className="absolute -top-10 -left-4 text-[8rem] font-display text-white/[0.03] select-none pointer-events-none group-hover:text-white/[0.05] transition-colors duration-500">
                {step.number}
              </div>

              <div className="relative z-10 pt-10 border-t border-white/20">
                <div className="flex items-center gap-4 mb-6">
                  <span className="font-ui text-xs tracking-widest text-white/40">
                    // STEP {step.number}
                  </span>
                </div>
                <h3 className="font-display text-4xl lg:text-5xl mb-6 tracking-tight">
                  {step.title}
                </h3>
                <p className="font-mono text-sm leading-relaxed text-white/60">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
