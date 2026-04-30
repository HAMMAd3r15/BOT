"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

interface Review {
  id: string;
  user: string;
  rating: string;
  text: string;
  status: string;
}

const reviews: Review[] = [
  {
    id: "01",
    user: "LOGIC_REAPER_99",
    rating: "05/05",
    text: "Entered with data. Left with doubt. The AI doesn't just argue; it deconstructs your entire worldview. Absolute ruthlessness.",
    status: "ELIMINATED",
  },
  {
    id: "02",
    user: "CHAOS_THEORIST",
    rating: "04/05",
    text: "Tried to defend capitalism. The AI countered with an argument so sharp I actually questioned my own bank account. Intimidatingly good.",
    status: "RECOVERING",
  },
  {
    id: "03",
    user: "DEBATE_LORD",
    rating: "05/05",
    text: "Fast. Sharp. Provocative. Finally, an AI that doesn't say 'It depends.' It picks a side and stays there. Entering the arena again.",
    status: "ACTIVE",
  },
];

export default function Reviews() {
  return (
    <section className="bg-black py-32 px-6 border-t border-white/5 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-white/[0.01] skew-x-[-20deg] translate-x-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row items-baseline justify-between gap-4 mb-20">
          <h2 className="font-display text-5xl md:text-7xl tracking-tighter uppercase">
            ARENA <br className="hidden md:block" /> LOGS
          </h2>
          <div className="font-mono text-[10px] tracking-[0.4em] text-white/30 uppercase">
            // VOICE_OF_THE_FALLEN
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="border border-white/10 p-8 flex flex-col justify-between group hover:border-white/40 transition-colors duration-500 bg-black/50 backdrop-blur-sm"
            >
              <div>
                <div className="flex justify-between items-start mb-8">
                  <div className="font-ui text-xs tracking-widest text-white/40">
                    [{review.status}]
                  </div>
                  <div className="font-display text-3xl tracking-tighter">
                    {review.rating}
                  </div>
                </div>
                
                <p className="font-mono text-sm leading-relaxed mb-12 opacity-80 group-hover:opacity-100 transition-opacity">
                  "{review.text}"
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-6">
                <div className="font-mono text-[10px] tracking-widest text-white/60">
                  ID: {review.user}
                </div>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-2 h-2 ${i < 5 ? "fill-white" : "fill-white/10"} text-transparent`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Decorative notation */}
        <div className="mt-20 flex justify-center">
            <div className="px-4 py-2 border border-white/5 font-mono text-[9px] tracking-[0.5em] text-white/20 uppercase">
                SYSTEM_GENERATED_FEEDBACK_LOOP_ACTIVE
            </div>
        </div>
      </div>
    </section>
  );
}
