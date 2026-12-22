import { createContext, useContext } from "react";

export type Locale = "tr" | "en";

export const TRANSLATIONS = {
  tr: {
    pageTitle: "NextEra — Sorunu sesli sor. Yanıtı masaüstünde oku.",
    nav: {
      layers: "Katmanlar",
      howItWorks: "Nasıl çalışır",
      providers: "Sağlayıcılar",
      install: "Kurulum",
      homeAria: "NextEra ana sayfa",
      mainNavAria: "Ana gezinme",
      mobileNavAria: "Mobil gezinme",
      toLight: "Açık temaya geç",
      toDark: "Koyu temaya geç",
      openMenu: "Menüyü aç",
      closeMenu: "Menüyü kapat",
      langSwitchAria: "Dili İngilizce yap",
    },
    hero: {
      badge: "Windows 10 / 11 · Masaüstü asistanı",
      line1: "Sorunu sesli sor.",
      rotateWords: ["Masaüstünde", "Ekranda", "Anında"],
      line3: "yanıtı oku.",
      description:
        "Kısayola basıp konuşursun. NextEra paylaştığın pencereyi görür, alttaki uygulamayı bölmeden yanıtı masaüstündeki uygun bir boşluğa yazar.",
      ctaDownload: "Windows için indir",
      ctaTry: "Canlı dene",
      metaShortcutLabel: "Kısayol",
      metaStreamLabel: "Canlı akış",
      metaStreamValue: "1 kare / sn",
      metaLicenseLabel: "Uygulama lisansı",
      tabsAria: "Uygulama görünümü",
      tabApp: "Uygulama penceresi",
      tabDesktop: "Masaüstü yerleşimi",
      altApp: "NextEra masaüstü ana penceresi",
      altDesktop: "NextEra masaüstü yerleşimi",
    },
    marquee: [
      "Ctrl+Alt+Space",
      "80 ms ekran yanıtı",
      "1 kare / sn canlı akış",
      "GPT-6.1 Terra",
      "Gemini Live",
      "ChatGPT · Codex",
      "Google · Antigravity",
      "Qwen Code",
      "Ollama yerel",
      "Windows 10 / 11",
    ],
    interactive: {
      eyebrow: "Canlı bileşenler",
      title: "Tıkla, değiştir, sürükle.",
      description:
        "Masaüstünde çalışan yüzen ses küresini ve koyu/açık tema geçişini doğrudan buradan deneyebilirsin.",
      beforeLabel: "Koyu tema",
      afterLabel: "Açık tema",
      beforeAlt: "NextEra koyu tema görünümü",
      afterAlt: "NextEra açık tema görünümü",
      sliderAria: "Koyu ve açık tema karşılaştırması",
      widget: {
        idle: { label: "Hazır", sub: "Tıkla ve canlı konuşma modunu dene" },
        connecting: { label: "Bağlanıyor...", sub: "Gemini Live oturumu açılıyor" },
        listening: { label: "Dinliyor...", sub: "“Bu hata ne anlama geliyor?”" },
        speaking: { label: "Ekrana yazıyor...", sub: "Yanıt masaüstünde 80 ms aralıkla akıyor" },
        orbAriaPrefix: "Masaüstü asistan durumu:",
        orbAriaSuffix: "Değiştirmek için tıkla",
        stopAria: "Durumu değiştir veya durdur",
        startAria: "Asistanı başlat",
      },
    },
    overlay: {
      eyebrow: "Masaüstü mimarisi",
      title: "Dört ayrı Windows penceresi, tek akış",
      description:
        "Aşağı kaydırdıkça NextEra’nın birlikte çalıştırdığı katmanlar ayrılır. Ana pencereyi simge durumuna küçültsen bile ses kısayolu ve ekran üstü yanıtlar çalışmaya devam eder.",
      scrollHint: "Kaydırarak katmanları ayır",
      altMain: "NextEra ana kontrol penceresi",
      altOrb: "Yüzen NextEra mikrofon penceresi",
      altReply: "Ekran üstü NextEra yanıt kartı",
      layers: [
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
      ],
    },
    howToUse: {
      eyebrow: "Nasıl çalışır",
      title: "Üç farklı konuşma şekli, tek kısayol.",
      tabsAria: "Sesli komut örnekleri",
      shortcutTalk: "Ctrl+Alt+Space · Konuş",
      shortcutStop: "Ctrl+Alt+Backspace · Durdur",
      altOverlay: "NextEra masaüstü yerleşimi ve açık pencerenin yanındaki ekran yanıtı",
      scenarios: [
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
      ],
      steps: [
        {
          step: "01",
          title: "Gemini anahtarını bağla",
          text: "Anahtar diske yazılmaz, yalnızca oturum boyunca bellekte tutulur.",
        },
        {
          step: "02",
          title: "Pencereyi seç ve paylaş",
          text: "Önce yerel önizleme açılır. Canlı akış onay kutusunu işaretlediğinde başlar.",
        },
        {
          step: "03",
          title: "Kısayolla veya simgeyle konuş",
          text: "Ctrl+Alt+Space veya yüzen simgeyle 30 saniyeye kadar konuşabilirsin.",
        },
        {
          step: "04",
          title: "Tek hamlede durdur",
          text: "Ctrl+Alt+Backspace ya da Durdur düğmesi tüm akışı anında iptal eder.",
        },
      ],
    },
    providers: {
      eyebrow: "Sağlayıcılar",
      title: "Kendi anahtarınla, mevcut aboneliğinle ya da yerelde.",
      description:
        "Tek bir modele kilitlenmezsin. İstersen API anahtarı gir, istersen bilgisayarda zaten açık olan CLI oturumlarını kullan.",
      tabsAria: "Sağlayıcı kategorileri",
      filters: [
        { id: "all" as const, label: "Tümü (7)" },
        { id: "api" as const, label: "API" },
        { id: "subscription" as const, label: "Abonelikler" },
        { id: "local" as const, label: "Yerel" },
      ],
      terraTitle: "Arka plan inceleme · GPT-6.1 Terra",
      terraBodyPre: "Ayarlardan ",
      terraBodyBold: "“Ayrıntılı incelemeleri Terra’ya yönlendir”",
      terraBodyPost:
        " seçeneğini açtığında, uzun kod veya hata analizleri konuşma sırasında arka planda Terra’ya devredilir.",
      items: [
        {
          name: "Gemini Live",
          category: "api" as const,
          categoryLabel: "API",
          auth: "Gemini API anahtarı",
          note: "Canlı ekran paylaşımı, sesli soru ve 80 ms ekran yanıt akışının ana motoru.",
        },
        {
          name: "OpenAI",
          category: "api" as const,
          categoryLabel: "API",
          auth: "OpenAI API anahtarı",
          note: "Standart sohbet yanıtları ve GPT-6.1 Terra arka plan incelemeleri için.",
        },
        {
          name: "Qwen",
          category: "api" as const,
          categoryLabel: "API",
          auth: "DashScope API anahtarı",
          note: "Alternatif bulut model seçeneği olarak doğrudan API ile bağlanır.",
        },
        {
          name: "ChatGPT · Codex",
          category: "subscription" as const,
          categoryLabel: "Abonelik",
          auth: "codex login status",
          note: "Mevcut Codex CLI oturumunu kullanır; ek API anahtarı girmeden Terra çalıştırabilir.",
        },
        {
          name: "Google · Antigravity",
          category: "subscription" as const,
          categoryLabel: "Abonelik",
          auth: "agy login --status",
          note: "Yerel Antigravity oturumunu okuyarak Google modellerine bağlanır.",
        },
        {
          name: "Qwen Code",
          category: "subscription" as const,
          categoryLabel: "Abonelik",
          auth: "Qwen Code /auth",
          note: "Qwen Code CLI oturumuyla doğrudan çalışır.",
        },
        {
          name: "Ollama",
          category: "local" as const,
          categoryLabel: "Yerel",
          auth: "http://127.0.0.1:11434",
          note: "Kendi bilgisayarındaki açık modelleri tamamen yerel ağda kullanır.",
        },
      ],
    },
    install: {
      privacyEyebrow: "Gizlilik ve sınırlar",
      privacyTitle: "Ne gönderildiği her an belli.",
      privacyItems: [
        {
          title: "Anahtarlar yalnız bellekte",
          body: "API anahtarları uygulama açık olduğu sürece bellekte tutulur, düz metin olarak diske yazılmaz.",
        },
        {
          title: "Önce yerel önizleme, en fazla 1 kare/sn",
          body: "Pencere seçtiğinde görüntü hemen dışarı gitmez. Canlı aktarım onay kutusuyla başlar ve saniyede en fazla 1 JPEG karesi gönderilir.",
        },
        {
          title: "Fare kontrolü hep sende",
          body: "Ekranda düğme işaretlenirken geçici bir ok çizilir; sistem imleci hareket etmez ve senin yerine tıklama yapılmaz.",
        },
      ],
      installEyebrow: "Windows kurulumu",
      installTitle: "Tek çalıştırılabilir dosya ya da kaynak kod.",
      installBodyPre: "Hazır ",
      installBodyPost:
        " paketi Windows 10/11 üzerinde Microsoft Edge WebView2 Runtime ile doğrudan açılır.",
      downloadBtn: "Windows sürümünü indir",
      repoBtn: "GitHub deposunu aç",
      copy: "Kopyala",
      copied: "Kopyalandı",
      copyAriaSuffix: "komutunu kopyala",
      commands: [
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
      ],
    },
    faq: {
      eyebrow: "Sık sorulanlar",
      title: "Aklına takılanlar.",
      description:
        "Gizlilik, canlı ekran sınırları ve yerel modeller hakkında en çok sorulan detaylar.",
      items: [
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
      ],
    },
    cta: {
      eyebrow: "Windows 10 / 11 · Masaüstü uygulaması",
      title: "Masaüstünü bölmeden konuşmaya başla.",
      description:
        "Hazır Windows sürümünü indir veya kaynak koddan tek komutla derle. Tüm kontrol sende kalsın.",
      downloadBtn: "Windows için indir",
      repoBtn: "GitHub deposu",
    },
    footer: {
      rights: "© 2026 NextEra · Tüm hakları saklıdır",
      repo: "NextEra Repo",
      kit: "next-kit",
      releases: "Sürümler",
    },
  },
  en: {
    pageTitle: "NextEra — Ask out loud. Read the answer on your desktop.",
    nav: {
      layers: "Layers",
      howItWorks: "How it works",
      providers: "Providers",
      install: "Install",
      homeAria: "NextEra home",
      mainNavAria: "Main navigation",
      mobileNavAria: "Mobile navigation",
      toLight: "Switch to light theme",
      toDark: "Switch to dark theme",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      langSwitchAria: "Switch language to Turkish",
    },
    hero: {
      badge: "Windows 10 / 11 · Desktop assistant",
      line1: "Ask out loud.",
      rotateWords: ["On desktop", "On screen", "Instantly"],
      line3: "read the reply.",
      description:
        "Hit the shortcut and speak. NextEra sees the window you share and places the written reply in open space on your desktop without interrupting the app underneath.",
      ctaDownload: "Download for Windows",
      ctaTry: "Try live",
      metaShortcutLabel: "Shortcut",
      metaStreamLabel: "Live stream",
      metaStreamValue: "1 frame / sec",
      metaLicenseLabel: "App license",
      tabsAria: "Application preview",
      tabApp: "App window",
      tabDesktop: "Desktop layout",
      altApp: "NextEra main desktop window",
      altDesktop: "NextEra desktop layout",
    },
    marquee: [
      "Ctrl+Alt+Space",
      "80 ms reply stream",
      "1 frame / sec live cap",
      "GPT-6.1 Terra",
      "Gemini Live",
      "ChatGPT · Codex",
      "Google · Antigravity",
      "Qwen Code",
      "Ollama local",
      "Windows 10 / 11",
    ],
    interactive: {
      eyebrow: "Live components",
      title: "Click, switch, drag.",
      description:
        "Try the floating desktop voice orb and compare the dark and light themes right here.",
      beforeLabel: "Dark theme",
      afterLabel: "Light theme",
      beforeAlt: "NextEra dark theme preview",
      afterAlt: "NextEra light theme preview",
      sliderAria: "Dark and light theme comparison",
      widget: {
        idle: { label: "Ready", sub: "Click to try the live voice states" },
        connecting: { label: "Connecting...", sub: "Opening Gemini Live session" },
        listening: { label: "Listening...", sub: "“What does this error mean?”" },
        speaking: { label: "Writing on screen...", sub: "Streaming reply at 80 ms intervals" },
        orbAriaPrefix: "Desktop assistant state:",
        orbAriaSuffix: "Click to cycle state",
        stopAria: "Cycle or stop state",
        startAria: "Start assistant",
      },
    },
    overlay: {
      eyebrow: "Desktop architecture",
      title: "Four Windows layers, one flow",
      description:
        "Scroll down to separate the windows NextEra coordinates. Even when you minimize the main window, the voice shortcut and on-screen replies keep running.",
      scrollHint: "Scroll to separate layers",
      altMain: "NextEra main control window",
      altOrb: "Floating NextEra microphone window",
      altReply: "On-screen NextEra reply card",
      layers: [
        {
          id: "main",
          tag: "01",
          title: "Main control window",
          detail:
            "Talk, Gemini, Microphone, and Stop in a single card. Right below sits the GPT-6.1 Terra provider picker and deep-inspection toggle.",
        },
        {
          id: "companion",
          tag: "02",
          title: "Floating microphone orb",
          detail:
            "Appears at the bottom-right while talking or sharing your screen. Drag and park it in any corner of your desktop.",
        },
        {
          id: "note",
          tag: "03",
          title: "On-screen reply card",
          detail:
            "Updates every ~80 ms as Gemini Live streams text, then fades out automatically 10 seconds after the reply finishes.",
        },
        {
          id: "guide",
          tag: "04",
          title: "Independent target pointer",
          detail:
            "Ask it to point at a button and it highlights the target for up to 8 seconds without ever moving your system cursor.",
        },
      ],
    },
    howToUse: {
      eyebrow: "How it works",
      title: "Three ways to ask, one shortcut.",
      tabsAria: "Voice command examples",
      shortcutTalk: "Ctrl+Alt+Space · Talk",
      shortcutStop: "Ctrl+Alt+Backspace · Stop",
      altOverlay: "NextEra desktop layout placing a reply beside the active window",
      scenarios: [
        {
          id: "explain",
          label: "Ask about an error",
          spoken: "“What does this error mean?”",
          route: "Gemini Live",
          onScreen: "Short text stream in the reply card",
          detail:
            "Replies stay silent on purpose: text streams onto your desktop every 80 ms and closes itself 10 seconds after finishing.",
        },
        {
          id: "pointer",
          label: "Point on screen",
          spoken: "“Point to the Save button.”",
          route: "Target marker",
          onScreen: "8-second temporary arrow",
          detail:
            "A temporary marker appears beside the button or field you asked for. Your mouse cursor never moves and you stay in full control.",
        },
        {
          id: "terra",
          label: "Hand off to Terra",
          spoken: "“Terra, dig into the cause of this error.”",
          route: "GPT-6.1 Terra",
          onScreen: "Background deep inspection",
          detail:
            "When a question needs deeper code or project analysis, NextEra hands it to GPT-6.1 Terra through your Codex subscription or OpenAI API key.",
        },
      ],
      steps: [
        {
          step: "01",
          title: "Connect your Gemini key",
          text: "Keys are never written to disk—they stay strictly in memory for the session.",
        },
        {
          step: "02",
          title: "Pick a window to share",
          text: "Starts as a local preview first. Live streaming only begins once you check the box.",
        },
        {
          step: "03",
          title: "Speak via shortcut or orb",
          text: "Press Ctrl+Alt+Space or click the floating orb to talk for up to 30 seconds.",
        },
        {
          step: "04",
          title: "Cancel in one keystroke",
          text: "Ctrl+Alt+Backspace or the Stop button immediately cancels every active stream.",
        },
      ],
    },
    providers: {
      eyebrow: "Providers",
      title: "Bring your own key, existing subscription, or local model.",
      description:
        "No lock-in. Use your own API key, reuse CLI sessions already signed in on your machine, or run locally.",
      tabsAria: "Provider categories",
      filters: [
        { id: "all" as const, label: "All (7)" },
        { id: "api" as const, label: "API" },
        { id: "subscription" as const, label: "Subscriptions" },
        { id: "local" as const, label: "Local" },
      ],
      terraTitle: "Background analysis · GPT-6.1 Terra",
      terraBodyPre: "Enable ",
      terraBodyBold: "“Route detailed checks to Terra”",
      terraBodyPost:
        " in settings to hand off longer code or debugging tasks to Terra in the background while you keep working.",
      items: [
        {
          name: "Gemini Live",
          category: "api" as const,
          categoryLabel: "API",
          auth: "Gemini API key",
          note: "Drives live window sharing, voice questions, and 80 ms on-screen reply streaming.",
        },
        {
          name: "OpenAI",
          category: "api" as const,
          categoryLabel: "API",
          auth: "OpenAI API key",
          note: "For standard chat answers and GPT-6.1 Terra background inspections.",
        },
        {
          name: "Qwen",
          category: "api" as const,
          categoryLabel: "API",
          auth: "DashScope API key",
          note: "Connects directly via API as an alternative cloud model option.",
        },
        {
          name: "ChatGPT · Codex",
          category: "subscription" as const,
          categoryLabel: "Subscription",
          auth: "codex login status",
          note: "Reuses your signed-in Codex CLI session so Terra runs without an extra API key.",
        },
        {
          name: "Google · Antigravity",
          category: "subscription" as const,
          categoryLabel: "Subscription",
          auth: "agy login --status",
          note: "Reads your local Antigravity session to connect to Google models.",
        },
        {
          name: "Qwen Code",
          category: "subscription" as const,
          categoryLabel: "Subscription",
          auth: "Qwen Code /auth",
          note: "Works directly with your Qwen Code CLI login.",
        },
        {
          name: "Ollama",
          category: "local" as const,
          categoryLabel: "Local",
          auth: "http://127.0.0.1:11434",
          note: "Runs open models hosted on your own machine entirely on localhost.",
        },
      ],
    },
    install: {
      privacyEyebrow: "Privacy & boundaries",
      privacyTitle: "Always clear on what leaves your PC.",
      privacyItems: [
        {
          title: "Keys stay in memory only",
          body: "API keys live in memory while the app is open and are never saved as plain text on disk.",
        },
        {
          title: "Local preview first, max 1 frame/sec",
          body: "Selecting a window never uploads immediately. Live sharing requires explicit opt-in and caps at 1 JPEG frame per second.",
        },
        {
          title: "Your cursor stays yours",
          body: "On-screen pointers draw a temporary indicator beside a target; your mouse is never moved or clicked for you.",
        },
      ],
      installEyebrow: "Windows setup",
      installTitle: "Single executable or build from source.",
      installBodyPre: "The prebuilt ",
      installBodyPost:
        " binary runs directly on Windows 10/11 with Microsoft Edge WebView2 Runtime.",
      downloadBtn: "Download for Windows",
      repoBtn: "Open GitHub repo",
      copy: "Copy",
      copied: "Copied",
      copyAriaSuffix: "command",
      commands: [
        {
          id: "desktop",
          label: "Desktop app from source",
          command: "cargo run --locked",
        },
        {
          id: "headless",
          label: "Local background service only",
          command: "cargo run --locked -- --headless",
        },
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "Common questions.",
      description:
        "Key details on privacy, live screen limits, and running with local models.",
      items: [
        {
          id: "keys",
          question: "Are my API keys saved on disk?",
          answer:
            "No. NextEra never writes API keys to disk—they stay strictly in memory while the app is running.",
        },
        {
          id: "screen",
          question: "Does screen sharing upload frames as soon as I pick a window?",
          answer:
            "No. Picking a window opens a local preview first. Live streaming only starts when you check the continuous-send box, capped at 1 JPEG frame per second.",
        },
        {
          id: "cursor",
          question: "Does the pointer feature move my mouse?",
          answer:
            "No. The target overlay draws a temporary marker beside the element for up to 8 seconds without touching your system cursor.",
        },
        {
          id: "terra",
          question: "When does GPT-6.1 Terra step in?",
          answer:
            "When you enable detailed-check routing in settings, deeper code or debugging questions are handed off in the background via your Codex subscription or OpenAI API key.",
        },
        {
          id: "local",
          question: "Can I run with local models on my own machine?",
          answer:
            "Yes. Select Ollama from the provider list to connect directly to models running on your localhost.",
        },
      ],
    },
    cta: {
      eyebrow: "Windows 10 / 11 · Desktop app",
      title: "Talk without breaking your desktop flow.",
      description:
        "Grab the ready-to-run Windows release or compile from source with one command. Full control stays with you.",
      downloadBtn: "Download for Windows",
      repoBtn: "GitHub repository",
    },
    footer: {
      rights: "© 2026 NextEra · All rights reserved",
      repo: "NextEra Repo",
      kit: "next-kit",
      releases: "Releases",
    },
  },
} as const;

export type TranslationBundle = (typeof TRANSLATIONS)[Locale];

interface LanguageContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  t: TranslationBundle;
}

export const LanguageContext = createContext<LanguageContextValue>({
  locale: "tr",
  setLocale: () => {},
  t: TRANSLATIONS.tr,
});

export function useLanguage() {
  return useContext(LanguageContext);
}
