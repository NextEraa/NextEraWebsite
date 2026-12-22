import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { CaretDown } from "@phosphor-icons/react";

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    id: "keys",
    question: "API anahtarlarım bilgisayarıma kaydediliyor mu?",
    answer:
      "Hayır. NextEra API anahtarlarını diske yazmaz; uygulama açık olduğu sürece yalnızca bellekte tutar.",
  },
  {
    id: "screen",
    question: "Ekran paylaşımı açınca görüntüm hemen gönderiliyor mu?",
    answer:
      "Hayır. Pencere seçtiğinde önce yerel önizleme açılır. Canlı aktarım ancak “Gemini Live’a sürekli gönder” kutusunu işaretlediğinde başlar ve saniyede en fazla 1 JPEG karesi gönderilir.",
  },
  {
    id: "cursor",
    question: "Ekranda düğme gösterirken fareme dokunuyor mu?",
    answer:
      "Hayır. Hedef işareti katmanı sistem imlecini oynatmadan hedef düğmenin yanında en fazla 8 saniye görünen geçici bir işaret çizer.",
  },
  {
    id: "terra",
    question: "GPT-6.1 Terra ne zaman devreye giriyor?",
    answer:
      "Ayarlardan ayrıntılı inceleme yönlendirmesini açtığında, uzun kod veya hata incelemesi isteyen sorular arka planda Codex aboneliğin ya da OpenAI API anahtarın üzerinden Terra’ya aktarılır.",
  },
  {
    id: "local",
    question: "Kendi bilgisayarımdaki modellerle çalışabilir miyim?",
    answer:
      "Evet. Sağlayıcı listesinden Ollama’yı seçerek yerel makinendeki açık modellerle doğrudan çalışabilirsin.",
  },
];

export function AccordionFAQ() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section
      id="sss"
      aria-labelledby="faq-heading"
      className="border-t border-[var(--border-subtle)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs text-[var(--accent-ice)]">Sık sorulanlar</p>
            <h2
              id="faq-heading"
              className="mt-2 font-display text-4xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl"
            >
              Aklına takılanlar.
            </h2>
            <p className="mt-4 max-w-[40ch] text-base leading-relaxed text-[var(--text-secondary)]">
              Gizlilik, canlı ekran sınırları ve yerel modeller hakkında en çok sorulan detaylar.
            </p>
          </div>

          <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] lg:col-span-8">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                  >
                    <span className="font-display text-lg font-semibold text-[var(--text-primary)] sm:text-xl">
                      {item.question}
                    </span>
                    <m.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ type: "spring", stiffness: 300, damping: 26 }}
                      className="shrink-0 text-[var(--text-muted)]"
                      aria-hidden="true"
                    >
                      <CaretDown size={18} weight="bold" />
                    </m.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <m.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ type: "spring", stiffness: 260, damping: 30 }}
                        className="overflow-hidden"
                      >
                        <p className="mt-3.5 max-w-[65ch] text-base leading-relaxed text-[var(--text-secondary)]">
                          {item.answer}
                        </p>
                      </m.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
