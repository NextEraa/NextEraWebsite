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
    stiffness: 135,
    damping: 25,
    mass: 0.45,
  });

  // 3-phase 3D exploded choreography: Assembled -> Exploded 3D Anatomy -> Magnetic Reassembly
  const mainY = useTransform(smooth, [0, 0.14, 0.44, 0.66, 0.94], [0, 0, -44, -44, 0]);
  const mainScale = useTransform(smooth, [0, 0.14, 0.44, 0.66, 0.94], [1, 1, 0.85, 0.85, 1]);
  const mainRotateX = useTransform(smooth, [0, 0.14, 0.44, 0.66, 0.94], [0, 0, 7, 7, 0]);

  const orbX = useTransform(smooth, [0, 0.14, 0.44, 0.66, 0.94], [0, 0, 28, 28, 0]);
  const orbY = useTransform(smooth, [0, 0.14, 0.44, 0.66, 0.94], [0, 0, 26, 26, 0]);
  const orbRotate = useTransform(smooth, [0, 0.14, 0.44, 0.66, 0.94], [0, 0, 3.2, 3.2, 0]);
  const orbScale = useTransform(smooth, [0, 0.14, 0.44, 0.66, 0.94], [1, 1, 1.06, 1.06, 1]);

  const noteX = useTransform(smooth, [0, 0.14, 0.44, 0.66, 0.94], [0, 0, -24, -24, 0]);
  const noteY = useTransform(smooth, [0, 0.14, 0.44, 0.66, 0.94], [0, 0, 30, 30, 0]);
  const noteRotate = useTransform(smooth, [0, 0.14, 0.44, 0.66, 0.94], [0, 0, -2, -2, 0]);
  const noteScale = useTransform(smooth, [0, 0.14, 0.44, 0.66, 0.94], [1, 1, 1.04, 1.04, 1]);

  const calloutOpacity = useTransform(smooth, [0.18, 0.34, 0.66, 0.82], [0, 1, 1, 0]);
  const calloutLeftX = useTransform(smooth, [0.18, 0.34, 0.66, 0.82], [-22, 0, 0, -16]);
  const calloutRightX = useTransform(smooth, [0.18, 0.34, 0.66, 0.82], [22, 0, 0, 16]);
  const lineLength = useTransform(smooth, [0.16, 0.38, 0.66, 0.84], [0, 1, 1, 0]);
  const nodeOpacity = useTransform(smooth, [0.3, 0.42, 0.64, 0.78], [0, 1, 1, 0]);
  const shadowScale = useTransform(smooth, [0, 0.14, 0.44, 0.66, 0.94], [1, 1, 0.82, 0.82, 1]);
  const haloOpacity = useTransform(smooth, [0, 0.14, 0.45, 0.72, 0.94], [0.35, 0.35, 0.95, 0.65, 1]);
  const progressBarScaleX = useTransform(smooth, [0, 1], [0.06, 1]);

  return (
    <section id="katmanlar" className="border-b border-[var(--border-subtle)]">
      {/* Desktop scroll-scrubbed 3D stage */}
      <div ref={trackRef} className="relative hidden h-[290vh] lg:block">
        <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden px-6 xl:px-10">
          <m.div
            style={{ opacity: haloOpacity }}
            className="studio-spotlight pointer-events-none absolute inset-0"
            aria-hidden="true"
          />

          <div className="relative mx-auto w-full max-w-[1400px]">
            <div className="mb-7 flex items-end justify-between gap-8">
              <div>
                <p className="font-mono text-xs text-[var(--accent-ice)]">Masaüstü mimarisi</p>
                <h2 className="mt-1.5 font-display text-3xl font-semibold tracking-tighter text-[var(--text-primary)]">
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

            <div className="relative mx-auto flex h-[540px] w-full max-w-[1240px] items-center justify-center">
              {/* Dynamic floor shadow ellipse */}
              <m.div
                style={{ scaleX: shadowScale }}
                className="pointer-events-none absolute bottom-5 h-10 w-[560px] rounded-full bg-black/45 blur-2xl"
                aria-hidden="true"
              />

              {/* Architectural SVG leader lines + glowing anchor nodes */}
              <svg
                viewBox="0 0 1240 540"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <m.path
                  d="M 375 135 L 296 108 L 242 108"
                  fill="none"
                  stroke="var(--accent-ice)"
                  strokeOpacity="0.55"
                  strokeWidth="1.25"
                  style={{ pathLength: lineLength }}
                />
                <m.path
                  d="M 805 170 L 936 118 L 998 118"
                  fill="none"
                  stroke="var(--accent-ice)"
                  strokeOpacity="0.55"
                  strokeWidth="1.25"
                  style={{ pathLength: lineLength }}
                />
                <m.path
                  d="M 346 448 L 284 430 L 242 430"
                  fill="none"
                  stroke="var(--accent-ice)"
                  strokeOpacity="0.55"
                  strokeWidth="1.25"
                  style={{ pathLength: lineLength }}
                />
                <m.path
                  d="M 890 435 L 950 430 L 998 430"
                  fill="none"
                  stroke="var(--accent-ice)"
                  strokeOpacity="0.55"
                  strokeWidth="1.25"
                  style={{ pathLength: lineLength }}
                />
                <m.circle cx="375" cy="135" r="3.5" fill="var(--accent-ice)" style={{ opacity: nodeOpacity }} />
                <m.circle cx="805" cy="170" r="3.5" fill="var(--accent-ice)" style={{ opacity: nodeOpacity }} />
                <m.circle cx="346" cy="448" r="3.5" fill="var(--accent-ice)" style={{ opacity: nodeOpacity }} />
                <m.circle cx="890" cy="435" r="3.5" fill="var(--accent-ice)" style={{ opacity: nodeOpacity }} />
              </svg>

              {/* Layer 1: Real main desktop window with 3D perspective */}
              <m.div
                style={{
                  y: mainY,
                  scale: mainScale,
                  rotateX: mainRotateX,
                  transformPerspective: 1300,
                }}
                className="relative z-10 w-[530px] overflow-hidden rounded-2xl border border-[var(--border-default)] bg-[#090a0d] shadow-[var(--shadow-window)] will-change-transform"
              >
                <img
                  src="/assets/app-main.png"
                  alt="NextEra ana kontrol penceresi"
                  width={1176}
                  height={828}
                  className="block h-auto w-full"
                />
              </m.div>

              {/* Layer 2: Real transparent Companion Orb cutout with gentle living float */}
              <m.div
                style={{ x: orbX, y: orbY, rotate: orbRotate, scale: orbScale }}
                className="pointer-events-none absolute bottom-8 right-[24%] z-30 will-change-transform"
              >
                <m.img
                  src="/assets/app-companion-orb.png"
                  alt="Yüzen NextEra mikrofon penceresi"
                  width={170}
                  height={181}
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
                  className="w-32 drop-shadow-[0_20px_34px_rgba(0,0,0,0.65)]"
                />
              </m.div>

              {/* Layer 3: Real transparent Reply Card cutout */}
              <m.div
                style={{ x: noteX, y: noteY, rotate: noteRotate, scale: noteScale }}
                className="pointer-events-none absolute bottom-10 left-[25%] z-20 will-change-transform"
              >
                <img
                  src="/assets/app-reply-card.png"
                  alt="Ekran üstü NextEra yanıt kartı"
                  width={476}
                  height={88}
                  className="w-[315px] drop-shadow-[0_18px_30px_rgba(0,0,0,0.6)]"
                />
              </m.div>

              {/* Liquid-glass callout badges in outer columns */}
              <m.div
                style={{ opacity: calloutOpacity, x: calloutLeftX }}
                className="liquid-glass pointer-events-none absolute left-0 top-10 w-[232px] rounded-xl p-4 text-left"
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
                className="liquid-glass pointer-events-none absolute right-0 top-10 w-[232px] rounded-xl p-4 text-left"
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
                className="liquid-glass pointer-events-none absolute bottom-10 left-0 w-[232px] rounded-xl p-4 text-left"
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
                className="liquid-glass pointer-events-none absolute bottom-10 right-0 w-[232px] rounded-xl p-4 text-left"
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
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:hidden">
        <p className="font-mono text-xs text-[var(--accent-ice)]">Masaüstü mimarisi</p>
        <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-tighter text-[var(--text-primary)] sm:text-3xl">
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
