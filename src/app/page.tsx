"use client";

import { useState, useRef } from "react";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Reviews from "@/components/Reviews";
import FAQs from "@/components/FAQs";
import TopicForm from "@/components/TopicForm";
import ChatInterface from "@/components/ChatInterface";
import Footer from "@/components/Footer";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [phase, setPhase] = useState<"setup" | "chat">("setup");
  const [topic, setTopic] = useState("");
  const [userSide, setUserSide] = useState<"DEFEND" | "OPPOSE" | null>(null);
  
  const formRef = useRef<HTMLDivElement>(null);

  const handleEnterArena = () => {
    formRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleStartDebate = (selectedTopic: string, selectedSide: "DEFEND" | "OPPOSE") => {
    setTopic(selectedTopic);
    setUserSide(selectedSide);
    setPhase("chat");
  };

  const handleReset = () => {
    setPhase("setup");
    setTopic("");
    setUserSide(null);
  };

  return (
    <main className="min-h-screen bg-black text-white relative">
      {/* Hero Section */}
      <Hero onEnter={handleEnterArena} />

      {/* How It Works Section */}
      <HowItWorks />

      {/* Reviews Section */}
      <Reviews />

      {/* FAQ Section */}
      <FAQs />

      {/* Arena Section (Transitions between Form and Chat) */}
      <div ref={formRef} className="min-h-screen border-t border-white/5 bg-black overflow-hidden relative">
        <AnimatePresence mode="wait">
          {phase === "setup" ? (
            <motion.div
              key="setup"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
            >
              <TopicForm onStartDebate={handleStartDebate} />
            </motion.div>
          ) : (
            <motion.div
              key="chat"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <ChatInterface
                topic={topic}
                userSide={userSide!}
                onReset={handleReset}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer */}
      <Footer />

      {/* Global Background Elements (Persist across sections) */}
      <div className="fixed inset-0 pointer-events-none z-50">
        <div className="scanline-overlay" />
        <div className="scanline-sweep" />
        <div className="noise-overlay" />
      </div>
    </main>
  );
}
