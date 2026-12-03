import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { useLang } from "../../lib/i18n";
import type { Exhibit, Milestone } from "../../lib/types";
import { playMemory, souvenirLevel, speak, stopMemory, stopSpeaking } from "../../lib/souvenir";
import { FallbackTag, Placeholder } from "./bits";

export type GalleryItem =
  | { kind: "milestone"; m: Milestone }
  | { kind: "wall" }
  | { kind: "exhibit"; e: Exhibit };

/** The museum label: what you read once you have walked up to a piece. A modal dialog. */
export default function Cartel({ item, onClose }: { item: GalleryItem | null; onClose: () => void }) {
  return createPortal(
    <AnimatePresence>{item && item.kind !== "wall" && <Panel key={item.kind === "milestone" ? item.m.id : item.e.id} item={item} onClose={onClose} />}</AnimatePresence>,
    document.body,
  );
}

function Panel({ item, onClose }: { item: Exclude<GalleryItem, { kind: "wall" }>; onClose: () => void }) {
  const { t, pick, lang } = useLang();
  const closeRef = useRef<HTMLButtonElement>(null);
  const [reading, setReading] = useState(false);
  const [playing, setPlaying] = useState(false);
  const stopRef = useRef<(() => void) | null>(null);

  const obj: object = item.kind === "milestone" ? item.m : item.e;
  const year = item.kind === "milestone" ? item.m.year : item.e.year;
  const title = pick(obj, item.kind === "milestone" ? "name" : "title").text;
  const body = pick(obj, item.kind === "milestone" ? "what_it_does" : "story");
  const dataPoint = pick(obj, "data_point").text;
  const note = pick(obj, "memory_note").text;
  const level = souvenirLevel(year);

  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (ev: KeyboardEvent) => ev.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      stopSpeaking();
      stopRef.current?.();
      stopMemory();
      before?.focus({ preventScroll: true });
    };
  }, [onClose]);

  const toggleRead = () => {
    if (reading) {
      stopSpeaking();
      setReading(false);
      return;
    }
    const text = [String(year), title, body.text, dataPoint, note].filter(Boolean).join(". ");
    const textLang = body.fallback ? (lang === "fr" ? "en" : "fr") : lang;
    speak(text, textLang, () => setReading(false));
    setReading(true);
  };

  const togglePlay = async () => {
    if (item.kind !== "exhibit") return;
    if (playing) {
      stopRef.current?.();
      setPlaying(false);
      return;
    }
    stopRef.current = await playMemory(item.e);
    setPlaying(true);
  };

  const m = item.kind === "milestone" ? item.m : null;
  const e = item.kind === "exhibit" ? item.e : null;
  const image = m?.image ?? e?.image ?? null;

  return (
    <motion.div className="fixed inset-0 z-[55] flex justify-end" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <button type="button" aria-label={t("close")} tabIndex={-1} onClick={onClose} className="absolute inset-0 cursor-default bg-black/40" />
      <motion.aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="cartel-title"
        initial={{ x: 60, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: 60, opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="glass relative m-3 flex w-full max-w-md flex-col overflow-y-auto rounded-3xl border-[var(--room-accent)]/30 bg-[#090b10]/95 sm:m-5"
      >
        <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-black/50">
          {image ? (
            <img src={image} alt={m ? m.visual_description || m.name : pick(e!, "alt_text").text} className="h-full w-full object-cover" />
          ) : (
            <Placeholder className="h-full w-full" quiet={!!m?.image_note} />
          )}
          <span className="absolute left-3 top-3 stamp bg-black/60 text-[var(--room-accent)] backdrop-blur">
            {e ? `✦ ${t("memory")}` : m?.status === "verified" ? `◆ ${t("verified")}` : t("toCheck")}
          </span>
        </div>

        <div className="flex flex-col gap-4 p-6">
          <div className="flex items-start justify-between gap-3">
            <p className="mono-num text-4xl font-semibold text-[var(--room-accent)] text-glow">{year}</p>
            <button ref={closeRef} type="button" onClick={onClose} className="rounded-full border border-white/15 px-3 py-1.5 font-mono text-xs uppercase tracking-widest text-ink-dim hover:text-ink">
              {t("close")} ✕
            </button>
          </div>
          <h2 id="cartel-title" className="font-display text-3xl font-semibold leading-tight">
            {title}
            <FallbackTag show={pick(obj, item.kind === "milestone" ? "name" : "title").fallback} />
          </h2>
          {m?.maker && <p className="-mt-2 text-sm text-ink-faint">{m.maker}</p>}
          <p className="leading-relaxed text-ink-dim" lang={body.fallback ? (lang === "fr" ? "en" : "fr") : undefined}>
            {body.text}
            <FallbackTag show={body.fallback} />
          </p>

          {dataPoint && (
            <div className="rounded-xl border border-white/5 bg-white/[0.03] p-3">
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-ink-faint">{t("dataPoint")}</p>
              <p className="mt-1 text-ink">{dataPoint}</p>
            </div>
          )}
          {note && (
            <blockquote className="border-l-2 border-[var(--room-accent)] pl-4 font-display text-lg italic leading-snug text-ink-dim">
              <span className="sr-only">{t("testimony")} : </span>« {note} »
            </blockquote>
          )}
          {e && e.year > 2026 && (
            <div className="flex items-center gap-3 text-xs text-ink-faint">
              <span className="font-mono uppercase tracking-[0.18em]">{t("memoryClarity")}</span>
              <span className="h-1 flex-1 overflow-hidden rounded-full bg-white/10" role="img" aria-label={`${level} %`}>
                <span className="block h-full bg-[var(--room-accent)]" style={{ width: `${level}%` }} />
              </span>
              <span className="mono-num">{level}%</span>
            </div>
          )}
          {e?.inspiration && (
            <p className="text-sm text-ink-faint" lang="en"><span className="text-ink-dim">{t("inspiration")} :</span> {e.inspiration}</p>
          )}

          <div className="flex flex-wrap gap-2 pt-1">
            <button type="button" onClick={toggleRead} aria-pressed={reading} className="rounded-full bg-[var(--room-accent)] px-4 py-2 text-sm font-semibold text-[#06070A]">
              {reading ? `■ ${t("stopReading")}` : `▶ ${t("readAloud")}`}
            </button>
            {e && (
              <button type="button" onClick={togglePlay} aria-pressed={playing} className="rounded-full border border-[var(--room-accent)]/60 px-4 py-2 text-sm text-[var(--room-accent)]">
                {playing ? `■ ${t("stopMemory")}` : `♪ ${t("playMemory")}`}
              </button>
            )}
          </div>

          <div className="mt-2 space-y-1 border-t border-white/5 pt-4 text-xs text-ink-faint">
            {e && (
              <Link to={`/exhibit/${e.id}`} className="block text-[var(--room-accent)] underline underline-offset-2">{t("openSheet")} →</Link>
            )}
            {m?.source && (
              <a href={m.source} target="_blank" rel="noreferrer" className="block break-all underline underline-offset-2">
                {t("source")} : {m.source}
              </a>
            )}
            {m?.text_source && <p>{t("textFrom")} : {m.text_source}</p>}
            {m?.image && m.image_page && (
              <a href={m.image_page} target="_blank" rel="noreferrer" className="block underline underline-offset-2">
                {t("photo")} : {m.image_credit} · {m.image_license}
              </a>
            )}
            {e?.image && <p>{e.image_credit ?? t("aiImage")}</p>}
          </div>
        </div>
      </motion.aside>
    </motion.div>
  );
}

