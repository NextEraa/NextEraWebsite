import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";

export interface WordRotateProps {
  words: string[];
  intervalMs?: number;
  className?: string;
}

export function WordRotate({ words, intervalMs = 2600, className = "" }: WordRotateProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (words.length <= 1) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [words.length, intervalMs]);

  return (
    <span className={`relative inline-flex overflow-hidden align-baseline ${className}`}>
      <AnimatePresence mode="wait" initial={false}>
        <m.span
          key={words[index]}
          initial={{ opacity: 0, y: "55%", filter: "blur(6px)" }}
          animate={{ opacity: 1, y: "0%", filter: "blur(0px)" }}
          exit={{ opacity: 0, y: "-55%", filter: "blur(6px)" }}
          transition={{ type: "spring", stiffness: 280, damping: 28 }}
          className="inline-block text-[var(--accent-ice)] will-change-transform"
        >
          {words[index]}
        </m.span>
      </AnimatePresence>
    </span>
  );
}
