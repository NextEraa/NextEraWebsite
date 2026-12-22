import { useRef, useState } from "react";
import { CaretLeft, CaretRight } from "@phosphor-icons/react";

export interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
  beforeLabel?: string;
  afterLabel?: string;
  ariaLabel?: string;
}

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
  beforeLabel = "Uygulama penceresi",
  afterLabel = "Masaüstü yerleşimi",
  ariaLabel = "Koyu ve açık tema karşılaştırması",
}: BeforeAfterSliderProps) {
  const [percent, setPercent] = useState(50);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  function updateFromClientX(clientX: number) {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPercent(Math.max(4, Math.min(96, next)));
  }

  function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    draggingRef.current = true;
    event.currentTarget.setPointerCapture?.(event.pointerId);
    updateFromClientX(event.clientX);
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!draggingRef.current) return;
    updateFromClientX(event.clientX);
  }

  function handlePointerUp() {
    draggingRef.current = false;
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setPercent((p) => Math.max(4, p - 5));
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setPercent((p) => Math.min(96, p + 5));
    }
  }

  return (
    <div
      ref={containerRef}
      role="slider"
      tabIndex={0}
      aria-label={ariaLabel}
      aria-valuemin={4}
      aria-valuemax={96}
      aria-valuenow={Math.round(percent)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
      className="relative aspect-[16/10] h-full min-h-[240px] w-full cursor-ew-resize select-none overflow-hidden rounded-[22px] border border-[var(--border-default)] bg-[#090a0d] shadow-[var(--shadow-window)] touch-none sm:min-h-[340px]"
    >
      {/* After image (full width base) */}
      <img
        src={afterSrc}
        alt={afterAlt}
        draggable={false}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />

      {/* Before image (clipped cleanly via clipPath) */}
      <img
        src={beforeSrc}
        alt={beforeAlt}
        draggable={false}
        style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />

      {/* Labels */}
      <span className="pointer-events-none absolute left-3 top-3 rounded-full border border-white/15 bg-[#090a0d]/80 px-2.5 py-0.5 font-mono text-[11px] text-white/90 backdrop-blur-md sm:left-4 sm:top-4 sm:px-3 sm:py-1 sm:text-xs">
        {beforeLabel}
      </span>
      <span className="pointer-events-none absolute right-3 top-3 rounded-full border border-white/15 bg-[#090a0d]/80 px-2.5 py-0.5 font-mono text-[11px] text-white/90 backdrop-blur-md sm:right-4 sm:top-4 sm:px-3 sm:py-1 sm:text-xs">
        {afterLabel}
      </span>

      {/* Divider line + tactile handle */}
      <div
        aria-hidden="true"
        style={{ left: `${percent}%` }}
        className="pointer-events-none absolute inset-y-0 z-10 w-px -translate-x-1/2 bg-white/70"
      >
        <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center gap-0.5 rounded-full border border-white/30 bg-[#090a0d]/85 text-white shadow-lg backdrop-blur-md">
          <CaretLeft size={13} weight="bold" />
          <CaretRight size={13} weight="bold" />
        </div>
      </div>
    </div>
  );
}
