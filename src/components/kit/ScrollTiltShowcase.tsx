import { useRef } from "react";
import { m, useScroll, useSpring, useTransform } from "framer-motion";
import { ParallaxTiltCard } from "./ParallaxTiltCard";

export interface ScrollTiltShowcaseProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  caption?: string;
}

export function ScrollTiltShowcase({
  src,
  alt,
  width = 1176,
  height = 828,
  caption,
}: ScrollTiltShowcaseProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    restDelta: 0.001,
  });

  const rotateX = useTransform(smooth, [0, 1], [14, 0]);
  const scale = useTransform(smooth, [0, 1], [0.93, 1]);
  const y = useTransform(smooth, [0, 1], [22, 0]);

  return (
    <div ref={containerRef} className="relative mx-auto w-full">
      <m.figure style={{ rotateX, scale, y, transformPerspective: 1200 }} className="m-0">
        <ParallaxTiltCard
          maxTilt={4.5}
          className="group overflow-hidden rounded-[22px] border border-[var(--border-default)] bg-[#090a0d] shadow-[var(--shadow-window)]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
          />
          <img src={src} alt={alt} width={width} height={height} className="block h-auto w-full" />
        </ParallaxTiltCard>
        {caption && (
          <figcaption className="mt-3 text-center font-mono text-xs text-[var(--text-muted)]">
            {caption}
          </figcaption>
        )}
      </m.figure>
    </div>
  );
}
