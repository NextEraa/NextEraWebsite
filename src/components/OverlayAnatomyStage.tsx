import { useRef } from "react";
import { m, useScroll, useSpring, useTransform } from "framer-motion";

const layers = [
  {
    id: "main",
    tag: "01",
    title: "Ana kontrol penceresi",
    detail:
      "Tek kartta Konuş, Gemini, Mikrofon ve Durdur düğmeleri. Hemen altında GPT-6.1 Terra sağlayıcı seçimi ve ayrıntılı yönlendirme anahtarı durur.",
  },
  {
    id: "companion",
    tag: "02",
    title: "Yüzen mikrofon penceresi",
    detail:
      "Konuşurken veya canlı ekran açıkken sağ altta belirir. Sürüklenip masaüstünün istediğin köşesine bırakılabilir.",
  },
  {
    id: "note",
    tag: "03",
    title: "Ekran üstü yanıt kartı",
    detail:
      "Gemini Live’dan ilk metin geldiğinde yaklaşık 80 ms aralıkla güncellenir, tamamlandıktan 10 saniye sonra kapanır.",
  },
  {
    id: "guide",
    tag: "04",
    title: "Bağımsız hedef işareti",
    detail:
      "“Kaydet düğmesini okla göster” dediğinde sistem imlecine dokunmadan hedefi en fazla 8 saniye işaretler.",
  },
];

