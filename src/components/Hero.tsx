import { useRef, useState } from "react";
import { AnimatePresence, m, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDownRight, DownloadSimple } from "@phosphor-icons/react";
import { useLanguage } from "../i18n/translations";
import { assetUrl } from "../lib/assetUrl";
import { BlurTextReveal } from "./kit/BlurTextReveal";
import { WordRotate } from "./kit/WordRotate";
import { AnimatedTabs } from "./kit/AnimatedTabs";
import { MagneticLink } from "./kit/MagneticButton";
import { ScrollTiltShowcase } from "./kit/ScrollTiltShowcase";

type PreviewView = "app" | "desktop";

const WAVE_BARS = [
  { id: "b1", delay: 0, peak: 1.0 },
  { id: "b2", delay: 0.14, peak: 0.55 },
  { id: "b3", delay: 0.28, peak: 0.9 },
  { id: "b4", delay: 0.42, peak: 0.65 },
];

export function Hero() {
  const { locale, t } = useLanguage();
  const [view, setView] = useState<PreviewView>("app");
  const sectionRef = useRef<HTMLElement | null>(null);

  const viewTabs: { id: PreviewView; label: string }[] = [
    { id: "app", label: t.hero.tabApp },
    { id: "desktop", label: t.hero.tabDesktop },
  ];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.45 });
  const copyY = useTransform(smooth, [0, 1], [0, -32]);
  const mediaY = useTransform(smooth, [0, 1], [0, 22]);
  const wordmarkY = useTransform(smooth, [0, 1], [0, -48]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[88svh] flex-col justify-center overflow-x-clip border-b border-[var(--border-subtle)] pb-16 pt-6 sm:pb-24 sm:pt-10"
    >
      <div className="studio-spotlight pointer-events-none absolute inset-0" aria-hidden="true" />

      <m.div
        style={{ y: wordmarkY }}
        aria-hidden="true"
        className="pointer-events-none relative mx-auto mb-6 w-full max-w-[1400px] select-none px-4 text-center sm:mb-10 sm:px-8"
      >
        <p className="font-display text-[clamp(3.6rem,17vw,13.5rem)] font-bold leading-[0.84] tracking-[-0.045em] text-[var(--text-primary)]/[0.08] [mask-image:linear-gradient(to_bottom,black_45%,transparent_100%)]">
          NextEra
        </p>
      </m.div>

      <div className="relative mx-auto w-full max-w-[1400px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <m.div style={{ y: copyY }} className="lg:col-span-5">
            <m.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 180, damping: 24 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 px-4 py-1.5 text-sm font-medium text-[var(--text-secondary)]"
            >
              <span className="inline-flex h-3.5 items-center gap-[2.5px]" aria-hidden="true">
                {WAVE_BARS.map((bar) => (
                  <m.span
                    key={bar.id}
                    animate={{ scaleY: [0.35, bar.peak, 0.35] }}
                    transition={{
                      duration: 1.15,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: bar.delay,
                    }}
                    className="h-3.5 w-[2.5px] origin-center rounded-full bg-[var(--accent-ice)]"
                  />
                ))}
              </span>
              <span>{t.hero.badge}</span>
            </m.div>

            <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.12] tracking-tight text-[var(--text-primary)] sm:text-5xl xl:text-[3.55rem]">
              <BlurTextReveal key={`line1-${locale}`} as="span" text={t.hero.line1} className="block" />
              <span className="mt-1 block">
                <WordRotate
                  key={`rot-${locale}`}
                  words={[...t.hero.rotateWords]}
                  intervalMs={2600}
                />
              </span>
              <span className="mt-1 block">{t.hero.line3}</span>
            </h1>

            <m.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 160, damping: 24, delay: 0.14 }}
              className="mt-6 max-w-[48ch] text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
            >
              {t.hero.description}
            </m.p>

            <m.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 160, damping: 24, delay: 0.2 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <MagneticLink
                href="#kurulum"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-[var(--accent-cta)] px-7 text-base font-semibold text-[var(--accent-cta-fg)] transition-opacity hover:opacity-90"
              >
                <DownloadSimple
                  size={18}
                  weight="bold"
                  className="transition-transform duration-200 group-hover:translate-y-[1px]"
                  aria-hidden="true"
                />
                <span>{t.hero.ctaDownload}</span>
              </MagneticLink>

              <MagneticLink
                href="#etkilesim"
                className="group inline-flex h-12 items-center gap-1.5 rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)]/75 px-6 text-base font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]"
              >
                <span>{t.hero.ctaTry}</span>
                <ArrowDownRight
                  size={16}
                  weight="regular"
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </MagneticLink>
            </m.div>

            <m.dl
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 150, damping: 24, delay: 0.26 }}
              className="mt-10 grid grid-cols-3 gap-2.5 border-t border-[var(--border-subtle)] pt-6 text-xs sm:gap-4 sm:text-sm"
            >
              <div>
                <dt className="text-xs text-[var(--text-muted)]">{t.hero.metaShortcutLabel}</dt>
                <dd className="mt-1 font-mono font-medium text-[var(--text-primary)]">
                  Ctrl+Alt+Space
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[var(--text-muted)]">{t.hero.metaStreamLabel}</dt>
                <dd className="mt-1 font-mono font-medium text-[var(--text-primary)]">
                  {t.hero.metaStreamValue}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[var(--text-muted)]">{t.hero.metaLicenseLabel}</dt>
                <dd className="mt-1 font-mono font-medium text-[var(--text-primary)]">
                  Apache-2.0
                </dd>
              </div>
            </m.dl>
          </m.div>

          <m.div style={{ y: mediaY }} className="lg:col-span-7">
            <div className="mb-4 flex items-center justify-start lg:justify-end">
              <AnimatedTabs
                tabs={viewTabs}
                activeId={view}
                onChange={setView}
                ariaLabel={t.hero.tabsAria}
              />
            </div>

            <AnimatePresence mode="wait">
              {view === "app" ? (
                <m.div
                  key="app"
                  initial={{ opacity: 0, scale: 0.98, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98, y: -6 }}
                  transition={{ type: "spring", stiffness: 220, damping: 28 }}
                >
                  <ScrollTiltShowcase
                    src={assetUrl("assets/app-main.png")}
                    alt={t.hero.altApp}
                    width={1176}
                    height={828}
                  />
                </m.div>
              ) : (
                <m.div
                  key="desktop"
                  initial={{ opacity: 0, scale: 0.98, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98, y: -6 }}
                  transition={{ type: "spring", stiffness: 220, damping: 28 }}
                >
                  <ScrollTiltShowcase
                    src={assetUrl("assets/desktop-overlay.png")}
                    alt={t.hero.altDesktop}
                    width={1200}
                    height={750}
                  />
                </m.div>
              )}
            </AnimatePresence>
          </m.div>
        </div>
      </div>
    </section>
  );
}
