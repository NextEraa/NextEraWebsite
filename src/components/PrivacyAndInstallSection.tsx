import { useRef, useState } from "react";
import { AnimatePresence, m, useScroll, useSpring, useTransform } from "framer-motion";
import {
  Check,
  Copy,
  Cursor,
  DownloadSimple,
  Eye,
  LockKey,
  TerminalWindow,
} from "@phosphor-icons/react";
import { MagneticLink } from "./kit/MagneticButton";

const PRIVACY_ITEMS = [
  {
    icon: LockKey,
    title: "Anahtarlar yalnız bellekte",
    body: "API anahtarları uygulama açık olduğu sürece bellekte tutulur, düz metin olarak diske yazılmaz.",
  },
  {
    icon: Eye,
    title: "Önce yerel önizleme, en fazla 1 kare/sn",
    body: "Pencere seçtiğinde görüntü hemen dışarı gitmez. Canlı aktarım onay kutusuyla başlar ve saniyede en fazla 1 JPEG karesi gönderilir.",
  },
  {
    icon: Cursor,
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
  const panelRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: panelRef,
    offset: ["start end", "center center"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 150, damping: 26 });
  const panelY = useTransform(smooth, [0, 1], [28, 0]);
  const panelRotateX = useTransform(smooth, [0, 1], [6, 0]);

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
      className="relative overflow-x-clip py-24 sm:py-32"
    >
      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <m.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ type: "spring", stiffness: 170, damping: 26 }}
            >
              <p className="font-mono text-xs text-[var(--accent-ice)]">Gizlilik ve sınırlar</p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tighter text-[var(--text-primary)]">
                Ne gönderildiği her an belli.
              </h2>
            </m.div>

            <ul
              role="list"
              className="mt-8 divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]"
            >
              {PRIVACY_ITEMS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <m.li
                    key={item.title}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      type: "spring",
                      stiffness: 180,
                      damping: 26,
                      delay: idx * 0.07,
                    }}
                    className="group flex gap-4 py-5"
                  >
                    <Icon
                      size={18}
                      weight="regular"
                      className="mt-0.5 shrink-0 text-[var(--accent-ice)] transition-transform duration-200 group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {item.body}
                      </p>
                    </div>
                  </m.li>
                );
              })}
            </ul>
          </div>

          <div ref={panelRef} className="lg:col-span-7">
            <m.div
              style={{ y: panelY, rotateX: panelRotateX, transformPerspective: 1200 }}
              className="liquid-glass rounded-[22px] p-6 will-change-transform sm:p-9"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-xs text-[var(--accent-ice)]">Windows kurulumu</p>
                  <h2
                    id="install-heading"
                    className="mt-2 font-display text-2xl font-semibold tracking-tighter text-[var(--text-primary)] sm:text-3xl"
                  >
                    Tek çalıştırılabilir dosya ya da kaynak kod.
                  </h2>
                </div>
                <m.img
                  src="/assets/nextera-logo.png"
                  alt=""
                  width={42}
                  height={42}
                  whileHover={{ rotate: 12, scale: 1.08 }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  className="hidden h-10 w-10 shrink-0 object-contain sm:block"
                />
              </div>

              <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-[var(--text-secondary)]">
                Hazır <code className="font-mono text-[var(--text-primary)]">nextera.exe</code>{" "}
                paketi Windows 10/11 üzerinde Microsoft Edge WebView2 Runtime ile doğrudan açılır.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <MagneticLink
                  href="https://github.com/NextEraa/NextEra/releases"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-cta)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-cta-fg)] transition-opacity hover:opacity-90"
                >
                  <DownloadSimple size={16} weight="bold" aria-hidden="true" />
                  <span>Windows sürümünü indir</span>
                </MagneticLink>

                <MagneticLink
                  href="https://github.com/NextEraa/NextEra"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-default)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]"
                >
                  <TerminalWindow size={16} weight="regular" aria-hidden="true" />
                  <span>GitHub deposunu aç</span>
                </MagneticLink>
              </div>

              <div className="mt-7 space-y-3 border-t border-[var(--border-subtle)] pt-6">
                {COMMANDS.map((item) => {
                  const isCopied = copiedId === item.id;
                  return (
                    <div
                      key={item.id}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-code)] p-3.5 transition-colors hover:border-[var(--border-default)]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs text-[var(--text-muted)]">{item.label}</span>
                        <button
                          type="button"
                          onClick={() => void handleCopy(item.id, item.command)}
                          aria-label={`${item.command} komutunu kopyala`}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--border-default)] hover:text-[var(--text-primary)] active:scale-[0.95]"
                        >
                          <AnimatePresence mode="wait" initial={false}>
                            {isCopied ? (
                              <m.span
                                key="copied"
                                initial={{ opacity: 0, scale: 0.7 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.7 }}
                                transition={{ type: "spring", stiffness: 420, damping: 20 }}
                                className="inline-flex items-center gap-1.5"
                              >
                                <Check
                                  size={13}
                                  weight="bold"
                                  className="text-[var(--status-live)]"
                                  aria-hidden="true"
                                />
                                <span>Kopyalandı</span>
                              </m.span>
                            ) : (
                              <m.span
                                key="copy"
                                initial={{ opacity: 0, scale: 0.7 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.7 }}
                                transition={{ type: "spring", stiffness: 420, damping: 24 }}
                                className="inline-flex items-center gap-1.5"
                              >
                                <Copy size={13} weight="regular" aria-hidden="true" />
                                <span>Kopyala</span>
                              </m.span>
                            )}
                          </AnimatePresence>
                        </button>
                      </div>
                      <pre className="mt-2 overflow-x-auto font-mono text-sm text-[var(--text-primary)]">
                        <code>{item.command}</code>
                      </pre>
                    </div>
                  );
                })}
              </div>
            </m.div>
          </div>
        </div>
      </div>
    </section>
  );
}
