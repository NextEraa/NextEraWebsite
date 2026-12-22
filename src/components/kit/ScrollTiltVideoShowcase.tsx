import { useRef, useState } from "react";
import { m, useScroll, useSpring, useTransform } from "framer-motion";
import { Pause, Play } from "@phosphor-icons/react";
import { ParallaxTiltCard } from "./ParallaxTiltCard";

export interface ScrollTiltVideoShowcaseProps {
  videoSrc: string;
  posterSrc: string;
  ariaLabel: string;
}

export function ScrollTiltVideoShowcase({
  videoSrc,
  posterSrc,
  ariaLabel,
}: ScrollTiltVideoShowcaseProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [paused, setPaused] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const rotateX = useTransform(smooth, [0, 1], [12, 0]);
  const scale = useTransform(smooth, [0, 1], [0.94, 1]);
  const y = useTransform(smooth, [0, 1], [20, 0]);

  function togglePlayback() {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      void el.play();
      setPaused(false);
    } else {
      el.pause();
      setPaused(true);
    }
  }

  return (
    <div ref={containerRef} className="relative mx-auto w-full">
      <m.div style={{ rotateX, scale, y, transformPerspective: 1200 }}>
        <ParallaxTiltCard
          maxTilt={4.5}
          className="group overflow-hidden rounded-[22px] border border-[var(--border-default)] bg-[#090a0d] shadow-[var(--shadow-window)]"
        >
          {/* Top liquid-glass edge sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
          />

          <video
            ref={videoRef}
            src={videoSrc}
            poster={posterSrc}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            aria-label={ariaLabel}
            className="block aspect-video w-full object-cover"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 rounded-[22px] shadow-[inset_0_0_40px_rgba(9,10,13,0.42)]"
          />

          <button
            type="button"
            onClick={togglePlayback}
            aria-label={paused ? "Videoyu oynat" : "Videoyu duraklat"}
            className="absolute bottom-4 right-4 z-30 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#090a0d]/75 text-white/85 opacity-0 backdrop-blur-md transition-opacity hover:border-white/30 hover:text-white active:scale-[0.95] focus-visible:opacity-100 group-hover:opacity-100"
          >
            {paused ? (
              <Play size={14} weight="fill" aria-hidden="true" />
            ) : (
              <Pause size={14} weight="fill" aria-hidden="true" />
            )}
          </button>
        </ParallaxTiltCard>
      </m.div>
    </div>
  );
}
