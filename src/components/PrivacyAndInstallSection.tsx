import { useState } from "react";
import { m } from "framer-motion";
import { Check, Copy, Download, Eye, Lock, MousePointer2, Terminal } from "lucide-react";
import { SpotlightCard } from "./kit/SpotlightCard";

const PRIVACY_ITEMS = [
  {
    icon: Lock,
    title: "Anahtarlar yalnız bellekte",
    body: "API anahtarları uygulama açık olduğu sürece bellekte tutulur, düz metin olarak diske yazılmaz.",
  },
  {
    icon: Eye,
    title: "Önce yerel önizleme, en fazla 1 kare/sn",
    body: "Pencere seçtiğinde görüntü hemen dışarı gitmez. Canlı aktarım onay kutusuyla başlar ve saniyede en fazla 1 JPEG karesi gönderilir.",
  },
  {
    icon: MousePointer2,
    title: "Fare kontrolü hep sende",
    body: "Ekranda düğme işaretlenirken geçici bir ok çizilir; sistem imleci hareket etmez ve senin yerine tıklama yapılmaz.",
  },
];

const COMMANDS = [
  {
    id: "desktop",
    label: "Kaynak koddan masaüstü uygulaması",
    command: "cargo run --locked",
  },
  {
    id: "headless",
    label: "Yalnızca yerel arka plan hizmeti",
    command: "cargo run --locked -- --headless",
  },
];

export function PrivacyAndInstallSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  async function handleCopy(id: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 1800);
    } catch {
      setCopiedId(null);
    }
  }

  return (
    <section
      id="kurulum"
      aria-labelledby="install-heading"
      className="relative overflow-x-clip py-20 sm:py-28"
    >
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Privacy & Permissions */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs text-[var(--accent-ice)]">Gizlilik ve sınırlar</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
              Ne gönderildiği her an belli.
            </h2>

            <div className="mt-6 space-y-3.5">
              {PRIVACY_ITEMS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <m.div
                    key={item.title}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.36,
                      delay: idx * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <SpotlightCard className="p-4">
                      <div className="flex gap-3.5">
                        <Icon
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-ice)]"
                          aria-hidden="true"
                        />
                        <div>
                          <h3 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                            {item.body}
                          </p>
                        </div>
                      </div>
                    </SpotlightCard>
                  </m.div>
                );
              })}
            </div>
          </div>

          {/* Windows Install */}
          <div className="lg:col-span-7">
            <SpotlightCard className="p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-xs text-[var(--accent-ice)]">Windows kurulumu</p>
                  <h2
                    id="install-heading"
                    className="mt-2 font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl"
                  >
                    Tek çalıştırılabilir dosya ya da kaynak kod.
                  </h2>
                </div>
                <img
                  src="/assets/nextera-logo.png"
                  alt=""
                  width={42}
                  height={42}
                  className="hidden h-10 w-10 shrink-0 object-contain sm:block"
                />
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                Hazır <code className="font-mono text-[var(--text-primary)]">nextera.exe</code>{" "}
                paketi Windows 10/11 üzerinde Microsoft Edge WebView2 Runtime ile doğrudan açılır.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="https://github.com/NextEraa/NextEra/releases"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-cta)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-cta-fg)] transition-opacity hover:opacity-90"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Windows sürümünü indir
                </a>
                <a
                  href="https://github.com/NextEraa/NextEra"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-default)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]"
                >
                  <Terminal className="h-4 w-4" aria-hidden="true" />
                  GitHub deposunu aç
                </a>
              </div>

              <div className="mt-6 space-y-3 border-t border-[var(--border-subtle)] pt-6">
                {COMMANDS.map((item) => {
                  const isCopied = copiedId === item.id;
                  return (
                    <div
                      key={item.id}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-code)] p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs text-[var(--text-muted)]">{item.label}</span>
                        <button
                          type="button"
                          onClick={() => void handleCopy(item.id, item.command)}
                          aria-label={`${item.command} komutunu kopyala`}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--border-default)] hover:text-[var(--text-primary)]"
                        >
                          {isCopied ? (
                            <>
                              <Check
                                className="h-3.5 w-3.5 text-[var(--status-live)]"
                                aria-hidden="true"
                              />
                              Kopyalandı
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              Kopyala
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="mt-2 overflow-x-auto font-mono text-sm text-[var(--text-primary)]">
                        <code>{item.command}</code>
                      </pre>
                    </div>
                  );
                })}
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}
