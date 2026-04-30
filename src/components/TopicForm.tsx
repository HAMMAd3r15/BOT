"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface TopicFormProps {
  onStartDebate: (topic: string, side: "DEFEND" | "OPPOSE") => void;
}

export default function TopicForm({ onStartDebate }: TopicFormProps) {
  const [topic, setTopic] = useState("");
  const [isValidating, setIsValidating] = useState(false);
  const [validationResult, setValidationResult] = useState<{
    valid: boolean;
    reason: string;
  } | null>(null);
  const [side, setSide] = useState<"DEFEND" | "OPPOSE" | null>(null);

  const validateTopic = async () => {
    if (!topic || topic.trim().length < 3) return;

    setIsValidating(true);
    setValidationResult(null);
    setSide(null);

    try {
      const res = await fetch("/api/validate-topic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic }),
      });
      const data = await res.json();
      setValidationResult(data);
    } catch (err) {
      setValidationResult({
        valid: false,
        reason: "Failed to connect to validation engine.",
      });
    } finally {
      setIsValidating(false);
    }
  };

  const handleSubmit = () => {
    if (validationResult?.valid && side) {
      onStartDebate(topic, side);
    }
  };

  return (
    <section id="arena-form" className="py-24 px-6 bg-black">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="max-w-2xl mx-auto border border-white/10 p-8 md:p-12 bg-black relative"
      >
        {/* Glow Effect */}
        <div className="absolute inset-0 bg-white/[0.02] pointer-events-none" />
        
        <div className="space-y-12 relative z-10">
          {/* Topic Input */}
          <div className="space-y-4">
            <label className="font-ui text-xs tracking-[0.2em] text-white/40 block">
              // ENTER TOPIC
            </label>
            <div className="relative">
              <input
                type="text"
                value={topic}
                onChange={(e) => {
                  setTopic(e.target.value);
                  if (validationResult) setValidationResult(null);
                }}
                onBlur={() => {
                  if (topic.trim().length >= 3) validateTopic();
                }}
                placeholder="e.g. VEGANISM, CAPITALISM, REMOTE WORK..."
                className="w-full bg-transparent border-b border-white/20 py-4 font-mono text-xl sm:text-2xl text-white outline-none focus:border-white transition-colors uppercase placeholder:text-white/10"
              />
              <div className="absolute right-0 top-1/2 -translate-y-1/2">
                {isValidating && (
                  <Loader2 className="w-5 h-5 animate-spin text-white/40" />
                )}
                {validationResult?.valid && (
                  <Check className="w-6 h-6 text-green-500" />
                )}
                {validationResult?.valid === false && (
                  <X className="w-6 h-6 text-red-500" />
                )}
              </div>
            </div>
            
            <AnimatePresence>
              {validationResult && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={cn(
                    "font-mono text-[10px] sm:text-xs",
                    validationResult.valid ? "text-white/40" : "text-red-500"
                  )}
                >
                  {validationResult.valid ? "✓ TOPIC ACCEPTED" : `✗ REJECTED: ${validationResult.reason}`}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Side Selection */}
          <AnimatePresence>
            {validationResult?.valid && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <label className="font-ui text-xs tracking-[0.2em] text-white/40 block">
                  // CHOOSE YOUR SIDE
                </label>
                <div className="flex gap-4">
                  {(["DEFEND", "OPPOSE"] as const).map((s) => (
                    <button
                      key={s}
                      onClick={() => setSide(s)}
                      className={cn(
                        "flex-1 py-4 font-ui font-bold border transition-all duration-300",
                        side === s
                          ? "bg-white text-black border-white"
                          : "bg-transparent text-white border-white/20 hover:border-white/50"
                      )}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Submit */}
          <button
            onClick={handleSubmit}
            disabled={!validationResult?.valid || !side}
            className={cn(
              "w-full py-6 font-ui font-black text-xl tracking-[0.3em] transition-all duration-500",
              validationResult?.valid && side
                ? "bg-white text-black hover:scale-[1.02] cursor-pointer"
                : "bg-white/5 text-white/10 cursor-not-allowed"
            )}
          >
            INITIATE DEBATE
          </button>
        </div>
      </motion.div>
    </section>
  );
}
