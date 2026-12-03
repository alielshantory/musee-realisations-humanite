import { motion } from "motion/react";
import { useLang } from "../../lib/i18n";
import type { Exhibit, Milestone } from "../../lib/types";

const W = 640;
const H = 240;
const AXIS_Y = 200;
const X0 = 30;
const X1 = W - 30;

/** The past (a 2006–2026 axis of milestones) threads converging into the future exhibit. */
export default function LineageMap({ e, milestones }: { e: Exhibit; milestones: Milestone[] }) {
  const { t } = useLang();
  const years = milestones.map((m) => m.year);
  const y0 = Math.min(2006, ...years);
  const y1 = Math.max(2026, ...years);
  const x = (yr: number) => X0 + ((yr - y0) / (y1 - y0)) * (X1 - X0);
  const apex = { x: W / 2, y: 34 };
  const lit = new Set(e.based_on);
  // spread milestones of the same year a little so their dots don't overlap
  const seen: Record<number, number> = {};
  const dots = milestones.map((m) => {
    const k = (seen[m.year] = (seen[m.year] ?? 0) + 1) - 1;
    return { m, cx: x(m.year) + k * 7, cy: AXIS_Y };
  });

  return (
    <figure className="glass rounded-3xl p-4">
      <figcaption className="mb-1 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ink-faint">{t("lineage")}</figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" aria-hidden="true">
        <line x1={X0} x2={X1} y1={AXIS_Y} y2={AXIS_Y} stroke="rgba(255,255,255,0.15)" />
        {[y0, 2010, 2015, 2020, y1].filter((v, i, a) => a.indexOf(v) === i).map((yr) => (
          <text key={yr} x={x(yr)} y={AXIS_Y + 22} textAnchor="middle" className="fill-[#8b94a1] font-mono text-[11px]">{yr}</text>
        ))}
        {dots.filter((d) => lit.has(d.m.id)).map((d, i) => (
          <motion.path
            key={`${e.id}-${d.m.id}`}
            d={`M${d.cx},${d.cy} C${d.cx},${(d.cy + apex.y) / 2} ${apex.x},${apex.y + 80} ${apex.x},${apex.y}`}
            fill="none"
            stroke="var(--scene-light)"
            strokeWidth={1.6}
            strokeOpacity={0.8}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ delay: 0.15 + i * 0.12, duration: 0.9, ease: "easeOut" }}
          />
        ))}
        {dots.map((d) => (
          <circle key={d.m.id} cx={d.cx} cy={d.cy} r={lit.has(d.m.id) ? 5 : 2.5} fill={lit.has(d.m.id) ? "var(--scene-light)" : "rgba(255,255,255,0.3)"}>
            <title>{`${d.m.year} · ${d.m.name}`}</title>
          </circle>
        ))}
        <motion.g key={e.id} initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.9, type: "spring" }} style={{ transformBox: "fill-box", transformOrigin: "center" }}>
          <circle cx={apex.x} cy={apex.y} r={18} fill="var(--scene-light)" fillOpacity={0.15} />
          <circle cx={apex.x} cy={apex.y} r={7} fill="var(--scene-light)" />
          <text x={apex.x + 26} y={apex.y + 5} className="fill-[#E9EDF2] font-mono text-[13px]">{e.year}</text>
        </motion.g>
      </svg>
    </figure>
  );
}
