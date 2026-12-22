import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { CursorClick, Microphone, ShieldCheck, StopCircle } from "@phosphor-icons/react";
import { AnimatedTabs } from "./kit/AnimatedTabs";
import { ImageRevealCurtain } from "./kit/ImageRevealCurtain";
import { SpotlightCard } from "./kit/SpotlightCard";

interface VoiceScenario {
  id: string;
  label: string;
  spoken: string;
  route: string;
  onScreen: string;
  detail: string;
}

const SCENARIOS: VoiceScenario[] = [
  {
    id: "explain",
    label: "Hata sor",
    spoken: "“Bu hata ne anlama geliyor?”",
    route: "Gemini Live",
    onScreen: "Ekran kartında kısa yanıt akışı",
    detail:
      "Yanıt sesli okunmaz; masaüstünün üzerinde 80 ms aralıkla yazılı olarak akar ve iş bitince 10 saniye içinde kendiliğinden kapanır.",
  },
  {
    id: "pointer",
    label: "Ekranda göster",
    spoken: "“Kaydet düğmesini okla göster.”",
    route: "Hedef işareti",
    onScreen: "8 saniyelik geçici ok",
    detail:
      "İstediğin düğmenin veya alanın yanında geçici bir hedef işareti belirir. Sistem imleci yerinden oynamaz, kontrol sende kalır.",
  },
  {
    id: "terra",
    label: "Terra’ya devret",
    spoken: "“Terra, bu hatanın kaynağını incele.”",
    route: "GPT-6.1 Terra",
    onScreen: "Arka planda derin inceleme",
    detail:
      "Uzun kod veya proje incelemesi gerektiğinde görev GPT-6.1 Terra’ya aktarılır. Codex aboneliği veya OpenAI API anahtarı üzerinden çalışır.",
  },
];

const FLOW_STEPS = [
  {
    step: "01",
    title: "Gemini anahtarını bağla",
    text: "Anahtar diske yazılmaz, yalnızca oturum boyunca bellekte tutulur.",
    icon: ShieldCheck,
  },
  {
    step: "02",
    title: "Pencereyi seç ve paylaş",
    text: "Önce yerel önizleme açılır. Canlı akış onay kutusunu işaretlediğinde başlar.",
    icon: CursorClick,
  },
  {
    step: "03",
    title: "Kısayolla veya simgeyle konuş",
    text: "Ctrl+Alt+Space veya yüzen simgeyle 30 saniyeye kadar konuşabilirsin.",
    icon: Microphone,
  },
  {
    step: "04",
    title: "Tek hamlede durdur",
    text: "Ctrl+Alt+Backspace ya da Durdur düğmesi tüm akışı anında iptal eder.",
    icon: StopCircle,
  },
];

export function HowToUseSection() {
  const [activeId, setActiveId] = useState<string>(SCENARIOS[0].id);
  const current = SCENARIOS.find((item) => item.id === activeId) ?? SCENARIOS[0];

  return (
    <section
      id="nasil-calisir"
      aria-labelledby="how-to-use-heading"
      className="relative overflow-x-clip border-b border-[var(--border-subtle)] py-24 sm:py-32"
    >
      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8">
        <m.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ type: "spring", stiffness: 170, damping: 26 }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-xl">
            <p className="font-mono text-xs text-[var(--accent-ice)]">Nasıl çalışır</p>
            <h2
              id="how-to-use-heading"
              className="mt-2 font-display text-4xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl"
            >
              Üç farklı konuşma şekli, tek kısayol.
            </h2>
          </div>

          <AnimatedTabs
            tabs={SCENARIOS.map((s) => ({ id: s.id, label: s.label }))}
            activeId={activeId}
            onChange={setActiveId}
            ariaLabel="Sesli komut örnekleri"
          />
        </m.div>

        <div className="mt-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <SpotlightCard className="p-7 sm:p-9 lg:col-span-5">
            <AnimatePresence mode="wait">
              <m.div
                key={current.id}
                initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                transition={{ type: "spring", stiffness: 220, damping: 26 }}
              >
                <span className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-ice-soft)] px-3.5 py-1 font-mono text-xs text-[var(--accent-ice)]">
                  <m.span
                    animate={{ scale: [1, 1.35, 1], opacity: [0.65, 1, 0.65] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                    className="h-1.5 w-1.5 rounded-full bg-[var(--accent-ice)]"
                    aria-hidden="true"
                  />
                  {current.route}
                </span>

                <p className="mt-5 font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                  {current.spoken}
                </p>

                <p className="mt-3 font-mono text-xs text-[var(--text-muted)]">
                  {current.onScreen}
                </p>

                <p className="mt-3.5 max-w-[50ch] text-base leading-relaxed text-[var(--text-secondary)]">
                  {current.detail}
                </p>
              </m.div>
            </AnimatePresence>

            <div className="mt-7 flex flex-wrap gap-3 border-t border-[var(--border-subtle)] pt-4 font-mono text-xs text-[var(--text-muted)]">
              <span>Ctrl+Alt+Space · Konuş</span>
              <span>·</span>
              <span>Ctrl+Alt+Backspace · Durdur</span>
            </div>
          </SpotlightCard>

          <div className="lg:col-span-7">
            <ImageRevealCurtain
              src="/assets/desktop-overlay.png"
              alt="NextEra masaüstü yerleşimi ve açık pencerenin yanındaki ekran yanıtı"
              width={1200}
              height={750}
            />
          </div>
        </div>

        {/* Borderless hairline architectural rail */}
        <div className="mt-16 grid grid-cols-1 divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)] md:grid-cols-2 md:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {FLOW_STEPS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <m.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  type: "spring",
                  stiffness: 170,
                  damping: 24,
                  delay: idx * 0.07,
                }}
                whileHover={{ y: -3 }}
                className="group py-6 transition-colors md:px-6 lg:first:pl-0 lg:last:pr-0"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[var(--accent-ice)]">{item.step}</span>
                  <Icon
                    size={18}
                    weight="regular"
                    className="text-[var(--text-muted)] transition-transform duration-200 group-hover:scale-110 group-hover:text-[var(--accent-ice)]"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.text}
                </p>
              </m.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
