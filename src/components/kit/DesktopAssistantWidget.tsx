import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Microphone, Stop } from "@phosphor-icons/react";
import { useLanguage } from "../../i18n/translations";
import { assetUrl } from "../../lib/assetUrl";

type WidgetState = "idle" | "connecting" | "listening" | "speaking";

const STATE_ORDER: WidgetState[] = ["idle", "connecting", "listening", "speaking"];

const STATE_BARS: Record<WidgetState, { bars: number[]; active: boolean }> = {
  idle: { bars: [0.3, 0.3, 0.3, 0.3], active: false },
  connecting: { bars: [0.45, 0.75, 0.55, 0.4], active: true },
  listening: { bars: [0.95, 0.6, 1.0, 0.7], active: true },
  speaking: { bars: [0.7, 0.95, 0.65, 0.88], active: true },
};

export function DesktopAssistantWidget() {
  const { t } = useLanguage();
  const [state, setState] = useState<WidgetState>("listening");
  const { bars, active } = STATE_BARS[state];
  const copy = t.interactive.widget[state];

  function handleCycle() {
    const idx = STATE_ORDER.indexOf(state);
    setState(STATE_ORDER[(idx + 1) % STATE_ORDER.length]);
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <m.button
        type="button"
        onClick={handleCycle}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label={`${t.interactive.widget.orbAriaPrefix} ${copy.label}. ${t.interactive.widget.orbAriaSuffix}`}
        className="relative flex h-28 w-28 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2"
      >
        <m.span
          aria-hidden="true"
          animate={
            active
              ? { scale: [1, 1.18, 1], opacity: [0.35, 0.68, 0.35] }
              : { scale: 1, opacity: 0.18 }
          }
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(158,192,236,0.55),transparent_70%)] blur-xl"
        />

        <m.img
          src={assetUrl("assets/nextera-logo.png")}
          alt=""
          width={96}
          height={96}
          animate={
            active
              ? { rotate: [0, 8, -6, 0], scale: [1, 1.05, 1] }
              : { rotate: 0, scale: 1 }
          }
          transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
          className="relative z-10 h-24 w-24 object-contain drop-shadow-[0_14px_28px_rgba(0,0,0,0.55)]"
        />
      </m.button>

      <div className="liquid-glass inline-flex items-center gap-3.5 rounded-full py-2 pl-4 pr-2">
        <span className="inline-flex h-4 items-center gap-[3px]" aria-hidden="true">
          {bars.map((peak, i) => (
            <m.span
              key={i}
              animate={active ? { scaleY: [0.3, peak, 0.35] } : { scaleY: 0.3 }}
              transition={{
                duration: 0.9 + i * 0.12,
                repeat: active ? Infinity : 0,
                ease: "easeInOut",
              }}
              className="h-4 w-[3px] origin-center rounded-full bg-[var(--accent-ice)]"
            />
          ))}
        </span>

        <AnimatePresence mode="wait" initial={false}>
          <m.span
            key={`${state}-${copy.label}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="min-w-[126px] text-left font-display text-sm font-semibold text-[var(--text-primary)]"
          >
            {copy.label}
          </m.span>
        </AnimatePresence>

        <button
          type="button"
          onClick={handleCycle}
          aria-label={active ? t.interactive.widget.stopAria : t.interactive.widget.startAria}
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[var(--accent-cta)] text-[var(--accent-cta-fg)] transition-opacity hover:opacity-90 active:scale-[0.94]"
        >
          {active ? (
            <Stop size={14} weight="fill" aria-hidden="true" />
          ) : (
            <Microphone size={15} weight="fill" aria-hidden="true" />
          )}
        </button>
      </div>

      <div className="flex flex-col items-center gap-1.5 text-center">
        <p className="text-sm text-[var(--text-secondary)]">{copy.sub}</p>
        <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 px-3 py-1 font-mono text-xs text-[var(--text-muted)]">
          Ctrl+Alt+Space · NextEra
        </span>
      </div>
    </div>
  );
}
