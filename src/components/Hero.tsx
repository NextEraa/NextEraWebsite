import { useRef, useState } from "react";
import { AnimatePresence, m, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDownRight, DownloadSimple } from "@phosphor-icons/react";
import { BlurTextReveal } from "./kit/BlurTextReveal";
import { AnimatedTabs } from "./kit/AnimatedTabs";
import { MagneticLink } from "./kit/MagneticButton";
import { ParallaxTiltCard } from "./kit/ParallaxTiltCard";
import { ScrollTiltVideoShowcase } from "./kit/ScrollTiltVideoShowcase";

type PreviewView = "video" | "app" | "desktop";

const VIEW_TABS: { id: PreviewView; label: string }[] = [
  { id: "video", label: "Tanıtım" },
  { id: "app", label: "Uygulama penceresi" },
  { id: "desktop", label: "Masaüstü yerleşimi" },
];

const WAVE_BARS = [
  { id: "b1", delay: 0, peak: 1.0 },
  { id: "b2", delay: 0.14, peak: 0.55 },
  { id: "b3", delay: 0.28, peak: 0.9 },
  { id: "b4", delay: 0.42, peak: 0.65 },
];

export function Hero() {
  const [view, setView] = useState<PreviewView>("video");
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.45 });
  const copyY = useTransform(smooth, [0, 1], [0, -36]);
  const mediaY = useTransform(smooth, [0, 1], [0, 24]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[86svh] items-center overflow-x-clip border-b border-[var(--border-subtle)] py-14 sm:py-20"
    >
      <div className="studio-spotlight pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto w-full max-w-[1400px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <m.div style={{ y: copyY }} className="lg:col-span-5">
            <m.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 180, damping: 24 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)]"
            >
              {/* Live mini voice waveform */}
              <span className="inline-flex h-3 items-center gap-[2px]" aria-hidden="true">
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
                    className="h-3 w-[2px] origin-center rounded-full bg-[var(--accent-ice)]"
                  />
                ))}
              </span>
              <span>Windows 10 / 11 · Masaüstü asistanı</span>
            </m.div>

            <BlurTextReveal
              as="h1"
              text="Sorunu sesli sor. Yanıtı masaüstünde oku."
              className="mt-6 font-display text-4xl font-semibold leading-[1.03] tracking-tighter text-[var(--text-primary)] sm:text-5xl xl:text-[3.6rem]"
            />

            <m.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 160, damping: 24, delay: 0.14 }}
              className="mt-5 max-w-[52ch] text-base leading-relaxed text-[var(--text-secondary)]"
            >
              Kısayola basıp konuşursun. NextEra paylaştığın pencereyi görür, alttaki uygulamayı
              bölmeden yanıtı masaüstündeki uygun bir boşluğa yazar.
            </m.p>

            <m.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 160, damping: 24, delay: 0.2 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <MagneticLink
                href="#kurulum"
                className="group inline-flex h-11 items-center gap-2 rounded-full bg-[var(--accent-cta)] px-6 text-sm font-semibold text-[var(--accent-cta-fg)] transition-opacity hover:opacity-90"
              >
                <DownloadSimple
                  size={16}
                  weight="bold"
                  className="transition-transform duration-200 group-hover:translate-y-[1px]"
                  aria-hidden="true"
                />
                <span>Windows için indir</span>
              </MagneticLink>

              <MagneticLink
                href="#katmanlar"
                className="group inline-flex h-11 items-center gap-1.5 rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)]/75 px-5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]"
              >
                <span>Katmanları incele</span>
                <ArrowDownRight
                  size={15}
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
              className="mt-10 grid grid-cols-3 gap-4 border-t border-[var(--border-subtle)] pt-6 text-xs"
            >
              <div>
                <dt className="text-[var(--text-muted)]">Kısayol</dt>
                <dd className="mt-1 font-mono font-medium text-[var(--text-primary)]">
                  Ctrl+Alt+Space
                </dd>
              </div>
              <div>
                <dt className="text-[var(--text-muted)]">Canlı akış</dt>
                <dd className="mt-1 font-mono font-medium text-[var(--text-primary)]">
                  1 kare / sn
                </dd>
              </div>
              <div>
                <dt className="text-[var(--text-muted)]">Lisans</dt>
                <dd className="mt-1 font-mono font-medium text-[var(--text-primary)]">
                  Apache-2.0
                </dd>
              </div>
            </m.dl>
          </m.div>

          <m.div style={{ y: mediaY }} className="lg:col-span-7">
            <div className="mb-4 flex items-center justify-start lg:justify-end">
              <AnimatedTabs
                tabs={VIEW_TABS}
                activeId={view}
                onChange={setView}
                ariaLabel="Uygulama görünümü"
              />
            </div>

            <AnimatePresence mode="wait">
              {view === "video" ? (
                <m.div
                  key="video"
                  initial={{ opacity: 0, scale: 0.98, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98, y: -6 }}
                  transition={{ type: "spring", stiffness: 220, damping: 28 }}
                >
                  <ScrollTiltVideoShowcase
                    videoSrc="/assets/nextera-demo.mp4"
                    posterSrc="/assets/app-main.png"
                    ariaLabel="NextEra masaüstü uygulaması tanıtım videosu"
                  />
                </m.div>
              ) : view === "app" ? (
                <m.div
                  key="app"
                  initial={{ opacity: 0, scale: 0.98, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98, y: -6 }}
                  transition={{ type: "spring", stiffness: 220, damping: 28 }}
                >
                  <ParallaxTiltCard
                    maxTilt={4.5}
                    className="group overflow-hidden rounded-[22px] border border-[var(--border-default)] bg-[#090a0d] shadow-[var(--shadow-window)]"
                  >
                    <img
                      src="/assets/app-main.png"
                      alt="NextEra masaüstü ana penceresi"
                      width={1176}
                      height={828}
                      className="block h-auto w-full"
                    />
                  </ParallaxTiltCard>
                </m.div>
              ) : (
                <m.div
                  key="desktop"
                  initial={{ opacity: 0, scale: 0.98, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98, y: -6 }}
                  transition={{ type: "spring", stiffness: 220, damping: 28 }}
                >
                  <ParallaxTiltCard
                    maxTilt={4.5}
                    className="group overflow-hidden rounded-[22px] border border-[var(--border-default)] bg-[#090a0d] shadow-[var(--shadow-window)]"
                  >
                    <img
                      src="/assets/desktop-overlay.png"
                      alt="NextEra masaüstü yerleşimi"
                      width={1200}
                      height={750}
                      className="block h-auto w-full"
                    />
                  </ParallaxTiltCard>
                </m.div>
              )}
            </AnimatePresence>
          </m.div>
        </div>
      </div>
    </section>
  );
}
