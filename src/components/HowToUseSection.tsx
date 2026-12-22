import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Mic, MousePointerClick, Cpu, Keyboard, ShieldCheck, Square } from "lucide-react";

interface VoiceScenario {
  id: string;
  label: string;
  spoken: string;
  route: string;
  onScreen: string;
  detail: string;
  badge: string;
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

  return (
    <section
      id="nasil-calisir"
      aria-labelledby="how-to-use-heading"
      className="border-t border-[var(--border-subtle)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-[var(--accent-ice)]">Nasıl çalışır</p>
          <h2
            id="how-to-use-heading"
            className="mt-2 font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            Üç farklı konuşma şekli, tek kısayol.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            Hangi pencerede olursan ol <kbd className="rounded border border-[var(--border-default)] bg-[var(--bg-elevated)] px-1.5 py-0.5 font-mono text-xs text-[var(--text-primary)]">Ctrl+Alt+Space</kbd> ile soruyu aç. NextEra isteğin türüne göre yanıtı ekrana yazar, düğmeyi okla gösterir ya da işi Terra’ya bırakır.
          </p>
        </div>

        {/* Interactive voice scenario switcher */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div
            role="tablist"
            aria-label="Sesli komut örnekleri"
            className="flex flex-col gap-2.5 lg:col-span-5"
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
                  className={`group rounded-2xl border p-4 text-left transition-colors ${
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

          <div className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] sm:p-7">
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

                  <p className="mt-5 font-display text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
                    {current.spoken}
                  </p>

                  <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-code)] p-4">
                    <p className="font-mono text-xs text-[var(--text-muted)]">
                      Ekranda olan: {current.onScreen}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {current.detail}
                    </p>
                  </div>
                </m.div>
              </AnimatePresence>

              <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[var(--border-subtle)] pt-4 text-xs text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <Keyboard className="h-3.5 w-3.5 text-[var(--text-secondary)]" aria-hidden="true" />
                  <kbd className="font-mono text-[var(--text-primary)]">Ctrl+Alt+Space</kbd> konuşmayı açar
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <kbd className="font-mono text-[var(--text-primary)]">Ctrl+Alt+Backspace</kbd> her şeyi durdurur
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 4-step Windows flow */}
        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FLOW_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[var(--text-muted)]">{item.step}</span>
                  <Icon className="h-4 w-4 text-[var(--accent-ice)]" aria-hidden="true" />
                </div>
                <h3 className="mt-3 font-display text-base font-semibold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>

        {/* Real runtime timing strip */}
        <div className="mt-8 grid grid-cols-2 gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-code)] p-5 sm:grid-cols-4 sm:gap-6">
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
        </div>
      </div>
    </section>
  );
}
