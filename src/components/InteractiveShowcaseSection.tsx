import { m } from "framer-motion";
import { useLanguage } from "../i18n/translations";
import { assetUrl } from "../lib/assetUrl";
import { DesktopAssistantWidget } from "./kit/DesktopAssistantWidget";
import { BeforeAfterSlider } from "./kit/BeforeAfterSlider";
import { SpotlightCard } from "./kit/SpotlightCard";

export function InteractiveShowcaseSection() {
  const { t } = useLanguage();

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
          <p className="font-mono text-xs text-[var(--accent-ice)]">{t.interactive.eyebrow}</p>
          <h2
            id="interactive-heading"
            className="mt-2 font-display text-4xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl"
          >
            {t.interactive.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {t.interactive.description}
          </p>
        </m.div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="flex lg:col-span-5">
            <SpotlightCard className="flex w-full flex-col items-center justify-center p-8 sm:p-10">
              <DesktopAssistantWidget />
            </SpotlightCard>
          </div>

          <div className="flex flex-col lg:col-span-7">
            <div className="flex-1">
              <BeforeAfterSlider
                beforeSrc={assetUrl("assets/app-theme-dark.png")}
                afterSrc={assetUrl("assets/app-theme-light.png")}
                beforeAlt={t.interactive.beforeAlt}
                afterAlt={t.interactive.afterAlt}
                beforeLabel={t.interactive.beforeLabel}
                afterLabel={t.interactive.afterLabel}
                ariaLabel={t.interactive.sliderAria}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
