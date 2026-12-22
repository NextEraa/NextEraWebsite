import { useRef, useState } from "react";
import { AnimatePresence, m, useScroll, useSpring, useTransform } from "framer-motion";
import { Mic, MousePointerClick, Cpu, Keyboard, ShieldCheck, Square } from "lucide-react";

interface VoiceScenario {
  id: string;
  label: string;
  spoken: string;
  route: string;
  onScreen: string;
  detail: string;
  badge: string;
  visualCaption: string;
}

const SCENARIOS: VoiceScenario[] = [
  {
    id: "explain",
    label: "Hata sor",
    spoken: "“Bu hata ne anlama geliyor?”",
    route: "Gemini Live",
    onScreen: "Ekran kartında kısa yanıt akışı",
    detail:
      "Yanıt sesli okunmaz; masaüstünün üzerinde 80 ms aralıkla yazılı olarak akar ve iş bitince 10 saniye içinde kendiliğinden kaybolur.",
    badge: "80 ms akış · 10 sn kapanış",
    visualCaption: "Açık pencerenin yanına yerleştirilen canlı ekran yanıtı",
  },
  {
    id: "pointer",
    label: "Ekranda göster",
    spoken: "“Kaydet düğmesini okla göster.”",
    route: "Hedef işareti katmanı",
    onScreen: "8 saniyelik geçici ok",
    detail:
      "İstediğin düğmenin veya alanın yanında geçici bir hedef işareti belirir. Sistem imleci yerinden oynamaz, tıklama kontrolü tamamen sende kalır.",
    badge: "8 sn işaret · Fareye dokunmaz",
    visualCaption: "Sistem imlecine dokunmadan hedefi gösteren geçici işaret",
  },
  {
    id: "terra",
    label: "Terra’ya devret",
    spoken: "“Terra, bu hatanın kaynağını incele.”",
    route: "GPT-6.1 Terra",
    onScreen: "Arka planda derin inceleme",
    detail:
      "Uzun kod veya proje incelemesi gerektiğinde görev GPT-6.1 Terra’ya aktarılır. Codex aboneliği veya OpenAI API anahtarı üzerinden çalışır.",
    badge: "Arka plan · Proje odaklı",
    visualCaption: "Arka planda çalışan derin inceleme akışı",
  },
];

const FLOW_STEPS = [
  {
    step: "01",
    title: "Gemini anahtarını bağla",
    text: "Uygulama açıldığında Gemini API anahtarını gir. Anahtar diske yazılmaz, yalnızca oturum boyunca bellekte tutulur.",
    icon: ShieldCheck,
  },
  {
    step: "02",
    title: "Pencereyi seç ve paylaş",
    text: "Önce yerel önizleme açılır. Canlı akış ancak “Gemini Live’a sürekli gönder” kutusunu işaretlediğinde başlar.",
    icon: MousePointerClick,
  },
  {
    step: "03",
    title: "Kısayolla veya simgeyle konuş",
    text: "Ctrl+Alt+Space tuşlarına bas ya da yüzen mikrofon simgesine tıkla. Tek seferde 30 saniyeye kadar konuşabilirsin.",
    icon: Mic,
  },
  {
    step: "04",
    title: "Anında durdur veya iptal et",
    text: "Onay kutusunu kaldırdığında aktarım kesilir. Ctrl+Alt+Backspace ya da Durdur düğmesi tüm akışı tek hamlede iptal eder.",
    icon: Square,
  },
];

const TIMINGS = [
  { value: "30 sn", label: "Tek soru için azami ses kaydı" },
  { value: "80 ms", label: "Ekran yanıtı güncelleme aralığı" },
  { value: "10 sn", label: "Yanıt bitince kartın kapanma süresi" },
  { value: "20 sn", label: "Ekran kapalıyken kalan oturum bağlamı" },
];

