import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Key, Laptop, Sparkle, TerminalWindow } from "@phosphor-icons/react";
import { useLanguage } from "../i18n/translations";
import { AnimatedTabs } from "./kit/AnimatedTabs";

type ProviderCategory = "all" | "api" | "subscription" | "local";

export function ProvidersSection() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<ProviderCategory>("all");

  const visible =
    filter === "all"
      ? t.providers.items
      : t.providers.items.filter((item) => item.category === filter);

  return (
    <section
      id="saglayicilar"
      aria-labelledby="providers-heading"
      className="relative overflow-x-clip border-b border-[var(--border-subtle)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <m.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: "spring", stiffness: 170, damping: 26 }}
            className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start"
          >
            <p className="font-mono text-xs text-[var(--accent-ice)]">{t.providers.eyebrow}</p>
            <h2
              id="providers-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-tighter text-[var(--text-primary)] sm:text-4xl"
            >
              {t.providers.title}
            </h2>
            <p className="mt-4 max-w-[42ch] text-sm leading-relaxed text-[var(--text-secondary)]">
              {t.providers.description}
            </p>

            <div className="mt-6">
              <AnimatedTabs
                tabs={[...t.providers.filters]}
                activeId={filter}
                onChange={setFilter}
                ariaLabel={t.providers.tabsAria}
              />
            </div>

            <m.div
              whileHover={{ y: -2 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="liquid-glass mt-8 rounded-2xl p-5"
            >
              <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--accent-ice)]">
                <Sparkle size={14} weight="fill" aria-hidden="true" />
                <span>{t.providers.terraTitle}</span>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                {t.providers.terraBodyPre}
                <strong className="font-medium text-[var(--text-primary)]">
                  {t.providers.terraBodyBold}
                </strong>
                {t.providers.terraBodyPost}
              </p>
            </m.div>
          </m.div>

          <div className="lg:col-span-8">
            <ul
              role="list"
              className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]"
            >
              <AnimatePresence mode="popLayout" initial={false}>
                {visible.map((provider, idx) => {
                  const Icon =
                    provider.category === "api"
                      ? Key
                      : provider.category === "subscription"
                        ? TerminalWindow
                        : Laptop;
                  return (
                    <m.li
                      key={provider.name}
                      layout
                      initial={{ opacity: 0, y: 14, scale: 0.985 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.985 }}
                      transition={{
                        type: "spring",
                        stiffness: 240,
                        damping: 28,
                        delay: Math.min(idx * 0.03, 0.16),
                      }}
                      whileHover={{ x: 4 }}
                      className="group grid grid-cols-1 items-baseline gap-2 py-5 transition-colors hover:bg-[var(--bg-surface)]/45 sm:grid-cols-12 sm:gap-6 sm:px-3"
                    >
                      <div className="flex items-center gap-2.5 sm:col-span-4">
                        <Icon
                          size={16}
                          weight="regular"
                          className="shrink-0 text-[var(--accent-ice)] transition-transform duration-200 group-hover:scale-110"
                          aria-hidden="true"
                        />
                        <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                          {provider.name}
                        </h3>
                      </div>

                      <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:col-span-5">
                        {provider.note}
                      </p>

                      <div className="flex items-center justify-between gap-2 sm:col-span-3 sm:flex-col sm:items-end">
                        <span className="font-mono text-[11px] text-[var(--text-muted)]">
                          {provider.categoryLabel}
                        </span>
                        <code className="font-mono text-xs text-[var(--text-secondary)]">
                          {provider.auth}
                        </code>
                      </div>
                    </m.li>
                  );
                })}
              </AnimatePresence>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
