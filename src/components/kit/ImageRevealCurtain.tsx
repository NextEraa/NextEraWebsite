import { m } from "framer-motion";

export interface ImageRevealCurtainProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
}

export function ImageRevealCurtain({
  src,
  alt,
  width = 1200,
  height = 750,
  className = "",
}: ImageRevealCurtainProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-[22px] border border-[var(--border-default)] bg-[#090a0d] shadow-[var(--shadow-window)] ${className}`}
    >
      <m.img
        src={src}
        alt={alt}
        width={width}
        height={height}
        initial={{ scale: 1.08, opacity: 0.75 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="block h-auto w-full will-change-transform"
      />
      <m.div
        aria-hidden="true"
        initial={{ scaleX: 1 }}
        whileInView={{ scaleX: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0 origin-right bg-[var(--bg-surface)]"
      />
    </div>
  );
}
