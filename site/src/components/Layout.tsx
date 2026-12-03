import { cloneElement, useEffect, useState } from "react";
import { Link, ScrollRestoration, useLocation, useOutlet } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { useLang } from "../lib/i18n";

export function useRoomMood(accent: string | undefined, scene?: string) {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("mood");
    root.style.setProperty("--room-accent", accent ?? "#00F0FF");
    root.style.setProperty("--scene-light", scene ?? accent ?? "#00F0FF");
  }, [accent, scene]);
}

function LangSwitch() {
  const { lang, setLang, t } = useLang();
  return (
    <div role="group" aria-label="Langue / Language" className="flex rounded-full border border-white/10 p-0.5 text-xs font-mono">
      {(["fr", "en"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          title={lang === l ? undefined : t("switchTo")}
          className={`rounded-full px-3 py-1.5 uppercase tracking-widest transition-colors ${
            lang === l ? "bg-[var(--room-accent)] text-[#06070A] font-semibold" : "text-ink-dim hover:text-ink"
          }`}
        >
          <span aria-hidden="true">{l}</span>
          <span className="sr-only">{l === "fr" ? "Français" : "English"}</span>
        </button>
      ))}
    </div>
  );
}

export default function Layout() {
  const { t } = useLang();
  const location = useLocation();
  const outlet = useOutlet();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  // A soft light that follows the mouse across the grid (idea from the mobility & music team's hall)
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const on = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        document.documentElement.style.setProperty("--mx", `${e.clientX}px`);
        document.documentElement.style.setProperty("--my", `${e.clientY}px`);
      });
    };
    window.addEventListener("pointermove", on, { passive: true });
    return () => { window.removeEventListener("pointermove", on); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div className="void-grid vignette min-h-dvh">
      <div aria-hidden="true" className="cursor-light" />
      <a href="#main" className="skip-link">{t("skip")}</a>
      <header className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${scrolled ? "border-white/5 bg-[#06070A]/75 backdrop-blur-md" : "border-transparent"}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link to="/" className="group flex items-center gap-3" aria-label={`${t("museum")}, 2006–2046 — ${t("backToHub")}`}>
            <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
              <circle cx="16" cy="16" r="12" fill="none" stroke="var(--room-accent)" strokeWidth="1.6" />
              <path d="M16 6v10l7 4" fill="none" stroke="var(--room-accent)" strokeWidth="1.6" strokeLinecap="round" className="origin-center transition-transform duration-700 group-hover:rotate-[360deg]" style={{ transformBox: "fill-box", transformOrigin: "16px 16px" }} />
            </svg>
            <span className="hidden flex-col leading-tight sm:flex">
              <span className="font-display text-lg font-semibold">{t("museum")}</span>
              <span className="mono-num text-[0.65rem] tracking-[0.3em] text-ink-faint">2006 — 2046</span>
            </span>
          </Link>
          <LangSwitch />
        </div>
      </header>

      <main id="main" tabIndex={-1} className="relative z-10 outline-none">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            {outlet && cloneElement(outlet, { key: location.pathname })}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="relative z-10 border-t border-white/5 px-6 py-10 text-center text-sm text-ink-faint">
        <p className="mx-auto max-w-3xl">{t("footer")}</p>
      </footer>
      <ScrollRestoration />
    </div>
  );
}
