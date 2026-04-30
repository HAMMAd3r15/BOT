"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface GlitchTextProps {
  text: string;
  className?: string;
}

export default function GlitchText({ text, className }: GlitchTextProps) {
  const [isGlitched, setIsGlitched] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsGlitched(true), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={cn(
        "relative inline-block font-display tracking-wider",
        isGlitched && "text-glitch",
        className
      )}
      data-text={text}
    >
      {text}
    </div>
  );
}
