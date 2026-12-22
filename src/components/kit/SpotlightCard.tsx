import { useRef, type HTMLAttributes } from "react";
import { m, useMotionTemplate, useMotionValue } from "framer-motion";

export interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
  radius?: number;
}

export function SpotlightCard({
  radius = 260,
  className = "",
  children,
  onPointerMove,
  ...rest
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const mouseX = useMotionValue(-999);
  const mouseY = useMotionValue(-999);

  const spotlight = useMotionTemplate`radial-gradient(${radius}px circle at ${mouseX}px ${mouseY}px, var(--accent-ice-soft), transparent 72%)`;

  function handleMove(event: React.PointerEvent<HTMLDivElement>) {
    const rect = cardRef.current?.getBoundingClientRect();
    if (rect) {
      mouseX.set(event.clientX - rect.left);
      mouseY.set(event.clientY - rect.top);
    }
    onPointerMove?.(event);
  }

  function handleLeave() {
    mouseX.set(-999);
    mouseY.set(-999);
  }

  return (
    <div
      ref={cardRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 transition-colors hover:border-[var(--border-default)] ${className}`}
      {...rest}
    >
      <m.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: spotlight }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
