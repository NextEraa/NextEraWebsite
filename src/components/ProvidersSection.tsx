import { useState } from "react";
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

  const visible =
    filter === "all" ? PROVIDERS : PROVIDERS.filter((item) => item.category === filter);

  return (
    <section
      id="saglayicilar"
      aria-labelledby="providers-heading"
      className="border-t border-[var(--border-subtle)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[var(--accent-ice)]">Sağlayıcılar</p>
            <h2
              id="providers-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl"
            >
              Kendi anahtarınla, mevcut aboneliğinle ya da yerelde.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
              NextEra seni tek bir modele kilitlemez. İstersen API anahtarı gir, istersen bilgisayarda zaten açık olan CLI oturumlarını kullan.
            </p>
          </div>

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
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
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
          {visible.map((provider) => {
            const Icon =
              provider.category === "api"
                ? KeyRound
                : provider.category === "subscription"
                  ? Terminal
                  : Laptop;
            return (
              <div
                key={provider.name}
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
              </div>
            );
          })}
        </div>

        {/* Dedicated GPT-6.1 Terra note */}
        <div className="mt-6 rounded-2xl border border-[var(--border-default)] bg-[var(--bg-code)] p-5 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--accent-ice)]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Arka plan inceleme · GPT-6.1 Terra
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                Ayarlardan <strong className="font-medium text-[var(--text-primary)]">“Ayrıntılı incelemeleri Terra’ya yönlendir”</strong> seçeneğini açtığında, karmaşık kod veya hata analizleri konuşma sırasında arka planda Terra’ya devredilir. Görüntü aktarımı ve ek ücret uyarısı uygulama içinde açıkça gösterilir; proje klasörü seçilmemişse geçici bir çalışma klasörü kullanılır.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
