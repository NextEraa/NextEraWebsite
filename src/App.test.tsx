import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { LazyMotion, domMax } from "framer-motion";
import App from "./App";

function renderApp() {
  return render(
    <LazyMotion features={domMax} strict>
      <App />
    </LazyMotion>,
  );
}

describe("NextEra website", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.dataset.theme = "";
  });

  it("renders main landmarks, interactive next-kit components and real app assets", () => {
    renderApp();

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    expect(screen.getByRole("slider", { name: /karşılaştırması/i })).toBeInTheDocument();

    const images = screen.getAllByRole("img");
    const sources = images.map((img) => img.getAttribute("src"));
    expect(sources).toContain("/assets/app-main.png");
    expect(sources).toContain("/assets/app-companion-orb.png");
    expect(sources).toContain("/assets/app-reply-card.png");
  });

  it("toggles between TR and EN languages and updates document lang", async () => {
    renderApp();
    expect(document.documentElement.lang).toBe("tr");

    const langButton = screen.getByRole("button", { name: "Dili İngilizce yap" });
    fireEvent.click(langButton);

    expect(document.documentElement.lang).toBe("en");
    expect(localStorage.getItem("nextera-web-lang")).toBe("en");
    expect(await screen.findByText(/read the reply\./i)).toBeInTheDocument();
  });

  it("toggles between dark and light theme and persists selection", () => {
    renderApp();
    expect(document.documentElement.dataset.theme).toBe("dark");

    const toggleButton = screen.getByRole("button", { name: /açık temaya geç/i });
    fireEvent.click(toggleButton);

    expect(document.documentElement.dataset.theme).toBe("light");
    expect(localStorage.getItem("nextera-web-theme")).toBe("light");
  });

  it("switches hero ScrollTiltShowcase between app window and desktop layout", async () => {
    renderApp();

    const desktopTab = screen.getByRole("tab", { name: /masaüstü yerleşimi/i });
    fireEvent.click(desktopTab);

    expect(desktopTab).toHaveAttribute("aria-selected", "true");
    expect(await screen.findAllByAltText("NextEra masaüstü yerleşimi")).not.toHaveLength(0);
  });

  it("cycles DesktopAssistantWidget state on click and toggles FAQ items", async () => {
    renderApp();

    const orbButton = screen.getByRole("button", { name: /masaüstü asistan durumu/i });
    fireEvent.click(orbButton);
    expect(await screen.findByText(/ekrana yazıyor/i)).toBeInTheDocument();

    const faqButton = screen.getByRole("button", { name: /gpt-6\.1 terra ne zaman devreye giriyor/i });
    fireEvent.click(faqButton);
    expect(faqButton).toHaveAttribute("aria-expanded", "true");
  });

  it("switches interactive voice command scenarios", async () => {
    renderApp();

    const pointerTab = screen.getByRole("tab", { name: /ekranda göster/i });
    fireEvent.click(pointerTab);

    expect(pointerTab).toHaveAttribute("aria-selected", "true");
    expect(await screen.findByText(/8 saniyelik geçici ok/i)).toBeInTheDocument();

    const terraTab = screen.getByRole("tab", { name: /terra’ya devret/i });
    fireEvent.click(terraTab);

    expect(terraTab).toHaveAttribute("aria-selected", "true");
    expect(await screen.findByText(/Arka planda derin inceleme/i)).toBeInTheDocument();
  });

  it("filters providers by category", async () => {
    renderApp();

    fireEvent.click(screen.getByRole("tab", { name: /^yerel$/i }));
    expect(screen.getByRole("heading", { name: "Ollama" })).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.queryByRole("heading", { name: "OpenAI" })).not.toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole("tab", { name: /abonelikler/i }));
    expect(await screen.findByRole("heading", { name: "ChatGPT · Codex" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Google · Antigravity" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Qwen Code" })).toBeInTheDocument();
  });

  it("copies cargo command and displays copied state", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });

    renderApp();

    const copyButton = screen.getByRole("button", {
      name: /cargo run --locked komutunu kopyala/i,
    });
    fireEvent.click(copyButton);

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith("cargo run --locked");
      expect(screen.getByText("Kopyalandı")).toBeInTheDocument();
    });
  });
});
