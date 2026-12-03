import { useRef } from "react";
import { motion } from "motion/react";
import { useLang } from "../../lib/i18n";
import type { Scenario } from "../../lib/types";

const ORDER: Scenario[] = ["likely", "hopeful", "worst"];
const COLOUR: Record<Scenario, string> = { likely: "var(--room-accent)", hopeful: "#34D399", worst: "#F43F5E" };

/** A radio group: arrow keys move between scenarios, the choice is announced. */
export default function ScenarioSwitcher({ value, onChange }: { value: Scenario; onChange: (s: Scenario) => void }) {
  const { t } = useLang();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const names: Record<Scenario, string> = { likely: t("likely"), hopeful: t("hopeful"), worst: t("worst") };

  const onKey = (ev: React.KeyboardEvent, i: number) => {
    const d = ev.key === "ArrowRight" || ev.key === "ArrowDown" ? 1 : ev.key === "ArrowLeft" || ev.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    ev.preventDefault();
    const n = (i + d + ORDER.length) % ORDER.length;
    onChange(ORDER[n]);
    refs.current[n]?.focus();
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <p id="scenario-label" className="font-mono text-xs uppercase tracking-[0.24em] text-ink-dim">{t("scenario2046")}</p>
      <div role="radiogroup" aria-labelledby="scenario-label" className="glass relative flex rounded-full p-1">
        {ORDER.map((s, i) => {
          const on = s === value;
          return (
            <button
              key={s}
              ref={(el) => { refs.current[i] = el; }}
              type="button"
              role="radio"
              aria-checked={on}
              tabIndex={on ? 0 : -1}
              onClick={() => onChange(s)}
              onKeyDown={(ev) => onKey(ev, i)}
              className={`relative z-10 rounded-full px-5 py-2.5 font-mono text-sm uppercase tracking-widest transition-colors sm:px-7 ${on ? "text-[#06070A]" : "text-ink-dim hover:text-ink"}`}
            >
              {on && (
                <motion.span
                  layoutId="scenario-pill"
                  className="absolute inset-0 -z-10 rounded-full"
                  style={{ background: COLOUR[s], boxShadow: `0 0 30px -4px ${COLOUR[s]}` }}
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              {names[s]}
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">{t("scenarioNow")} {names[value]}</p>
    </div>
  );
}