export function OverlayAnatomyStage() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.45,
  });

  // 3 phases: 0.00-0.14 assembled -> 0.14-0.66 exploded -> 0.66-0.95 magnetic reassembly
  const mainY = useTransform(smooth, [0, 0.14, 0.42, 0.66, 0.94], [0, 0, -40, -40, 0]);
  const mainScale = useTransform(smooth, [0, 0.14, 0.42, 0.66, 0.94], [1, 1, 0.86, 0.86, 1]);

  // Keep separated floating captures strictly inside the central corridor so callouts never overlap
  const orbX = useTransform(smooth, [0, 0.14, 0.44, 0.66, 0.94], [0, 0, 26, 26, 0]);
  const orbY = useTransform(smooth, [0, 0.14, 0.44, 0.66, 0.94], [0, 0, 24, 24, 0]);
  const orbRotate = useTransform(smooth, [0, 0.14, 0.44, 0.66, 0.94], [0, 0, 2.2, 2.2, 0]);

  const noteX = useTransform(smooth, [0, 0.14, 0.44, 0.66, 0.94], [0, 0, -24, -24, 0]);
  const noteY = useTransform(smooth, [0, 0.14, 0.44, 0.66, 0.94], [0, 0, 28, 28, 0]);
  const noteRotate = useTransform(smooth, [0, 0.14, 0.44, 0.66, 0.94], [0, 0, -1.4, -1.4, 0]);

  const guideOpacity = useTransform(smooth, [0.16, 0.32, 0.68, 0.84], [0, 1, 1, 0]);
  const guideScale = useTransform(smooth, [0.16, 0.34, 0.68, 0.84], [0.82, 1, 1, 0.9]);
  const calloutOpacity = useTransform(smooth, [0.2, 0.36, 0.66, 0.82], [0, 1, 1, 0]);
  const calloutLeftX = useTransform(smooth, [0.2, 0.36, 0.66, 0.82], [-14, 0, 0, -10]);
  const calloutRightX = useTransform(smooth, [0.2, 0.36, 0.66, 0.82], [14, 0, 0, 10]);
  const lineLength = useTransform(smooth, [0.18, 0.4, 0.66, 0.84], [0, 1, 1, 0]);
  const shadowScale = useTransform(smooth, [0, 0.14, 0.44, 0.66, 0.94], [1, 1, 0.84, 0.84, 1]);
  const haloOpacity = useTransform(smooth, [0, 0.14, 0.45, 0.72, 0.94], [0.35, 0.35, 0.9, 0.65, 0.95]);
  const progressBarScaleX = useTransform(smooth, [0, 1], [0.06, 1]);

  return (
    <section id="katmanlar" className="border-b border-[var(--border-subtle)]">
      {/* Desktop scroll-scrubbed stage */}
      <div ref={trackRef} className="relative hidden h-[280vh] lg:block">
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden px-6 xl:px-10">
          <m.div
            style={{ opacity: haloOpacity }}
            className="studio-spotlight pointer-events-none absolute inset-0"
            aria-hidden="true"
          />

          <div className="relative mx-auto w-full max-w-7xl">
            <div className="mb-7 flex items-end justify-between gap-8">
              <div>
                <p className="font-mono text-xs text-[var(--accent-ice)]">Masaüstü mimarisi</p>
                <h2 className="mt-1.5 font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
                  Dört ayrı Windows penceresi, tek akış
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)]">
                  Aşağı kaydırdıkça NextEra’nın birlikte çalıştırdığı katmanlar ayrılır. Ana
                  pencereyi simge durumuna küçültsen bile ses kısayolu ve ekran üstü yanıtlar
                  çalışmaya devam eder.
                </p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  Kaydırarak katmanları ayır
                </span>
                <div className="h-1 w-36 overflow-hidden rounded-full bg-[var(--border-subtle)]">
                  <m.div
                    style={{ scaleX: progressBarScaleX }}
                    className="h-full origin-left rounded-full bg-[var(--accent-ice)]"
                  />
                </div>
              </div>
            </div>

            <div className="relative mx-auto flex h-[540px] w-full max-w-[1220px] items-center justify-center">
              {/* Floor shadow ellipse */}
              <m.div
                style={{ scaleX: shadowScale }}
                className="pointer-events-none absolute bottom-5 h-10 w-[560px] rounded-full bg-black/45 blur-2xl"
                aria-hidden="true"
              />

              {/* Architectural SVG leader lines connecting outer callouts to central layers */}
              <svg
                viewBox="0 0 1220 540"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                {/* Main window -> top-left callout */}
                <m.path
                  d="M 365 135 L 292 108 L 240 108"
                  fill="none"
                  stroke="var(--accent-ice)"
                  strokeOpacity="0.55"
                  strokeWidth="1.25"
                  style={{ pathLength: lineLength }}
                />
                {/* Guide marker -> top-right callout */}
                <m.path
                  d="M 795 170 L 920 118 L 980 118"
                  fill="none"
                  stroke="var(--accent-ice)"
                  strokeOpacity="0.55"
                  strokeWidth="1.25"
                  style={{ pathLength: lineLength }}
                />
                {/* Reply card -> bottom-left callout */}
                <m.path
                  d="M 340 448 L 280 430 L 240 430"
                  fill="none"
                  stroke="var(--accent-ice)"
                  strokeOpacity="0.55"
                  strokeWidth="1.25"
                  style={{ pathLength: lineLength }}
                />
                {/* Companion orb -> bottom-right callout */}
                <m.path
                  d="M 875 435 L 934 430 L 980 430"
                  fill="none"
                  stroke="var(--accent-ice)"
                  strokeOpacity="0.55"
                  strokeWidth="1.25"
                  style={{ pathLength: lineLength }}
                />
              </svg>

              {/* Layer 1: Real main desktop window */}
              <m.div
                style={{ y: mainY, scale: mainScale }}
                className="relative z-10 w-[530px] overflow-hidden rounded-2xl border border-[var(--border-default)] bg-[#0c0c0f] shadow-[var(--shadow-window)]"
              >
                <img
                  src="/assets/app-main.png"
                  alt="NextEra ana kontrol penceresi"
                  width={1176}
                  height={828}
                  className="block h-auto w-full"
                />

                {/* Layer 4: On-screen target guide marker preview */}
                <m.div
                  style={{ opacity: guideOpacity, scale: guideScale }}
                  className="pointer-events-none absolute right-[15%] top-[35%] flex items-center gap-2"
                >
                  <span className="relative flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#66e4ff] bg-[#66e4ff]/10 shadow-[0_0_24px_rgba(102,228,255,0.45)]">
                    <span className="h-2 w-2 rounded-full bg-[#66e4ff]" />
                  </span>
                  <span className="rounded-md border border-[#66e4ff]/40 bg-[#07182d]/90 px-2 py-0.5 font-mono text-[11px] text-[#b9f3ff]">
                    guide.rs · 8 sn
                  </span>
                </m.div>
              </m.div>

              {/* Layer 2: Real transparent Companion Orb cutout (cleanly inside right-center corridor) */}
              <m.div
                style={{ x: orbX, y: orbY, rotate: orbRotate }}
                className="pointer-events-none absolute bottom-8 right-[24%] z-30"
              >
                <img
                  src="/assets/app-companion-orb.png"
                  alt="Yüzen NextEra mikrofon penceresi"
                  width={170}
                  height={181}
                  className="w-32 drop-shadow-[0_20px_34px_rgba(0,0,0,0.65)]"
                />
              </m.div>

              {/* Layer 3: Real transparent Reply Card cutout (cleanly inside left-center corridor) */}
              <m.div
                style={{ x: noteX, y: noteY, rotate: noteRotate }}
                className="pointer-events-none absolute bottom-10 left-[25%] z-20"
              >
                <img
                  src="/assets/app-reply-card.png"
                  alt="Ekran üstü NextEra yanıt kartı"
                  width={476}
                  height={88}
                  className="w-[315px] drop-shadow-[0_18px_30px_rgba(0,0,0,0.6)]"
                />
              </m.div>

              {/* Callout badges positioned strictly in outer columns (zero overlap) */}
              <m.div
                style={{ opacity: calloutOpacity, x: calloutLeftX }}
                className="pointer-events-none absolute left-0 top-10 w-[232px] rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)]/95 p-4 text-left shadow-[var(--shadow-card)]"
              >
                <span className="font-mono text-[11px] text-[var(--accent-ice)]">{layers[0].tag}</span>
                <p className="mt-0.5 font-display text-xs font-semibold text-[var(--text-primary)]">
                  {layers[0].title}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {layers[0].detail}
                </p>
              </m.div>

              <m.div
                style={{ opacity: calloutOpacity, x: calloutRightX }}
                className="pointer-events-none absolute right-0 top-10 w-[232px] rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)]/95 p-4 text-left shadow-[var(--shadow-card)]"
              >
                <span className="font-mono text-[11px] text-[var(--accent-ice)]">{layers[3].tag}</span>
                <p className="mt-0.5 font-display text-xs font-semibold text-[var(--text-primary)]">
                  {layers[3].title}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {layers[3].detail}
                </p>
              </m.div>

              <m.div
                style={{ opacity: calloutOpacity, x: calloutLeftX }}
                className="pointer-events-none absolute bottom-10 left-0 w-[232px] rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)]/95 p-4 text-left shadow-[var(--shadow-card)]"
              >
                <span className="font-mono text-[11px] text-[var(--accent-ice)]">{layers[2].tag}</span>
                <p className="mt-0.5 font-display text-xs font-semibold text-[var(--text-primary)]">
                  {layers[2].title}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {layers[2].detail}
                </p>
              </m.div>

              <m.div
                style={{ opacity: calloutOpacity, x: calloutRightX }}
                className="pointer-events-none absolute bottom-10 right-0 w-[232px] rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)]/95 p-4 text-left shadow-[var(--shadow-card)]"
              >
                <span className="font-mono text-[11px] text-[var(--accent-ice)]">{layers[1].tag}</span>
                <p className="mt-0.5 font-display text-xs font-semibold text-[var(--text-primary)]">
                  {layers[1].title}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {layers[1].detail}
                </p>
              </m.div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile / tablet clean stacked version */}
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:hidden">
        <p className="font-mono text-xs text-[var(--accent-ice)]">Masaüstü mimarisi</p>
        <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
          Dört ayrı Windows penceresi, tek akış
        </h2>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)]">
          Ana pencereyi simge durumuna küçültsen bile ses kısayolu ve ekran üstü yanıtlar çalışmaya
          devam eder.
        </p>

        <div className="mt-8 flex flex-col items-center gap-6 rounded-2xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-5">
          <img
            src="/assets/app-main.png"
            alt="NextEra ana kontrol penceresi"
            width={1176}
            height={828}
            className="w-full rounded-xl border border-[var(--border-subtle)]"
          />
          <img
            src="/assets/app-reply-card.png"
            alt="Ekran üstü NextEra yanıt kartı"
            width={476}
            height={88}
            className="w-full max-w-md"
          />
          <img
            src="/assets/app-companion-orb.png"
            alt="Yüzen NextEra mikrofon penceresi"
            width={170}
            height={181}
            className="w-32"
          />
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {layers.map((layer) => (
            <div
              key={layer.id}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
            >
              <span className="font-mono text-[11px] text-[var(--accent-ice)]">{layer.tag}</span>
              <h3 className="mt-0.5 font-display text-sm font-semibold text-[var(--text-primary)]">
                {layer.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {layer.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
