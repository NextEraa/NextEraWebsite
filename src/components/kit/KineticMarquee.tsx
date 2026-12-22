import { useRef } from "react";
import {
  m,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";

const ITEMS = [
  "Ctrl+Alt+Space",
  "80 ms ekran yanıtı",
  "1 kare / sn canlı akış",
  "GPT-6.1 Terra",
  "Gemini Live",
  "ChatGPT · Codex",
  "Google · Antigravity",
  "Qwen Code",
  "Ollama yerel",
  "Apache-2.0",
];

function wrapValue(min: number, max: number, value: number) {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
}

export function KineticMarquee() {
  const prefersReducedMotion = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 360 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], { clamp: false });

  const directionRef = useRef(1);
  const hoveredRef = useRef(false);

  useAnimationFrame((_, delta) => {
    if (prefersReducedMotion) return;
    const speed = hoveredRef.current ? 0.6 : 2.1;
    let moveBy = directionRef.current * speed * (delta / 1000);

    const v = velocityFactor.get();
    if (v < -0.1) directionRef.current = -1;
    else if (v > 0.1) directionRef.current = 1;

    moveBy += directionRef.current * Math.min(Math.abs(v), 3.5) * (delta / 1000) * 1.4;
    baseX.set(wrapValue(-50, 0, baseX.get() - moveBy));
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  return (
    <div
      onPointerEnter={() => {
        hoveredRef.current = true;
      }}
      onPointerLeave={() => {
        hoveredRef.current = false;
      }}
      aria-hidden="true"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/40 py-3.5 select-none"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[var(--bg-canvas)] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[var(--bg-canvas)] to-transparent" />

      <m.div style={{ x }} className="flex w-max items-center gap-8 whitespace-nowrap will-change-transform">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center gap-8">
            {ITEMS.map((item) => (
              <span
                key={`${dup}-${item}`}
                className="inline-flex items-center gap-8 font-mono text-xs text-[var(--text-muted)]"
              >
                <span>{item}</span>
                <span className="h-1 w-1 rounded-full bg-[var(--accent-ice)]/50" />
              </span>
            ))}
          </div>
        ))}
      </m.div>
    </div>
  );
}
