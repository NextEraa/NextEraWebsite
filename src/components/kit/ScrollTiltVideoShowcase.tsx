import { useRef, useState } from "react";
import { m, useScroll, useSpring, useTransform } from "framer-motion";
import { Pause, Play } from "lucide-react";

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
    stiffness: 150,
    damping: 26,
    restDelta: 0.001,
  });

  const rotateX = useTransform(smooth, [0, 1], [11, 0]);
  const scale = useTransform(smooth, [0, 1], [0.94, 1]);
  const y = useTransform(smooth, [0, 1], [20, 0]);
  const glowOpacity = useTransform(smooth, [0, 1], [0.25, 0.75]);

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
      {/* Soft ambient ice glow behind the 4K showcase */}
      <m.div
        style={{ opacity: glowOpacity }}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 -bottom-8 -top-4 rounded-[36px] bg-[radial-gradient(ellipse_68%_54%_at_50%_46%,rgba(184,212,248,0.16),transparent_72%)] blur-2xl"
      />

      <m.div
        style={{ rotateX, scale, y, transformPerspective: 1200 }}
        className="group relative overflow-hidden rounded-[22px] border border-[var(--border-default)] bg-[#0a0b0e] shadow-[var(--shadow-window)]"
      >
        {/* Top glass edge sheen */}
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

        {/* Ultra-soft edge vignette to blend seamlessly with dark canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 rounded-[22px] shadow-[inset_0_0_48px_rgba(10,11,14,0.45)]"
        />

        <button
          type="button"
          onClick={togglePlayback}
          aria-label={paused ? "Videoyu oynat" : "Videoyu duraklat"}
          className="absolute bottom-4 right-4 z-20 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#0a0b0e]/75 text-white/85 opacity-0 backdrop-blur-md transition-opacity hover:border-white/30 hover:text-white focus-visible:opacity-100 group-hover:opacity-100"
        >
          {paused ? (
            <Play className="h-3.5 w-3.5 translate-x-[1px]" aria-hidden="true" />
          ) : (
            <Pause className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>
      </m.div>
    </div>
  );
}
