import { m } from "framer-motion";
import { DesktopAssistantWidget } from "./kit/DesktopAssistantWidget";
import { FloatingDesktopControl } from "./kit/FloatingDesktopControl";
import { BeforeAfterSlider } from "./kit/BeforeAfterSlider";
import { SpotlightCard } from "./kit/SpotlightCard";

export function InteractiveShowcaseSection() {
  return (
    <section
      id="etkilesim"
      aria-labelledby="interactive-heading"
      className="border-b border-[var(--border-subtle)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <m.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ type: "spring", stiffness: 170, damping: 26 }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs text-[var(--accent-ice)]">Canlı bileşenler</p>
          <h2
            id="interactive-heading"
            className="mt-2 font-display text-4xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl"
          >
            Tıkla, değiştir, sürükle.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            Masaüstünde çalışan yüzen ses küresini, kontrol çubuğunu ve pencere geçişini doğrudan
            buradan deneyebilirsin.
          </p>
        </m.div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive DesktopAssistantWidget + FloatingDesktopControl */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <SpotlightCard className="flex flex-col items-center justify-center p-8 sm:p-10">
              <DesktopAssistantWidget />
            </SpotlightCard>

            <SpotlightCard className="flex flex-col items-center justify-center p-6 sm:p-8">
              <p className="mb-4 font-mono text-xs text-[var(--text-muted)]">
                Yüzen masaüstü kontrol çubuğu
              </p>
              <FloatingDesktopControl />
            </SpotlightCard>
          </div>

          {/* Interactive BeforeAfterSlider (Dark vs Light exact pair) */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <BeforeAfterSlider
              beforeSrc="/assets/app-theme-dark.png"
              afterSrc="/assets/app-theme-light.png"
              beforeAlt="NextEra koyu tema görünümü"
              afterAlt="NextEra açık tema görünümü"
              beforeLabel="Koyu tema"
              afterLabel="Açık tema"
            />
            <p className="mt-3 text-center font-mono text-xs text-[var(--text-muted)]">
              Çizgiyi sağa veya sola sürükleyerek koyu ve açık temayı karşılaştır
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
