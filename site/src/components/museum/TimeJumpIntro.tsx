import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { animate, AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLang } from "../../lib/i18n";

export const INTRO_KEY = "musee-intro-seen";

/** 2026 → 2046 in a few seconds: the subject's story, told before anything else. */
export default function TimeJumpIntro({ onDone }: { onDone: () => void }) {
  const { t } = useLang();
  const reduced = useReducedMotion();
  const [year, setYear] = useState(2026);
  const [phase, setPhase] = useState<"jump" | "arrive" | "gone">("jump");
  const skipRef = useRef<HTMLButtonElement>(null);

  const finish = () => {
    sessionStorage.setItem(INTRO_KEY, "1");
    setPhase("gone");
  };

  useEffect(() => {
    if (reduced) {
      finish();
      return;
    }
    skipRef.current?.focus({ preventScroll: true });
    const controls = animate(2026, 2046, {
      duration: 2.4,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setYear(Math.round(v)),
      onComplete: () => setPhase("arrive"),
    });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && finish();
    window.addEventListener("keydown", onKey);
    return () => {
      controls.stop();
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  useEffect(() => {
    if (phase !== "arrive") return;
    const id = setTimeout(finish, 1300);
    return () => clearTimeout(id);
  }, [phase]);

  // Rendered at the top of <body> so no transformed parent can trap the fixed overlay
  return createPortal(
    <AnimatePresence onExitComplete={onDone}>
      {phase !== "gone" && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${t("introLine1")} : 2026 → 2046`}
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center overflow-hidden bg-[#020305]"
          exit={{ opacity: 0, scale: 1.04, filter: "blur(8px)" }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          {/* scan lines and a sweeping beam */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-30 [background:repeating-linear-gradient(0deg,rgba(255,255,255,0.05)_0_1px,transparent_1px_3px)]" />
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 h-40 bg-gradient-to-b from-transparent via-[#00F0FF]/15 to-transparent"
            initial={{ top: "-20%" }}
            animate={{ top: "120%" }}
            transition={{ duration: 1.6, repeat: phase === "jump" ? Infinity : 0, ease: "linear" }}
          />

          <p className="mb-6 font-mono text-xs uppercase tracking-[0.5em] text-[#00F0FF]/80">
            {phase === "jump" ? t("introLine1") : t("introLine2")}
          </p>

          <div className="relative select-none" aria-hidden="true">
            <span className={`mono-num block text-[24vw] font-semibold leading-none text-white sm:text-[18vw] ${phase === "jump" ? "glitch-main" : ""}`}>{year}</span>
            {phase === "jump" && (
              <>
                <span className="mono-num glitch-a absolute inset-0 text-[24vw] font-semibold leading-none text-[#00F0FF] mix-blend-screen sm:text-[18vw]">{year}</span>
                <span className="mono-num glitch-b absolute inset-0 text-[24vw] font-semibold leading-none text-[#F43F5E] mix-blend-screen sm:text-[18vw]">{year}</span>
              </>
            )}
            {phase === "arrive" && (
              <motion.span
                className="absolute -inset-x-8 top-1/2 h-px bg-[#00F0FF]"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                style={{ boxShadow: "0 0 24px #00F0FF" }}
              />
            )}
          </div>

          <motion.p
            className="mt-8 max-w-xl px-6 text-center text-ink-dim"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: phase === "arrive" ? 1 : 0, y: phase === "arrive" ? 0 : 8 }}
          >
            {t("tagline")}
          </motion.p>

          <button
            ref={skipRef}
            type="button"
            onClick={finish}
            className="absolute right-5 top-5 rounded-full border border-white/20 px-4 py-2 font-mono text-xs uppercase tracking-widest text-ink-dim hover:border-white/50 hover:text-ink"
          >
            {t("skipIntro")} ↵
          </button>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
