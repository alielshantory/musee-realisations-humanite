import { lazy, Suspense, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useReducedMotion } from "motion/react";
import { exhibitById } from "../lib/data";
import { useLang } from "../lib/i18n";
import type { Scenario } from "../lib/types";
import { useRoomMood } from "../components/Layout";
import { BuiltOn, ConfidenceMeter, ExhibitImage, Numbers } from "../components/museum/FutureVitrine";
import LineageMap from "../components/museum/LineageMap";
import { FigureAndTestimony, hasWebGL, SCENE_COLOUR, T } from "../components/museum/bits";
import NotFound from "./NotFound";

const CenterpieceStage = lazy(() => import("../components/three/CenterpieceStage"));

/** One memory of the future, full screen: the page a jury QR code points to. */
export default function ExhibitPage() {
  const { exhibitId } = useParams();
  const hit = exhibitById(exhibitId);
  const { t, lang } = useLang();
  const reduced = !!useReducedMotion();
  const [gl] = useState(hasWebGL);
  const scene = hit && hit.exhibit.year === 2046 && hit.exhibit.scenario !== "likely" ? SCENE_COLOUR[hit.exhibit.scenario] : hit?.room.accent;
  useRoomMood(hit?.room.accent, scene);
  if (!hit) return <NotFound />;
  const { room, exhibit: e } = hit;
  const names: Record<Scenario, string> = { likely: t("likely"), hopeful: t("hopeful"), worst: t("worst") };

  return (
    <article className="mx-auto max-w-6xl px-6 pb-20 pt-28" aria-labelledby="ex-title">
      <Link to={`/room/${room.id}#zone-future`} className="font-mono text-xs uppercase tracking-[0.25em] text-ink-faint hover:text-ink">
        ← {lang === "fr" ? room.name_fr : room.name_en}
      </Link>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <span className="stamp text-[var(--scene-light)]">✦ {t("memory")}</span>
        <span className="mono-num text-5xl font-semibold text-[var(--scene-light)] text-glow">{e.year}</span>
        {e.kind !== "story" && <span className="rounded-full border border-[var(--scene-light)]/50 px-3 py-0.5 font-mono text-xs uppercase tracking-widest text-[var(--scene-light)]">{names[e.scenario]}</span>}
        <ConfidenceMeter level={e.confidence} />
      </div>
      <h1 id="ex-title" className="mt-4 font-display text-5xl font-semibold leading-tight sm:text-7xl"><T obj={e} field="title" /></h1>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <div className="glass overflow-hidden rounded-3xl">
          {e.model && gl ? (
            <div className="aspect-[4/3]" aria-hidden="true">
              <Suspense fallback={<ExhibitImage e={e} className="h-full w-full" />}>
                <CenterpieceStage model={e.model} accent={room.accent} mode="studio" reduced={reduced} active />
              </Suspense>
            </div>
          ) : (
            <ExhibitImage e={e} className="aspect-[4/3] w-full" />
          )}
        </div>
        <div className="flex flex-col gap-6">
          <T obj={e} field="story" as="p" className="text-lg leading-relaxed text-ink-dim" />
          <Numbers e={e} series={room.series} />
          <FigureAndTestimony obj={e} />
          {e.inspiration && <p className="text-sm text-ink-faint" lang="en"><span className="text-ink-dim">{t("inspiration")} :</span> {e.inspiration}</p>}
          <BuiltOn e={e} milestones={room.milestones} />
        </div>
      </div>

      <div className="mt-10 grid items-start gap-8 lg:grid-cols-2">
        <LineageMap e={e} milestones={room.milestones} />
        <div className="glass grid gap-6 rounded-3xl p-6 sm:grid-cols-2" lang={lang === "fr" ? "en" : undefined}>
          <div>
            <h2 className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-ink-faint">{t("breakthroughs")}</h2>
            <ul className="space-y-2 text-ink-dim">{e.breakthroughs_needed.map((b) => <li key={b}>✓ {b}</li>)}</ul>
          </div>
          <div>
            <h2 className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-ink-faint">{t("stillLimits")}</h2>
            <ul className="space-y-2 text-ink-dim">{e.limits.map((b) => <li key={b}>○ {b}</li>)}</ul>
          </div>
          {e.evolved_from_designs && (
            <div className="sm:col-span-2">
              <h2 className="mb-2 font-mono text-xs uppercase tracking-[0.18em] text-ink-faint">{t("evolved")}</h2>
              <p className="text-ink-dim">{e.evolved_from_designs}</p>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