export function HowToUseSection() {
  const [activeId, setActiveId] = useState<string>(SCENARIOS[0].id);
  const current = SCENARIOS.find((item) => item.id === activeId) ?? SCENARIOS[0];

  const visualRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: visualRef,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.45 });

  const frameY = useTransform(smooth, [0, 0.5, 1], [28, 0, -24]);
  const frameScale = useTransform(smooth, [0, 0.45, 1], [0.95, 1, 0.98]);
  const floatCardY = useTransform(smooth, [0, 0.5, 1], [54, 0, -42]);
  const floatOrbY = useTransform(smooth, [0, 0.5, 1], [68, 0, -54]);
  const floatOrbRotate = useTransform(smooth, [0, 0.5, 1], [-4, 0, 3]);

  return (
    <section
      id="nasil-calisir"
      aria-labelledby="how-to-use-heading"
      className="relative overflow-x-clip border-b border-[var(--border-subtle)] py-20 sm:py-28"
    >
      <div className="studio-spotlight pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <m.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs text-[var(--accent-ice)]">Nasıl çalışır</p>
          <h2
            id="how-to-use-heading"
            className="mt-2 font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            Üç farklı konuşma şekli, tek kısayol.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            Hangi pencerede olursan ol{" "}
            <kbd className="rounded border border-[var(--border-default)] bg-[var(--bg-elevated)] px-1.5 py-0.5 font-mono text-xs text-[var(--text-primary)]">
              Ctrl+Alt+Space
            </kbd>{" "}
            ile soruyu aç. NextEra isteğin türüne göre yanıtı ekrana yazar, düğmeyi okla gösterir ya
            da işi Terra’ya bırakır.
          </p>
        </m.div>

        {/* Scroll-linked visual + interactive scenario switcher */}
        <div ref={visualRef} className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div
              role="tablist"
              aria-label="Sesli komut örnekleri"
              className="flex flex-col gap-2.5"
            >
              {SCENARIOS.map((scenario) => {
                const selected = scenario.id === current.id;
                return (
                  <button
                    key={scenario.id}
                    role="tab"
                    aria-selected={selected}
                    type="button"
                    onClick={() => setActiveId(scenario.id)}
                    className={`cursor-pointer rounded-2xl border p-4 text-left transition-colors ${
                      selected
                        ? "border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)]"
                        : "border-[var(--border-subtle)] bg-transparent hover:border-[var(--border-default)] hover:bg-[var(--bg-surface)]/60"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-semibold text-[var(--text-primary)]">
                        {scenario.label}
                      </span>
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        {scenario.route}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                      {scenario.spoken}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)]">
              <AnimatePresence mode="wait">
                <m.div
                  key={current.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-ice-soft)] px-3 py-1 font-mono text-xs text-[var(--accent-ice)]">
                      <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                      {current.route}
                    </span>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {current.badge}
                    </span>
                  </div>

                  <p className="mt-3.5 font-mono text-xs text-[var(--text-muted)]">
                    Ekranda olan: {current.onScreen}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {current.detail}
                  </p>
                </m.div>
              </AnimatePresence>

              <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-[var(--border-subtle)] pt-4 text-xs text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <Keyboard className="h-3.5 w-3.5 text-[var(--text-secondary)]" aria-hidden="true" />
                  <kbd className="font-mono text-[var(--text-primary)]">Ctrl+Alt+Space</kbd> konuşmayı açar
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <kbd className="font-mono text-[var(--text-primary)]">Ctrl+Alt+Backspace</kbd> iptal eder
                </span>
              </div>
            </div>
          </div>

          {/* Real desktop capture stage with scroll-linked depth */}
          <div className="relative pb-14 lg:col-span-7">
            <m.div
              style={{ y: frameY, scale: frameScale }}
              className="relative overflow-hidden rounded-2xl border border-[var(--border-default)] bg-[#0c0c0f] shadow-[var(--shadow-window)]"
            >
              <div className="border-b border-white/10 bg-[#0b0d12]/95 px-4 py-2.5 font-mono text-xs text-[#9ca6b8]">
                {current.visualCaption}
              </div>

              <img
                src="/assets/desktop-overlay.png"
                alt="NextEra masaüstü yerleşimi ve açık pencerenin yanındaki ekran yanıtı"
                width={1200}
                height={750}
                className="block h-auto w-full"
              />

              {current.id === "pointer" && (
                <m.div
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="pointer-events-none absolute left-[52%] top-[48%] flex items-center gap-2"
                >
                  <span className="relative flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#66e4ff] bg-[#66e4ff]/15 shadow-[0_0_28px_rgba(102,228,255,0.5)]">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#66e4ff]" />
                  </span>
                  <span className="rounded-md border border-[#66e4ff]/45 bg-[#07182d]/95 px-2.5 py-1 font-mono text-xs text-[#b9f3ff]">
                    Kaydet · 8 sn
                  </span>
                </m.div>
              )}
            </m.div>

            {/* Parallax transparent cutouts floating over the real capture */}
            <m.img
              src="/assets/app-reply-card.png"
              alt="Ekran üstü yanıt kartı örneği"
              width={476}
              height={88}
              style={{ y: floatCardY }}
              className="pointer-events-none absolute bottom-2 left-4 hidden w-72 drop-shadow-[0_18px_28px_rgba(0,0,0,0.65)] sm:block"
            />
            <m.img
              src="/assets/app-companion-orb.png"
              alt="Yüzen mikrofon penceresi"
              width={170}
              height={181}
              style={{ y: floatOrbY, rotate: floatOrbRotate }}
              className="pointer-events-none absolute -bottom-2 right-4 hidden w-28 drop-shadow-[0_20px_32px_rgba(0,0,0,0.68)] sm:block"
            />
          </div>
        </div>

        {/* 4-step Windows flow with staggered scroll reveal */}
        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FLOW_STEPS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <m.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.42,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[var(--accent-ice)]">{item.step}</span>
                  <Icon className="h-4 w-4 text-[var(--accent-ice)]" aria-hidden="true" />
                </div>
                <h3 className="mt-3 font-display text-base font-semibold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.text}
                </p>
              </m.div>
            );
          })}
        </div>

        {/* Real runtime timing strip */}
        <m.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 grid grid-cols-2 gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-code)] p-5 sm:grid-cols-4 sm:gap-6"
        >
          {TIMINGS.map((item) => (
            <div key={item.label}>
              <p className="font-mono text-lg font-semibold text-[var(--text-primary)]">
                {item.value}
              </p>
              <p className="mt-1 text-xs leading-snug text-[var(--text-secondary)]">
                {item.label}
              </p>
            </div>
          ))}
        </m.div>
      </div>
    </section>
  );
}
