import { useEffect, useState } from "react";
import { useLang } from "../../lib/i18n";
import type { Series } from "../../lib/types";

export function useMedia(query: string) {
  const [match, setMatch] = useState(() => typeof window !== "undefined" && window.matchMedia(query).matches);
  useEffect(() => {
    const m = window.matchMedia(query);
    const on = () => setMatch(m.matches);
    on();
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, [query]);
  return match;
}

export function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Small tag shown when the text is in the other language (missing translation). */
export function FallbackTag({ show }: { show: boolean }) {
  const { lang } = useLang();
  if (!show) return null;
  const other = lang === "fr" ? "EN" : "FR";
  return (
    <span
      className="ml-1.5 inline-block rounded border border-white/15 px-1 align-middle font-mono text-[0.6rem] tracking-wider text-ink-faint"
      title={lang === "fr" ? "Texte disponible uniquement en anglais" : "Text only available in French"}
      lang={other.toLowerCase()}
    >
      {other}
    </span>
  );
}

/** Text in the current language, falling back to the other one with a tag. */
export function T({ obj, field, as: Tag = "span", className, tag = true }: { obj: object; field: string; as?: "span" | "p" | "h3" | "h2" | "h1"; className?: string; tag?: boolean }) {
  const { pick, lang } = useLang();
  const { text, fallback } = pick(obj, field);
  if (!text) return null;
  return (
    <Tag className={className} lang={fallback ? (lang === "fr" ? "en" : "fr") : undefined}>
      {text}
      <FallbackTag show={tag && fallback} />
    </Tag>
  );
}

/** The figure and the first-person testimony some rooms carry (data_point, memory_note). */
export function FigureAndTestimony({ obj, compact = false }: { obj: object; compact?: boolean }) {
  const { t, pick } = useLang();
  const fig = pick(obj, "data_point");
  const note = pick(obj, "memory_note");
  if (!fig.text && !note.text) return null;
  return (
    <div className="flex flex-col gap-3">
      {fig.text && (
        <div className="rounded-xl border border-white/5 bg-white/[0.03] px-3 py-2">
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-ink-faint">{t("dataPoint")}</p>
          <p className={`mt-0.5 text-ink ${compact ? "text-sm" : ""}`}>{fig.text}<FallbackTag show={fig.fallback && !compact} /></p>
        </div>
      )}
      {note.text && (
        <blockquote className={`border-l-2 border-[var(--room-accent)] pl-3 font-display italic leading-snug text-ink-dim ${compact ? "text-base" : "text-lg"}`}>
          <span className="sr-only">{t("testimony")} : </span>« {note.text} »
        </blockquote>
      )}
    </div>
  );
}

/** Holographic blueprint shown until a picture or model is added. */
export function Placeholder({ path, label, className = "", quiet = false }: { path?: string; label?: string; className?: string; quiet?: boolean }) {
  const { t } = useLang();
  return (
    <div className={`${quiet ? "bg-[#0a0c10]" : "holo"} flex items-center justify-center ${className}`} role="img" aria-label={label ?? t("awaiting")}>
      {!quiet && (
        <svg viewBox="0 0 120 120" className="h-1/2 max-h-28 w-1/2 max-w-28 opacity-80" aria-hidden="true">
          <g fill="none" stroke="var(--room-accent)" strokeWidth="0.8">
            <circle cx="60" cy="60" r="44" strokeDasharray="2 4" />
            <circle cx="60" cy="60" r="28" />
            <path d="M60 8v20M60 92v20M8 60h20M92 60h20" />
            <path d="M42 70l12-22 8 14 6-8 10 16z" strokeLinejoin="round" />
            <circle cx="72" cy="46" r="4" />
          </g>
        </svg>
      )}
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-0.5 p-3 text-left">
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-[var(--room-accent)]">{label ?? t("awaiting")}</span>
        {path && <span className="truncate font-mono text-[0.6rem] text-ink-faint">{path}</span>}
      </div>
    </div>
  );
}

export function useFormat() {
  const { num, lang } = useLang();
  return {
    value(v: number, unit?: string) {
      const n = Math.abs(v) < 100 ? num(v, { maximumFractionDigits: 1 }) : num(Math.round(v));
      return unit ? `${n} ${unit}` : n;
    },
    compact(v: number) {
      return Math.abs(v) < 100 ? num(v, { maximumFractionDigits: 1 }) : num(v, { notation: "compact", maximumFractionDigits: 1 });
    },
    unit(s: Series) {
      return lang === "fr" ? s.unit_fr : s.unit;
    },
    label(s: Series) {
      return lang === "fr" ? s.label_fr : s.label_en;
    },
  };
}

export const SCENE_COLOUR = { likely: "", hopeful: "#34D399", worst: "#F43F5E" } as const;
