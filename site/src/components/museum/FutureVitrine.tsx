import { Link } from "react-router-dom";
import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { useLang } from "../../lib/i18n";
import type { Exhibit, Milestone, Scenario, Series } from "../../lib/types";
import { FigureAndTestimony, Placeholder, T, useFormat } from "./bits";

const SLOT_FILE = (e: { year: number; scenario: string }) => `handoff/<domain>/${e.year}-${e.scenario}.png`;

export function ConfidenceMeter({ level }: { level: Exhibit["confidence"] }) {
  const { t } = useLang();
  const n = { low: 1, medium: 2, high: 3 }[level];
  return (
    <div className="flex items-center gap-2" aria-label={`${t("confidence")} : ${t(`conf_${level}`)}`} role="img">
      <span className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-ink-faint">{t("confidence")}</span>
      <span className="flex gap-1" aria-hidden="true">
        {[1, 2, 3].map((i) => (
          <span key={i} className={`h-2 w-5 rounded-sm ${i <= n ? "bg-[var(--scene-light)]" : "bg-white/10"}`} />
        ))}
      </span>
      <span className="text-xs text-ink-dim" aria-hidden="true">{t(`conf_${level}`)}</span>
    </div>
  );
}

export function ExhibitImage({ e, className = "" }: { e: Exhibit; className?: string }) {
  const { pick, t } = useLang();
  if (!e.image) return <Placeholder path={e.kind === "story" ? undefined : SLOT_FILE(e).replace("<domain>", e.domain)} className={className} />;
  return (
    <figure className={`relative ${className}`}>
      <img src={e.image} alt={pick(e, "alt_text").text} loading="lazy" decoding="async" width={1200} height={900} className="h-full w-full object-cover object-[50%_22%]" />
      <figcaption className="absolute bottom-2 right-2 rounded bg-black/70 px-2 py-0.5 font-mono text-[0.6rem] text-ink-dim">{t("aiImage")}</figcaption>
    </figure>
  );
}

