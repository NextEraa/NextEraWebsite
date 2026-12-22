import { useRef, type ReactNode } from "react";
import { m, useMotionValue, useSpring } from "framer-motion";

interface MagneticLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  target?: string;
  rel?: string;
}

const MAGNET_SPRING = { stiffness: 220, damping: 20, mass: 0.35 };

export function MagneticLink({
  href,
  children,
  className = "",
  target,
  rel,
}: MagneticLinkProps) {
  const ref = useRef<HTMLAnchorElement | null>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, MAGNET_SPRING);
  const y = useSpring(rawY, MAGNET_SPRING);

  function handleMove(event: React.PointerEvent<HTMLAnchorElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const offsetX = event.clientX - (rect.left + rect.width / 2);
    const offsetY = event.clientY - (rect.top + rect.height / 2);
    rawX.set(offsetX * 0.18);
    rawY.set(offsetY * 0.18);
  }

  function handleLeave() {
    rawX.set(0);
    rawY.set(0);
  }

  return (
    <m.a
      ref={ref}
      href={href}
      target={target}
      rel={rel}
      style={{ x, y }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`active:scale-[0.98] ${className}`}
    >
      {children}
    </m.a>
  );
}
