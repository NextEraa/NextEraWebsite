import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Microphone, Stop } from "@phosphor-icons/react";

type WidgetState = "idle" | "connecting" | "listening" | "speaking";

const STATE_ORDER: WidgetState[] = ["idle", "connecting", "listening", "speaking"];

const STATE_META: Record<
  WidgetState,
  { label: string; sub: string; bars: number[]; active: boolean }
> = {
  idle: {
    label: "Hazır",
    sub: "Tıkla ve canlı konuşma modunu dene",
    bars: [0.3, 0.3, 0.3, 0.3],
    active: false,
  },
  connecting: {
    label: "Bağlanıyor...",
    sub: "Gemini Live oturumu açılıyor",
    bars: [0.45, 0.75, 0.55, 0.4],
    active: true,
  },
  listening: {
    label: "Dinliyor...",
    sub: "“Bu hata ne anlama geliyor?”",
    bars: [0.95, 0.6, 1.0, 0.7],
    active: true,
  },
  speaking: {
    label: "Ekrana yazıyor...",
    sub: "Yanıt masaüstünde 80 ms aralıkla akıyor",
    bars: [0.7, 0.95, 0.65, 0.88],
    active: true,
  },
};

export function DesktopAssistantWidget() {
  const [state, setState] = useState<WidgetState>("listening");
  const meta = STATE_META[state];

  function handleCycle() {
    const idx = STATE_ORDER.indexOf(state);
    setState(STATE_ORDER[(idx + 1) % STATE_ORDER.length]);
  }

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Interactive frosted orb */}
      <m.button
        type="button"
        onClick={handleCycle}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label={`Masaüstü asistan durumu: ${meta.label}. Değiştirmek için tıkla`}
        className="relative flex h-28 w-28 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2"
      >
        {/* Ambient breathing halo */}
        <m.span
          aria-hidden="true"
          animate={
            meta.active
              ? { scale: [1, 1.18, 1], opacity: [0.35, 0.68, 0.35] }
              : { scale: 1, opacity: 0.18 }
          }
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(158,192,236,0.55),transparent_70%)] blur-xl"
        />

        {/* Real NextEra frosted logo orb */}
        <m.img
          src="/assets/nextera-logo.png"
          alt=""
          width={96}
          height={96}
          animate={
            meta.active
              ? { rotate: [0, 8, -6, 0], scale: [1, 1.05, 1] }
              : { rotate: 0, scale: 1 }
          }
          transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
          className="relative z-10 h-24 w-24 object-contain drop-shadow-[0_14px_28px_rgba(0,0,0,0.55)]"
        />
      </m.button>

      {/* Interactive status pill */}
      <div className="liquid-glass inline-flex items-center gap-3.5 rounded-full py-2 pl-4 pr-2">
        <span className="inline-flex h-4 items-center gap-[3px]" aria-hidden="true">
          {meta.bars.map((peak, i) => (
            <m.span
              key={i}
              animate={
                meta.active
                  ? { scaleY: [0.3, peak, 0.35] }
                  : { scaleY: 0.3 }
              }
              transition={{
                duration: 0.9 + i * 0.12,
                repeat: meta.active ? Infinity : 0,
                ease: "easeInOut",
              }}
              className="h-4 w-[3px] origin-center rounded-full bg-[var(--accent-ice)]"
            />
          ))}
        </span>

        <AnimatePresence mode="wait" initial={false}>
          <m.span
            key={state}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="min-w-[116px] text-left font-display text-sm font-semibold text-[var(--text-primary)]"
          >
            {meta.label}
          </m.span>
        </AnimatePresence>

        <button
          type="button"
          onClick={handleCycle}
          aria-label={meta.active ? "Durumu değiştir veya durdur" : "Asistanı başlat"}
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[var(--accent-cta)] text-[var(--accent-cta-fg)] transition-opacity hover:opacity-90 active:scale-[0.94]"
        >
          {meta.active ? (
            <Stop size={14} weight="fill" aria-hidden="true" />
          ) : (
            <Microphone size={15} weight="fill" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Live state caption & shortcut pill */}
      <div className="flex flex-col items-center gap-1.5 text-center">
        <p className="text-sm text-[var(--text-secondary)]">{meta.sub}</p>
        <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 px-3 py-1 font-mono text-xs text-[var(--text-muted)]">
          Ctrl+Alt+Space · NextEra
        </span>
      </div>
    </div>
  );
}
