"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import TypingIndicator from "./TypingIndicator";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface ChatInterfaceProps {
  topic: string;
  userSide: "DEFEND" | "OPPOSE";
  onReset: () => void;
}

export default function ChatInterface({ topic, userSide, onReset }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isAiTyping, setIsAiTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const aiSide = userSide === "DEFEND" ? "OPPOSE" : "DEFEND";

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isAiTyping]);

  const sendMessage = async () => {
    if (!input.trim() || isAiTyping) return;

    const userMessage: Message = { role: "user", content: input.trim() };
    const newMessages = [...messages, userMessage];
    
    setMessages(newMessages);
    setInput("");
    setIsAiTyping(true);

    try {
      const res = await fetch("/api/debate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          userSide,
          messages: newMessages,
        }),
      });
      const data = await res.json();
      setMessages([...newMessages, { role: "assistant", content: data.reply }]);
    } catch (err) {
      setMessages([...newMessages, { role: "assistant", content: "SYSTEM_ERROR: CONNECTION LOST." }]);
    } finally {
      setIsAiTyping(false);
    }
  };

  return (
    <section className="min-h-screen py-12 px-4 flex flex-col items-center">
      {/* Top Bar */}
      <div className="w-full max-w-4xl flex items-center justify-between mb-8 pb-4 border-b border-white/10">
        <div className="space-y-1">
          <div className="font-ui text-[10px] tracking-widest text-white/40 uppercase">
            // SESSION: ACTIVE
          </div>
          <h2 className="font-display text-2xl tracking-tighter uppercase">
            [{topic}] — {userSide} VS AI {aiSide}
          </h2>
        </div>
        <button
          onClick={onReset}
          className="p-2 hover:bg-white hover:text-black transition-colors rounded-full border border-white/10"
          title="Reset Arena"
        >
          <RotateCcw className="w-5 h-5" />
        </button>
      </div>

      {/* Message Area */}
      <div 
        ref={scrollRef}
        className="flex-1 w-full max-w-4xl overflow-y-auto space-y-8 mb-8 pr-2 custom-scrollbar"
      >
        <AnimatePresence initial={false}>
          {messages.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="h-full flex items-center justify-center text-center opacity-20 font-mono italic"
            >
              The arena is empty. Make your first move.
            </motion.div>
          )}
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: msg.role === "user" ? 20 : -20 }}
              animate={{ opacity: 1, x: 0 }}
              className={cn(
                "flex flex-col gap-2 max-w-[85%]",
                msg.role === "user" ? "ml-auto items-end" : "mr-auto items-start"
              )}
            >
              <span className="font-ui text-[10px] tracking-[0.2em] text-white/30 uppercase">
                // {msg.role === "user" ? "YOU" : "AI_OPPONENT"}
              </span>
              <div
                className={cn(
                  "p-5 font-mono text-sm leading-relaxed whitespace-pre-wrap",
                  msg.role === "user"
                    ? "bg-white text-black"
                    : "border-l-2 border-white bg-white/5 text-white"
                )}
              >
                {msg.content}
              </div>
            </motion.div>
          ))}
          {isAiTyping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mr-auto"
            >
              <span className="font-ui text-[10px] tracking-[0.2em] text-white/30 uppercase">
                // AI_PONDERING
              </span>
              <TypingIndicator />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Input Area */}
      <div className="w-full max-w-4xl relative">
        <textarea
          rows={1}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              sendMessage();
            }
          }}
          placeholder="ENTER ARGUMENT..."
          className="w-full bg-transparent border border-white/20 p-6 pr-24 font-mono text-sm text-white focus:border-white/60 outline-none transition-all resize-none uppercase"
        />
        <button
          onClick={sendMessage}
          disabled={!input.trim() || isAiTyping}
          className={cn(
            "absolute right-4 top-1/2 -translate-y-1/2 p-3 font-ui font-bold text-xs tracking-widest",
            input.trim() && !isAiTyping ? "text-white" : "text-white/10"
          )}
        >
          SEND ↵
        </button>
      </div>

      <div className="mt-4 font-mono text-[9px] text-white/20 uppercase tracking-[0.3em]">
        Press Enter to submit. Shift+Enter for new line.
      </div>
    </section>
  );
}
