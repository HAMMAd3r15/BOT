"use client";

import { motion } from "framer-motion";

export default function TypingIndicator() {
  return (
    <div className="flex gap-1.5 px-1 py-4">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          animate={{ opacity: [0.2, 1, 0.2] }}
          transition={{
            duration: 1.4,
            repeat: Infinity,
            delay: i * 0.2,
          }}
          className="w-1.5 h-1.5 bg-white rounded-full"
        />
      ))}
    </div>
  );
}
