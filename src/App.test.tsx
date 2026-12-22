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

  it("renders main landmarks and real app capture assets", () => {
    renderApp();

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();

    const images = screen.getAllByRole("img");
    const sources = images.map((img) => img.getAttribute("src"));
    expect(sources).toContain("/assets/app-main.png");
    expect(sources).toContain("/assets/app-companion-orb.png");
    expect(sources).toContain("/assets/app-reply-card.png");
  });

  it("toggles between dark and light theme and persists selection", () => {
    renderApp();
    expect(document.documentElement.dataset.theme).toBe("dark");

    const toggleButton = screen.getByRole("button", { name: /açık temaya geç/i });
    fireEvent.click(toggleButton);

    expect(document.documentElement.dataset.theme).toBe("light");
    expect(localStorage.getItem("nextera-web-theme")).toBe("light");
  });

  it("switches hero preview between app window and desktop layout", () => {
    renderApp();

    const desktopTab = screen.getByRole("tab", { name: /masaüstü yerleşimi/i });
    fireEvent.click(desktopTab);

    expect(desktopTab).toHaveAttribute("aria-selected", "true");
    const sources = screen.getAllByRole("img").map((img) => img.getAttribute("src"));
    expect(sources).toContain("/assets/desktop-overlay.png");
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

  it("filters providers by category", () => {
    renderApp();

    fireEvent.click(screen.getByRole("tab", { name: /^yerel$/i }));
    expect(screen.getByText("Ollama")).toBeInTheDocument();
    expect(screen.queryByText("OpenAI")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: /abonelikler/i }));
    expect(screen.getByText("ChatGPT · Codex")).toBeInTheDocument();
    expect(screen.getByText("Google · Antigravity")).toBeInTheDocument();
    expect(screen.getByText("Qwen Code")).toBeInTheDocument();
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
