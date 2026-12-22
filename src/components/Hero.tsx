import { useState } from "react";
import { m } from "framer-motion";
import { Download, Terminal } from "lucide-react";

type PreviewView = "app" | "desktop";

export function Hero() {
  const [view, setView] = useState<PreviewView>("app");

  return (
    <section className="relative overflow-hidden border-b border-[var(--border-subtle)]">
      <div className="studio-spotlight pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-14 sm:px-8 sm:pt-20 lg:pb-24 lg:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <m.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--status-live)]" aria-hidden="true" />
              <span>Windows 10 / 11 · Rust + WebView2</span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.08] tracking-[-0.035em] text-[var(--text-primary)] sm:text-5xl">
              Sorunu sesli sor.
              <br />
              Yanıtı masaüstünde oku.
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-[var(--text-secondary)]">
              Bir hata mesajına takıldığında kısayola basıp konuşursun. Canlı ekran açıksa Gemini
              Live paylaştığın pencereyi görür, NextEra yanıtı alttaki uygulamayı bölmeden
              masaüstündeki uygun bir boşluğa yazar.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#kurulum"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--accent-cta)] px-5 text-sm font-semibold text-[var(--accent-cta-fg)] transition-opacity hover:opacity-90"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Kurulumu gör</span>
              </a>
              <a
                href="#nasil-calisir"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)] px-5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]"
              >
                <Terminal className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
                <span>Nasıl kullanılır</span>
              </a>
            </div>

            <dl className="mt-9 grid grid-cols-3 gap-4 border-t border-[var(--border-subtle)] pt-6 text-xs">
              <div>
                <dt className="text-[var(--text-muted)]">Konuşma kısayolu</dt>
                <dd className="mt-1 font-mono font-medium text-[var(--text-primary)]">
                  Ctrl+Alt+Space
                </dd>
              </div>
              <div>
                <dt className="text-[var(--text-muted)]">Canlı kare sınırı</dt>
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
            </dl>
          </m.div>

          <m.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <div
                role="tablist"
                aria-label="Uygulama görünümü"
                className="inline-flex rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)] p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={view === "app"}
                  onClick={() => setView("app")}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    view === "app"
                      ? "bg-[var(--accent-cta)] text-[var(--accent-cta-fg)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  Uygulama penceresi
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={view === "desktop"}
                  onClick={() => setView("desktop")}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    view === "desktop"
                      ? "bg-[var(--accent-cta)] text-[var(--accent-cta-fg)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  Masaüstü yerleşimi
                </button>
              </div>
              <span className="hidden font-mono text-xs text-[var(--text-muted)] sm:inline">
                Gerçek Windows derlemesinden yakalandı
              </span>
            </div>

            <div className="relative">
              <div
                className="overflow-hidden rounded-2xl border border-[var(--border-default)] bg-[#0c0c0f]"
                style={{ boxShadow: "var(--shadow-window)" }}
              >
                {view === "app" ? (
                  <img
                    src="/assets/app-main.png"
                    alt="NextEra masaüstü ana penceresi: sol kenarda sağlayıcılar, ortada tek kartlı sesli kontrol ve GPT-6.1 Terra ayarları"
                    width={1176}
                    height={828}
                    className="block h-auto w-full"
                  />
                ) : (
                  <img
                    src="/assets/desktop-overlay.png"
                    alt="NextEra'nın açık pencerenin yanındaki boş alana yazılı yanıt yerleştirmesi"
                    width={1200}
                    height={750}
                    className="block h-auto w-full"
                  />
                )}
              </div>

              {view === "app" && (
                <img
                  src="/assets/app-companion-orb.png"
                  alt="Sağ altta yüzen NextEra mikrofon simgesi ve kısayol etiketi"
                  width={170}
                  height={181}
                  className="pointer-events-none absolute -bottom-7 -right-3 hidden w-32 drop-shadow-[0_18px_28px_rgba(0,0,0,0.55)] sm:block md:w-36"
                />
              )}
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}
