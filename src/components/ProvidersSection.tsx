import { useRef, useState } from "react";
import { m, useScroll, useSpring, useTransform } from "framer-motion";
import { KeyRound, Terminal, Laptop, Sparkles } from "lucide-react";

type ProviderCategory = "all" | "api" | "subscription" | "local";

interface ProviderItem {
  name: string;
  category: Exclude<ProviderCategory, "all">;
  categoryLabel: string;
  auth: string;
  note: string;
}

const PROVIDERS: ProviderItem[] = [
  {
    name: "Gemini Live",
    category: "api",
    categoryLabel: "API",
    auth: "Gemini API anahtarı",
    note: "Canlı ekran paylaşımı, sesli soru ve 80 ms ekran yanıt akışının ana motoru.",
  },
  {
    name: "OpenAI",
    category: "api",
    categoryLabel: "API",
    auth: "OpenAI API anahtarı",
    note: "Standart sohbet yanıtları ve GPT-6.1 Terra arka plan incelemeleri için.",
  },
  {
    name: "Qwen",
    category: "api",
    categoryLabel: "API",
    auth: "DashScope API anahtarı",
    note: "Alternatif bulut model seçeneği olarak doğrudan API ile bağlanır.",
  },
  {
    name: "ChatGPT · Codex",
    category: "subscription",
    categoryLabel: "Abonelik",
    auth: "codex login status",
    note: "Mevcut Codex CLI oturumunu kullanır; ek API anahtarı girmeden Terra çalıştırabilir.",
  },
  {
    name: "Google · Antigravity",
    category: "subscription",
    categoryLabel: "Abonelik",
    auth: "agy login --status",
    note: "Yerel Antigravity oturumunu okuyarak Google modellerine bağlanır.",
  },
  {
    name: "Qwen Code",
    category: "subscription",
    categoryLabel: "Abonelik",
    auth: "Qwen Code /auth",
    note: "Qwen Code CLI oturumuyla doğrudan çalışır.",
  },
  {
    name: "Ollama",
    category: "local",
    categoryLabel: "Yerel",
    auth: "http://127.0.0.1:11434",
    note: "Kendi bilgisayarındaki açık modelleri tamamen yerel ağda kullanır.",
  },
];

const FILTERS: { id: ProviderCategory; label: string }[] = [
  { id: "all", label: "Tümü (7)" },
  { id: "api", label: "API" },
  { id: "subscription", label: "Abonelikler" },
  { id: "local", label: "Yerel" },
];

export function ProvidersSection() {
  const [filter, setFilter] = useState<ProviderCategory>("all");
  const terraRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: terraRef,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.45 });
  const previewY = useTransform(smooth, [0, 0.5, 1], [24, 0, -20]);
  const previewScale = useTransform(smooth, [0, 0.5, 1], [0.96, 1, 0.99]);

  const visible =
    filter === "all" ? PROVIDERS : PROVIDERS.filter((item) => item.category === filter);

  return (
    <section
      id="saglayicilar"
      aria-labelledby="providers-heading"
      className="relative overflow-x-clip border-b border-[var(--border-subtle)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <m.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <p className="font-mono text-xs text-[var(--accent-ice)]">Sağlayıcılar</p>
            <h2
              id="providers-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl"
            >
              Kendi anahtarınla, mevcut aboneliğinle ya da yerelde.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
              NextEra seni tek bir modele kilitlemez. İstersen API anahtarı gir, istersen
              bilgisayarda zaten açık olan CLI oturumlarını kullan.
            </p>
          </m.div>

          <div
            role="tablist"
            aria-label="Sağlayıcı kategorileri"
            className="inline-flex flex-wrap gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1"
          >
            {FILTERS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "bg-[var(--accent-cta)] text-[var(--accent-cta-fg)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((provider, idx) => {
            const Icon =
              provider.category === "api"
                ? KeyRound
                : provider.category === "subscription"
                  ? Terminal
                  : Laptop;
            return (
              <m.div
                key={provider.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.36,
                  delay: Math.min(idx * 0.045, 0.25),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-colors hover:border-[var(--border-default)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                      {provider.name}
                    </h3>
                    <span className="inline-flex items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                      <Icon className="h-3 w-3" aria-hidden="true" />
                      {provider.categoryLabel}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {provider.note}
                  </p>
                </div>

                <div className="mt-4 border-t border-[var(--border-subtle)] pt-3">
                  <code className="font-mono text-xs text-[var(--text-muted)]">
                    {provider.auth}
                  </code>
                </div>
              </m.div>
            );
          })}
        </div>

        {/* Dedicated GPT-6.1 Terra + live app window visual card */}
        <div
          ref={terraRef}
          className="mt-10 grid grid-cols-1 items-center gap-6 rounded-2xl border border-[var(--border-default)] bg-[var(--bg-code)] p-6 lg:grid-cols-12 lg:p-8"
        >
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--accent-ice)]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Arka plan inceleme · GPT-6.1 Terra
            </div>
            <h3 className="mt-2.5 font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
              Kısa sorular anında, uzun incelemeler arka planda.
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              Ayarlardan{" "}
              <strong className="font-medium text-[var(--text-primary)]">
                “Ayrıntılı incelemeleri Terra’ya yönlendir”
              </strong>{" "}
              seçeneğini açtığında, karmaşık kod veya hata analizleri konuşma sırasında arka planda
              Terra’ya devredilir. Görüntü aktarımı ve ek ücret uyarısı uygulama içinde açıkça
              gösterilir; proje klasörü seçilmemişse geçici bir çalışma klasörü kullanılır.
            </p>
          </div>

          <m.div
            style={{ y: previewY, scale: previewScale }}
            className="overflow-hidden rounded-xl border border-[var(--border-default)] bg-[#0c0c0f] shadow-[var(--shadow-card)] lg:col-span-6"
          >
            <img
              src="/assets/app-main.png"
              alt="NextEra sol kenar sağlayıcı listesi ve GPT-6.1 Terra yönlendirme paneli"
              width={1176}
              height={828}
              className="block h-auto w-full"
            />
          </m.div>
        </div>
      </div>
    </section>
  );
}
