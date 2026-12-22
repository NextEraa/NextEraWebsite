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
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  const rotateX = useTransform(smooth, [0, 1], [10, 0]);
  const scale = useTransform(smooth, [0, 1], [0.95, 1]);
  const y = useTransform(smooth, [0, 1], [18, 0]);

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
      <m.div
        style={{ rotateX, scale, y, transformPerspective: 1200 }}
        className="group relative overflow-hidden rounded-[22px] border border-[var(--border-default)] bg-[#0a0b0e] shadow-[var(--shadow-window)]"
      >
        <video
          ref={videoRef}
          src={videoSrc}
          poster={posterSrc}
          autoPlay
          loop
          muted
          playsInline
          aria-label={ariaLabel}
          className="block aspect-video w-full object-cover"
        />

        <button
          type="button"
          onClick={togglePlayback}
          aria-label={paused ? "Videoyu oynat" : "Videoyu duraklat"}
          className="absolute bottom-4 right-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#0a0b0e]/70 text-white/85 opacity-0 backdrop-blur-md transition-opacity hover:border-white/30 hover:text-white focus-visible:opacity-100 group-hover:opacity-100"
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
