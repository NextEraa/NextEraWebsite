import { useState } from "react";
import { m } from "framer-motion";
import {
  Cursor,
  Eye,
  Keyboard,
  Microphone,
  PaperPlaneRight,
  Pause,
  Play,
  Stop,
} from "@phosphor-icons/react";

type ControlMode = "guide" | "act";

const BARS = [0.35, 0.65, 0.9, 0.55, 0.8, 0.45, 0.7];

export function FloatingDesktopControl() {
  const [mode, setMode] = useState<ControlMode>("guide");
  const [inputMode, setInputMode] = useState<"voice" | "text">("voice");
  const [listening, setListening] = useState(true);
  const [paused, setPaused] = useState(false);
  const [draft, setDraft] = useState("");
  const [lastCommand, setLastCommand] = useState<string>(
    "“Kaydet düğmesini okla göster.”",
  );

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!draft.trim()) return;
    setLastCommand(`“${draft.trim()}”`);
    setDraft("");
    setInputMode("voice");
    setListening(true);
    setPaused(false);
  }

  return (
    <div className="flex flex-col items-center gap-3.5">
      <div
        role="toolbar"
        aria-label="Yüzen masaüstü kontrol çubuğu"
        className="liquid-glass inline-flex flex-wrap items-center justify-center gap-2.5 rounded-full px-3 py-2"
      >
        {/* Mode Switch */}
        <div
          role="group"
          aria-label="Asistan modu"
          className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-code)] p-0.5"
        >
          <button
            type="button"
            onClick={() => setMode("guide")}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
              mode === "guide"
                ? "bg-[var(--accent-cta)] text-[var(--accent-cta-fg)]"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            <Eye size={14} weight="regular" aria-hidden="true" />
            <span>Göster</span>
          </button>
          <button
            type="button"
            onClick={() => setMode("act")}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
              mode === "act"
                ? "bg-[var(--accent-cta)] text-[var(--accent-cta-fg)]"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            <Cursor size={14} weight="regular" aria-hidden="true" />
            <span>Terra</span>
          </button>
        </div>

        <span className="hidden h-5 w-px bg-[var(--border-subtle)] sm:block" aria-hidden="true" />

        {/* Voice wave or inline steering input */}
        {inputMode === "voice" ? (
          <button
            type="button"
            onClick={() => {
              setListening((prev) => !prev);
              setPaused(false);
            }}
            aria-label="Sesli dinlemeyi aç veya kapat"
            className="inline-flex cursor-pointer items-center gap-2.5 rounded-full px-3 py-1.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-elevated)]/70"
          >
            <Microphone size={15} weight="fill" className="text-[var(--accent-ice)]" aria-hidden="true" />
            <span className="inline-flex h-4 items-center gap-[2.5px]" aria-hidden="true">
              {BARS.map((peak, idx) => (
                <m.span
                  key={idx}
                  animate={
                    listening && !paused
                      ? { scaleY: [0.28, peak, 0.3] }
                      : { scaleY: 0.28 }
                  }
                  transition={{
                    duration: 0.85 + idx * 0.08,
                    repeat: listening && !paused ? Infinity : 0,
                    ease: "easeInOut",
                  }}
                  className="h-4 w-[2.5px] origin-center rounded-full bg-[var(--accent-ice)]"
                />
              ))}
            </span>
            <span className="text-xs font-medium text-[var(--text-secondary)]">
              {paused ? "Duraklatıldı" : listening ? "Dinliyor..." : "Konuşmak için tıkla"}
            </span>
          </button>
        ) : (
          <form onSubmit={handleSubmit} className="inline-flex items-center gap-1.5">
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Komut yaz..."
              aria-label="Yazılı komut gir"
              className="w-44 rounded-full border border-[var(--border-default)] bg-[var(--bg-code)] px-3 py-1 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none sm:w-52"
            />
            <button
              type="submit"
              disabled={!draft.trim()}
              aria-label="Komutu gönder"
              className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-[var(--accent-cta)] text-[var(--accent-cta-fg)] disabled:opacity-40"
            >
              <PaperPlaneRight size={13} weight="fill" aria-hidden="true" />
            </button>
          </form>
        )}

        <span className="hidden h-5 w-px bg-[var(--border-subtle)] sm:block" aria-hidden="true" />

        {/* Right controls */}
        <div className="inline-flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setInputMode((m) => (m === "voice" ? "text" : "voice"))}
            aria-label={inputMode === "voice" ? "Yazılı girişe geç" : "Sesli girişe geç"}
            title={inputMode === "voice" ? "Yazıyla yönlendir" : "Sesle yönlendir"}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            {inputMode === "voice" ? (
              <Keyboard size={14} weight="regular" aria-hidden="true" />
            ) : (
              <Microphone size={14} weight="regular" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Devam ettir" : "Duraklat"}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            {paused ? (
              <Play size={13} weight="fill" aria-hidden="true" />
            ) : (
              <Pause size={13} weight="fill" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setListening(false);
              setPaused(false);
            }}
            aria-label="Oturumu durdur"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[var(--accent-cta)] text-[var(--accent-cta-fg)] transition-opacity hover:opacity-90 active:scale-[0.94]"
          >
            <Stop size={12} weight="fill" aria-hidden="true" />
          </button>

          <kbd className="hidden rounded-full border border-[var(--border-subtle)] bg-[var(--bg-code)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-muted)] sm:inline-block">
            Ctrl+Alt+Space
          </kbd>
        </div>
      </div>

      <p className="font-mono text-xs text-[var(--text-muted)]">
        Son komut ({mode === "guide" ? "Göster" : "Terra"}): {lastCommand}
      </p>
    </div>
  );
}
