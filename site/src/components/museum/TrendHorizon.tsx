import { useId, useMemo, useState } from "react";
import { motion } from "motion/react";
import { scaleLinear } from "d3-scale";
import { area, curveMonotoneX, line } from "d3-shape";
import { useLang } from "../../lib/i18n";
import type { Series } from "../../lib/types";
import { useFormat } from "./bits";

const W = 900;
const H = 400;
const M = { top: 28, right: 28, bottom: 40, left: 64 };

export interface Highlight {
  year: number;
  value: number;
  colour: string;
  label: string;
}

export default function TrendHorizon({ s, highlight }: { s: Series; highlight?: Highlight }) {
  const { t, lang } = useLang();
  const f = useFormat();
  const uid = useId().replace(/:/g, "");
  const pts = s.points;
  const curve = s.projection.curve;
  const last = pts[pts.length - 1];
  const firstFuture = curve[0]?.year ?? last.year + 1;
  const [scrub, setScrub] = useState(2046);

  const { x, y, realPath, projPath, bandPath, yTicks, xTicks } = useMemo(() => {
    const years = [pts[0].year, 2046];
    const maxV = Math.max(...pts.map((p) => p.value), ...curve.map((c) => c.high)) * 1.08;
    const x = scaleLinear().domain(years).range([M.left, W - M.right]);
    const y = scaleLinear().domain([0, maxV]).nice().range([H - M.bottom, M.top]);
    const real = line<{ year: number; value: number }>().x((d) => x(d.year)).y((d) => y(d.value)).curve(curveMonotoneX);
    const proj = [{ year: last.year, value: last.value }, ...curve.map((c) => ({ year: c.year, value: c.likely }))];
    const band = area<{ year: number; low: number; high: number }>()
      .x((d) => x(d.year)).y0((d) => y(d.low)).y1((d) => y(d.high)).curve(curveMonotoneX);
    const bandData = [{ year: last.year, low: last.value, high: last.value }, ...curve];
    const xTicks: number[] = [];
    for (let yr = Math.ceil(pts[0].year / 5) * 5; yr <= 2046; yr += 5) xTicks.push(yr);
    return {
      x, y,
      realPath: real(pts) ?? "",
      projPath: real(proj) ?? "",
      bandPath: band(bandData) ?? "",
      yTicks: y.ticks(4),
      xTicks,
    };
  }, [pts, curve, last]);

  const scrubPoint = curve.find((c) => c.year === scrub) ?? curve[curve.length - 1];
  const targets = Object.entries(s.projection.targets);
  const better = s.better_when === "lower" ? t("betterLower") : t("betterHigher");
  const unit = f.unit(s);
  const t2046 = s.projection.targets["2046"];
  const summary =
    lang === "fr"
      ? `${f.label(s)} : de ${f.value(pts[0].value)} en ${pts[0].year} à ${f.value(last.value)} en ${last.year} (${unit}). Projection probable : ${f.value(t2046.likely)} en 2046, entre ${f.value(t2046.range[0])} et ${f.value(t2046.range[1])}.`
      : `${f.label(s)}: from ${f.value(pts[0].value)} in ${pts[0].year} to ${f.value(last.value)} in ${last.year} (${unit}). Likely projection: ${f.value(t2046.likely)} in 2046, between ${f.value(t2046.range[0])} and ${f.value(t2046.range[1])}.`;
  const sources = [...new Set(pts.map((p) => p.source).filter(Boolean))];
  const modelNames: Record<string, string> = { fast: t("modelFast"), steady: t("modelSteady"), slowing: t("modelSlowing") };

  const draw = { hidden: { pathLength: 0, opacity: 0 }, shown: { pathLength: 1, opacity: 1 } };

  return (
    <figure className="glass rounded-3xl p-4 sm:p-6" aria-labelledby={`${uid}-cap`}>
      <figcaption id={`${uid}-cap`} className="mb-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-1">
        <span className="font-display text-2xl font-semibold sm:text-3xl">{f.label(s)}</span>
        <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--room-accent)]">{better}</span>
      </figcaption>
      <p className="sr-only">{summary}</p>

      <motion.svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-auto w-full overflow-visible"
        aria-hidden="true"
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.4 }}
      >
        <defs>
          <linearGradient id={`${uid}-band`} x1="0" x2="1">
            <stop offset="0%" stopColor="var(--scene-light)" stopOpacity="0.05" />
            <stop offset="100%" stopColor="var(--scene-light)" stopOpacity="0.22" />
          </linearGradient>
          <filter id={`${uid}-glow`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {/* grid */}
        {yTicks.map((v) => (
          <g key={v}>
            <line x1={M.left} x2={W - M.right} y1={y(v)} y2={y(v)} stroke="rgba(255,255,255,0.06)" />
            <text x={M.left - 10} y={y(v)} dy="0.32em" textAnchor="end" className="fill-[#8b94a1] font-mono text-[12px]">{f.compact(v)}</text>
          </g>
        ))}
        {xTicks.map((yr) => (
          <text key={yr} x={x(yr)} y={H - M.bottom + 24} textAnchor="middle" className="fill-[#8b94a1] font-mono text-[12px]">{yr}</text>
        ))}
        {/* future zone */}
        <rect x={x(last.year)} y={M.top} width={W - M.right - x(last.year)} height={H - M.top - M.bottom} fill="rgba(255,255,255,0.015)" />
        <line x1={x(last.year)} x2={x(last.year)} y1={M.top} y2={H - M.bottom} stroke="rgba(255,255,255,0.18)" strokeDasharray="2 4" />
        <text x={x(last.year) + 8} y={M.top + 12} className="fill-[#8b94a1] font-mono text-[11px] uppercase tracking-widest">{t("projection")} →</text>

        {/* band, then the real curve drawing itself, then the projection */}
        <motion.path d={bandPath} fill={`url(#${uid}-band)`} variants={{ hidden: { opacity: 0 }, shown: { opacity: 1 } }} transition={{ delay: 2.1, duration: 0.8 }} />
        <motion.path d={realPath} fill="none" stroke="#E9EDF2" strokeWidth={2.6} strokeLinecap="round" variants={draw} transition={{ duration: 1.4, ease: "easeInOut" }} />
        <motion.path d={projPath} fill="none" stroke="var(--scene-light)" strokeWidth={2.6} strokeDasharray="7 7" filter={`url(#${uid}-glow)`} variants={draw} transition={{ delay: 1.5, duration: 1.2, ease: "easeOut" }} />

        {/* real points */}
        {pts.map((p) => (
          <motion.circle
            key={p.year}
            cx={x(p.year)} cy={y(p.value)} r={p.estimated ? 5 : 3.2}
            fill={p.estimated ? "#06070A" : "#E9EDF2"}
            stroke="#E9EDF2" strokeWidth={p.estimated ? 1.6 : 0}
            variants={{ hidden: { opacity: 0 }, shown: { opacity: 1 } }}
            transition={{ delay: 1.4 * ((p.year - pts[0].year) / Math.max(1, last.year - pts[0].year)) }}
          />
        ))}

        {/* "now" marker pulses once the real curve arrives */}
        <motion.g variants={{ hidden: { opacity: 0 }, shown: { opacity: 1 } }} transition={{ delay: 1.35 }}>
          <circle cx={x(last.year)} cy={y(last.value)} r={7} fill="none" stroke="var(--room-accent)" strokeWidth={1.5} className="pulse-ring" />
          <circle cx={x(last.year)} cy={y(last.value)} r={5} fill="var(--room-accent)" />
          <text x={x(last.year) - 10} y={y(last.value) - 14} textAnchor="end" className="fill-[#E9EDF2] font-mono text-[12px]">{t("now")} · {f.compact(last.value)}</text>
        </motion.g>

        {/* target years */}
        {targets.map(([yr, v]) => (
          <motion.g key={yr} variants={{ hidden: { opacity: 0 }, shown: { opacity: 1 } }} transition={{ delay: 2.3 }}>
            <line x1={x(+yr)} x2={x(+yr)} y1={y(v.range[1]) - 6} y2={y(v.range[0]) + 6} stroke="var(--scene-light)" strokeOpacity={0.6} />
            <circle cx={x(+yr)} cy={y(v.likely)} r={3.5} fill="var(--scene-light)" />
          </motion.g>
        ))}

        {/* scrubber crosshair */}
        {scrubPoint && scrubPoint.year > last.year && (
          <g>
            <line x1={x(scrubPoint.year)} x2={x(scrubPoint.year)} y1={M.top} y2={H - M.bottom} stroke="rgba(255,255,255,0.22)" />
            <circle cx={x(scrubPoint.year)} cy={y(scrubPoint.likely)} r={4} fill="#06070A" stroke="var(--scene-light)" strokeWidth={2} />
          </g>
        )}

        {/* the exhibit the visitor is looking at */}
        {highlight && (
          <motion.g key={`${highlight.year}-${highlight.value}`} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} style={{ transformBox: "fill-box", transformOrigin: "center" }}>
            <circle cx={x(highlight.year)} cy={y(highlight.value)} r={14} fill={highlight.colour} fillOpacity={0.18} />
            <circle cx={x(highlight.year)} cy={y(highlight.value)} r={6.5} fill={highlight.colour} />
            <text x={x(highlight.year) - 12} y={y(highlight.value) + 24} textAnchor="end" className="font-mono text-[12px]" fill={highlight.colour}>
              {highlight.label} · {f.compact(highlight.value)}
            </text>
          </motion.g>
        )}
      </motion.svg>

      {/* year scrubber: a native slider, so it works with keyboard and screen readers */}
      <div className="mt-2 grid gap-3 px-1 sm:grid-cols-[1fr_auto] sm:items-center">
        <label className="flex items-center gap-3 text-sm text-ink-dim">
          <span className="mono-num w-12 text-ink">{scrub}</span>
          <input
            type="range"
            min={firstFuture}
            max={2046}
            value={scrub}
            onChange={(e) => setScrub(+e.target.value)}
            className="w-full accent-[var(--scene-light)]"
            aria-label={`${t("year")} (${t("projection")})`}
            aria-valuetext={scrubPoint ? `${scrub}: ${f.value(scrubPoint.likely, unit)}` : String(scrub)}
          />
        </label>
        {scrubPoint && (
          <p className="mono-num text-sm" aria-live="polite">
            <span className="text-[var(--scene-light)]">{f.value(scrubPoint.likely)}</span>{" "}
            <span className="text-ink-faint">{unit} · {t("band").toLowerCase()} {f.compact(scrubPoint.low)}–{f.compact(scrubPoint.high)}</span>
          </p>
        )}
      </div>

      <details className="mt-4 rounded-xl border border-white/5 px-4 py-3">
        <summary className="cursor-pointer font-mono text-[0.72rem] uppercase tracking-[0.16em] text-ink-dim hover:text-ink">{t("howPredicted")}</summary>
        <ul className="mt-3 grid gap-3 sm:grid-cols-3">
          {Object.entries(s.projection.models).map(([k, v]) => (
            <li key={k} className="rounded-lg bg-white/[0.03] p-3 text-sm">
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--room-accent)]">{modelNames[k] ?? k}</span>
              <p className="mt-1 text-ink-dim" lang="en">{v}</p>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-ink-faint">
          {lang === "fr"
            ? "La valeur « probable » est le modèle du milieu, chaque année ; la bande va du plus bas au plus haut. Calculé par "
            : "The \"likely\" value is the middle model each year; the band runs from the lowest to the highest. Computed by "}
          <code className="font-mono">{s.projection.method}</code>.
        </p>
        <p className="mt-2 text-xs text-ink-faint">
          {t("source")} :{" "}
          {sources.map((u, i) => (
            <a key={u} href={u.startsWith("http") ? u : undefined} target="_blank" rel="noreferrer" className="break-all text-[var(--room-accent)] underline underline-offset-2">
              {u.replace(/^https?:\/\//, "").slice(0, 60)}{i < sources.length - 1 ? ", " : ""}
            </a>
          ))}
        </p>
        <table className="sr-only">
          <caption>{t("dataTable")}: {f.label(s)} ({unit})</caption>
          <thead><tr><th>{t("year")}</th><th>{t("value")}</th><th>{t("kind")}</th></tr></thead>
          <tbody>
            {pts.map((p) => <tr key={p.year}><td>{p.year}</td><td>{f.value(p.value)}</td><td>{p.estimated ? t("estimated") : t("real")}</td></tr>)}
            {targets.map(([yr, v]) => <tr key={yr}><td>{yr}</td><td>{f.value(v.likely)} ({t("low")} {f.value(v.range[0])}, {t("high")} {f.value(v.range[1])})</td><td>{t("projection")}</td></tr>)}
          </tbody>
        </table>
      </details>
    </figure>
  );
}
