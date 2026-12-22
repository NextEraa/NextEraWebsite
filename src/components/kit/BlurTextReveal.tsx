import type { Variants } from "framer-motion";
import { m } from "framer-motion";

export interface BlurTextRevealProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
  staggerSec?: number;
  className?: string;
}

const WORD_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 10, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { type: "spring", stiffness: 240, damping: 28 },
  },
};

export function BlurTextReveal({
  text,
  as = "h1",
  delay = 0,
  staggerSec = 0.04,
  className = "",
}: BlurTextRevealProps) {
  const words = text.split(" ");
  const Tag = m[as];

  return (
    <Tag
      className={className}
      initial="hidden"
      animate="visible"
      transition={{ staggerChildren: staggerSec, delayChildren: delay }}
    >
      {words.map((word, idx) => (
        <m.span
          key={`${word}-${idx}`}
          variants={WORD_VARIANTS}
          className="inline-block will-change-transform"
        >
          {word}
          {idx < words.length - 1 ? "\u00A0" : ""}
        </m.span>
      ))}
    </Tag>
  );
}
