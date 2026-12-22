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

  const longest = words.reduce((a, b) => (b.length > a.length ? b : a), words[0] ?? "");

  return (
    <span
      className={`relative inline-grid overflow-hidden align-bottom ${className}`}
    >
      {/* Invisible sizer locks width and height to prevent any layout shift */}
      <span
        aria-hidden="true"
        className="invisible col-start-1 row-start-1 whitespace-nowrap select-none"
      >
        {longest}
      </span>

      <AnimatePresence mode="wait" initial={false}>
        <m.span
          key={words[index]}
          initial={{ opacity: 0, y: "55%", filter: "blur(6px)" }}
          animate={{ opacity: 1, y: "0%", filter: "blur(0px)" }}
          exit={{ opacity: 0, y: "-55%", filter: "blur(6px)" }}
          transition={{ type: "spring", stiffness: 280, damping: 28 }}
          className="col-start-1 row-start-1 whitespace-nowrap text-[var(--accent-ice)] will-change-transform"
        >
          {words[index]}
        </m.span>
      </AnimatePresence>
    </span>
  );
}
