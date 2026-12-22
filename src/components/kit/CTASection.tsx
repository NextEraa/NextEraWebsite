import { m } from "framer-motion";
import { ArrowUpRight, DownloadSimple } from "@phosphor-icons/react";
import { MagneticLink } from "./MagneticButton";

export function CTASection() {
  return (
    <section className="border-t border-[var(--border-subtle)] py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ type: "spring", stiffness: 160, damping: 24 }}
          className="liquid-glass relative overflow-hidden rounded-[28px] px-6 py-14 sm:px-12 sm:py-16"
        >
          <div className="studio-spotlight pointer-events-none absolute inset-0" aria-hidden="true" />

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="font-mono text-xs text-[var(--accent-ice)]">Windows 10 / 11 · Apache-2.0</p>
              <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
                Masaüstünü bölmeden konuşmaya başla.
              </h2>
              <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                Hazır Windows sürümünü indir veya kaynak koddan tek komutla derle. Tüm kontrol sende
                kalsın.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <MagneticLink
                href="https://github.com/NextEraa/NextEra/releases"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[var(--accent-cta)] px-7 text-base font-semibold text-[var(--accent-cta-fg)] transition-opacity hover:opacity-90"
              >
                <DownloadSimple size={18} weight="bold" aria-hidden="true" />
                <span>Windows için indir</span>
              </MagneticLink>

              <MagneticLink
                href="https://github.com/NextEraa/NextEra"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center gap-1.5 rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)]/80 px-6 text-base font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]"
              >
                <span>GitHub deposu</span>
                <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
              </MagneticLink>
            </div>
          </div>
        </m.div>
      </div>
    </section>
  );
}
