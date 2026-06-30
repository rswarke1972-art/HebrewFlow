// ===== LANGUAGE SYSTEM =====

// Inject progress tracker and PWA assets globally
if (typeof document !== "undefined") {
  if (!document.querySelector('script[src="progress.js"]')) {
    const script = document.createElement("script");
    script.src = "progress.js";
    document.head.appendChild(script);
  }

  // Dynamic PWA Manifest Injection
  if (!document.querySelector('link[rel="manifest"]')) {
    const link = document.createElement("link");
    link.rel = "manifest";
    link.href = "manifest.json";
    document.head.appendChild(link);
  }

  // Dynamic PWA Theme Color Meta
  if (!document.querySelector('meta[name="theme-color"]')) {
    const meta = document.createElement("meta");
    meta.name = "theme-color";
    meta.content = "#0f172a";
    document.head.appendChild(meta);
  }
}

// Register PWA Service Worker
if (typeof navigator !== "undefined" && "serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js")
      .then((reg) => console.log("Service Worker registered on scope:", reg.scope))
      .catch((err) => console.error("Service Worker registration failed:", err));
  });
}

// 🔥 SINGLE KEY (IMPORTANT)
let currentLanguage = localStorage.getItem("language") || "hebrew";

// ===== LOAD DATA =====
async function loadLanguageData() {
  try {
    const res = await fetch(`data/${currentLanguage}.json`);

    if (!res.ok) {
      throw new Error("Language file not found");
    }

    const data = await res.json();
    return data;

  } catch (err) {
    console.error("Error loading language:", err);

    // fallback to hebrew
    if (currentLanguage !== "hebrew") {
      localStorage.setItem("language", "hebrew");
      location.reload();
    }

    return {};
  }
}

// ===== SET LANGUAGE =====
function setLanguage(lang) {
  localStorage.setItem("language", lang);

  localStorage.setItem("sentenceIndex", 0);

  location.reload();
}
