import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Download } from "lucide-react";
import { BlurTextReveal } from "./kit/BlurTextReveal";
import { AnimatedTabs } from "./kit/AnimatedTabs";
import { ScrollTiltVideoShowcase } from "./kit/ScrollTiltVideoShowcase";

type PreviewView = "video" | "app" | "desktop";

const VIEW_TABS: { id: PreviewView; label: string }[] = [
  { id: "video", label: "Tanıtım" },
  { id: "app", label: "Uygulama penceresi" },
  { id: "desktop", label: "Masaüstü yerleşimi" },
];

export function Hero() {
  const [view, setView] = useState<PreviewView>("video");

  return (
    <section className="relative overflow-x-clip border-b border-[var(--border-subtle)] pb-24 pt-14 sm:pt-20 lg:pb-28 lg:pt-24">
      <div className="studio-spotlight pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        {/* Centered soft headline block */}
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <m.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 px-3.5 py-1 text-xs font-medium text-[var(--text-secondary)]"
          >
            <span
              className="h-1.5 w-1.5 rounded-full bg-[var(--status-live)]"
              aria-hidden="true"
            />
            <span>Windows 10 / 11 · Masaüstü asistanı</span>
          </m.div>

          <BlurTextReveal
            as="h1"
            text="Sorunu sesli sor. Yanıtı masaüstünde oku."
            className="mt-6 font-display text-4xl font-semibold leading-[1.08] tracking-[-0.035em] text-[var(--text-primary)] sm:text-5xl lg:text-[3.5rem]"
          />

          <m.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)]"
          >
            Kısayola basıp konuşursun. NextEra paylaştığın pencereyi görür, alttaki uygulamayı
            bölmeden yanıtı masaüstündeki uygun bir boşluğa yazar.
          </m.p>

          <m.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex flex-wrap items-center justify-center gap-3"
          >
            <a
              href="#kurulum"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--accent-cta)] px-6 text-sm font-semibold text-[var(--accent-cta-fg)] transition-opacity hover:opacity-90"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Windows için indir</span>
            </a>
            <a
              href="#katmanlar"
              className="inline-flex h-11 items-center rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)]/80 px-5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]"
            >
              Katmanları incele
            </a>
          </m.div>
        </div>

        {/* Soft view switcher + full-width product film / live captures */}
        <div className="mt-12 flex flex-col items-center">
          <AnimatedTabs
            tabs={VIEW_TABS}
            activeId={view}
            onChange={setView}
            ariaLabel="Uygulama görünümü"
            className="mb-6"
          />

          <div className="w-full max-w-5xl">
            <AnimatePresence mode="wait">
              {view === "video" ? (
                <m.div
                  key="video"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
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
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden rounded-[22px] border border-[var(--border-default)] bg-[#0c0c0f] shadow-[var(--shadow-window)]"
                >
                  <img
                    src="/assets/app-main.png"
                    alt="NextEra masaüstü ana penceresi"
                    width={1176}
                    height={828}
                    className="block h-auto w-full"
                  />
                </m.div>
              ) : (
                <m.div
                  key="desktop"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden rounded-[22px] border border-[var(--border-default)] bg-[#0c0c0f] shadow-[var(--shadow-window)]"
                >
                  <img
                    src="/assets/desktop-overlay.png"
                    alt="NextEra masaüstü yerleşimi"
                    width={1200}
                    height={750}
                    className="block h-auto w-full"
                  />
                </m.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