export function Numbers({ e, series }: { e: Exhibit; series: Series[] }) {
  const { t } = useLang();
  const f = useFormat();
  if (!e.projected.length) return null;
  return (
    <dl className="grid gap-2 sm:grid-cols-2" aria-label={t("inNumbers")}>
      {e.projected.map((p) => {
        const s = series.find((x) => x.metric === p.metric);
        return (
          <div key={p.metric} className="rounded-xl border border-white/5 bg-white/[0.03] p-3">
            <dt className="text-xs leading-snug text-ink-faint">{s ? f.label(s) : p.metric}</dt>
            <dd className="mono-num mt-1 text-xl text-[var(--scene-light)]">
              {f.value(p.value)} <span className="text-sm text-ink-dim">{s ? f.unit(s) : p.unit}</span>
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

export function BuiltOn({ e, milestones, onJump }: { e: Exhibit; milestones: Milestone[]; onJump?: (id: string) => void }) {
  const { t, pick } = useLang();
  const items = e.based_on.map((id) => milestones.find((m) => m.id === id)).filter(Boolean) as Milestone[];
  if (!items.length) return null;
  return (
    <div>
      <h4 className="mb-2 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-ink-faint">{t("builtOn")}</h4>
      <ul className="flex flex-wrap gap-1.5">
        {items.map((m) => (
          <li key={m.id}>
            <a
              href={`#${m.id}`}
              onClick={(ev) => {
                if (!onJump) return;
                ev.preventDefault();
                onJump(m.id);
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--scene-light)]/40 px-2.5 py-1 text-xs text-ink-dim transition-colors hover:border-[var(--scene-light)] hover:text-ink"
            >
              <span className="mono-num text-[var(--scene-light)]">{m.year}</span> {pick(m, "name").text}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** One memory of the future, revealed like a hologram materialising. */
export default function FutureVitrine({
  e, series, milestones, onFocusExhibit, onJump, large = false,
}: {
  e: Exhibit; series: Series[]; milestones: Milestone[];
  onFocusExhibit?: (e: Exhibit | null) => void; onJump?: (id: string) => void; large?: boolean;
}) {
  const { t, lang } = useLang();
  const scenarioName: Record<Scenario, string> = { likely: t("likely"), hopeful: t("hopeful"), worst: t("worst") };
  // Watch an unclipped wrapper: a fully clipped element can read as invisible to the browser
  const wrap = useRef<HTMLDivElement>(null);
  const seen = useInView(wrap, { once: true, margin: "0px 0px -15% 0px" });

  return (
    <div ref={wrap}>
    <motion.article
      aria-labelledby={`${e.id}-title`}
      onMouseEnter={() => onFocusExhibit?.(e)}
      onFocusCapture={() => onFocusExhibit?.(e)}
      initial={{ clipPath: "inset(0 0 100% 0)", opacity: 0.4 }}
      animate={seen ? { clipPath: "inset(0 0 0% 0)", opacity: 1 } : undefined}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className={`glass relative flex flex-col overflow-hidden rounded-3xl ${large ? "lg:grid lg:grid-cols-[1.1fr_1fr]" : ""}`}
    >
      {/* scan line sweeping down while the vitrine opens */}
      <motion.span
        aria-hidden="true"
        initial={{ top: "0%", opacity: 1 }}
        animate={seen ? { top: "100%", opacity: 0 } : undefined}
        transition={{ duration: 1.1, ease: "easeInOut" }}
        className="pointer-events-none absolute inset-x-0 z-10 h-16 bg-gradient-to-b from-transparent via-[var(--scene-light)]/30 to-transparent"
      />
      <div className={`relative overflow-hidden ${large ? "aspect-[4/3] lg:aspect-auto lg:min-h-full" : "aspect-[4/3]"}`}>
        <ExhibitImage e={e} className="h-full w-full" />
        <motion.span
          initial={{ scale: 1.7, rotate: -14, opacity: 0 }}
          animate={seen ? { scale: 1, rotate: -6, opacity: 1 } : undefined}
          transition={{ delay: 0.85, type: "spring", stiffness: 260, damping: 16 }}
          className="stamp absolute left-4 top-4 bg-black/60 text-[var(--scene-light)] backdrop-blur"
        >
          ✦ {t("memory")}
        </motion.span>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="mono-num text-4xl font-semibold text-[var(--scene-light)] text-glow">{e.year}</span>
          {e.kind !== "story" && (
            <span className="rounded-full border border-[var(--scene-light)]/50 px-3 py-0.5 font-mono text-xs uppercase tracking-widest text-[var(--scene-light)]">
              {scenarioName[e.scenario]}
            </span>
          )}
          <ConfidenceMeter level={e.confidence} />
        </div>
        <h3 id={`${e.id}-title`} className="font-display text-3xl font-semibold leading-tight sm:text-4xl">
          <T obj={e} field="title" />
        </h3>
        <T obj={e} field="story" as="p" className="text-[1.02rem] leading-relaxed text-ink-dim" />
        <Numbers e={e} series={series} />
        <FigureAndTestimony obj={e} compact />
        <BuiltOn e={e} milestones={milestones} onJump={onJump} />
        {(e.breakthroughs_needed.length > 0 || e.limits.length > 0) && <details className="rounded-xl border border-white/5 px-4 py-3 text-sm">
          <summary className="cursor-pointer font-mono text-[0.7rem] uppercase tracking-[0.16em] text-ink-dim hover:text-ink">
            {t("breakthroughs")} · {t("stillLimits")}
          </summary>
          <div className="mt-3 grid gap-4 sm:grid-cols-2" lang={lang === "fr" ? "en" : undefined}>
            <ul className="space-y-1.5 text-ink-dim">
              {e.breakthroughs_needed.map((b) => <li key={b} className="flex gap-2"><span aria-hidden="true" className="text-[var(--scene-light)]">✓</span>{b}</li>)}
            </ul>
            <ul className="space-y-1.5 text-ink-dim">
              {e.limits.map((b) => <li key={b} className="flex gap-2"><span aria-hidden="true" className="text-ink-faint">○</span>{b}</li>)}
            </ul>
          </div>
        </details>}
        <Link to={`/exhibit/${e.id}`} className="mt-auto self-start font-mono text-xs uppercase tracking-[0.18em] text-[var(--scene-light)] underline-offset-4 hover:underline">
          {t("openExhibit")} →
        </Link>
      </div>
    </motion.article>
    </div>
  );
}

export function ComingSoon({ year, scenario }: { year: number; scenario: Scenario }) {
  const { t } = useLang();
  const scenarioName: Record<Scenario, string> = { likely: t("likely"), hopeful: t("hopeful"), worst: t("worst") };
  return (
    <article className="glass flex flex-col overflow-hidden rounded-3xl">
      <Placeholder className="aspect-[4/3] w-full" label={t("comingSoon")} />
      <div className="flex flex-col gap-2 p-6">
        <div className="flex items-center gap-3">
          <span className="mono-num text-4xl font-semibold text-[var(--scene-light)]">{year}</span>
          <span className="rounded-full border border-white/15 px-3 py-0.5 font-mono text-xs uppercase tracking-widest text-ink-dim">{scenarioName[scenario]}</span>
        </div>
        <p className="text-ink-dim">{t("comingSoonText")}</p>
      </div>
    </article>
  );
}
