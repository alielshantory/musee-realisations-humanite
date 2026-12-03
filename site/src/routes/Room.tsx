import { lazy, Suspense, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { museum, roomById, rooms } from "../lib/data";
import { useLang } from "../lib/i18n";
import type { Exhibit, Room, Scenario } from "../lib/types";
import { useRoomMood } from "../components/Layout";
import PastWall from "../components/museum/PastWall";
import RoundRoom from "../components/museum/RoundRoom";
import TrendHorizon, { type Highlight } from "../components/museum/TrendHorizon";
import FutureVitrine, { ComingSoon } from "../components/museum/FutureVitrine";
import ScenarioSwitcher from "../components/museum/ScenarioSwitcher";
import LineageMap from "../components/museum/LineageMap";
import { hasWebGL, Placeholder, SCENE_COLOUR, useMedia } from "../components/museum/bits";
import NotFound from "./NotFound";

const CenterpieceStage = lazy(() => import("../components/three/CenterpieceStage"));

function ZoneHeading({ n, id, title, lead }: { n: string; id: string; title: string; lead: string }) {
  return (
    <div className="mx-auto mb-10 max-w-6xl px-6">
      <p className="mono-num mb-3 text-sm tracking-[0.3em] text-[var(--room-accent)]">{n}</p>
      <h2 id={id} className="font-display text-4xl font-semibold sm:text-6xl">{title}</h2>
      <p className="mt-4 max-w-2xl text-lg text-ink-dim">{lead}</p>
    </div>
  );
}

function Rotunda({ room, model, fallbackImage }: { room: Room; model: string | null; fallbackImage: Exhibit | undefined }) {
  const { t } = useLang();
  const reduced = !!useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { margin: "200px" });
  const [mode, setMode] = useState<"hologram" | "studio">("studio");
  const [gl] = useState(hasWebGL);

  return (
    <div className="mx-auto grid max-w-6xl gap-6 px-6 lg:grid-cols-[2fr_1fr]">
      <div ref={ref} className="glass relative aspect-[4/3] overflow-hidden rounded-3xl lg:aspect-[16/10]" aria-hidden="true">
        {gl ? (
          near && (
            <Suspense fallback={<Placeholder className="h-full w-full" />}>
              <CenterpieceStage model={model} accent={room.accent} mode={model ? mode : "hologram"} reduced={reduced} active={near} />
            </Suspense>
          )
        ) : fallbackImage?.image ? (
          <img src={fallbackImage.image} alt="" className="h-full w-full object-cover" />
        ) : (
          <Placeholder className="h-full w-full" />
        )}
      </div>
      <div className="flex flex-col justify-center gap-5">
        <p className="text-ink-dim">{t("rotundaLead")}</p>
        {model && (
          <div role="group" aria-label={t("zone4")} className="glass flex w-fit rounded-full p-1 font-mono text-xs uppercase tracking-widest">
            {(["studio", "hologram"] as const).map((m) => (
              <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)}
                className={`rounded-full px-4 py-2 ${mode === m ? "bg-[var(--room-accent)] text-[#06070A]" : "text-ink-dim hover:text-ink"}`}>
                {t(m)}
              </button>
            ))}
          </div>
        )}
        <p className="font-mono text-xs text-ink-faint">{model ?? `/models/${room.id}-centerpiece.glb`}</p>
      </div>
    </div>
  );
}

export default function RoomPage() {
  const { roomId } = useParams();
  const room = roomById(roomId);
  const { t, lang } = useLang();
  const [scenario, setScenario] = useState<Scenario>("likely");
  const [focusEx, setFocusEx] = useState<Exhibit | null>(null);
  // The round room needs a mouse or trackpad and a wide screen; otherwise the plain wall and lists
  const reducedMotion = !!useReducedMotion();
  const wide = useMedia("(min-width: 900px)");
  const fine = useMedia("(pointer: fine)");
  const roundRoom = wide && fine && !reducedMotion;
  const scene = scenario === "likely" ? room?.accent : SCENE_COLOUR[scenario];
  useRoomMood(room?.accent, scene);

  const byYear = useMemo(() => {
    const ex = room?.exhibits ?? [];
    return {
      y2030: ex.find((e) => e.year === 2030),
      y2036: ex.find((e) => e.year === 2036),
      y2046: (s: Scenario) => ex.find((e) => e.year === 2046 && e.scenario === s),
    };
  }, [room]);

  if (!room) return <NotFound />;
  const name = lang === "fr" ? room.name_fr : room.name_en;
  const wing = museum.wings.find((w) => w.id === room.wing);
  const current2046 = byYear.y2046(scenario);
  const shown = focusEx ?? current2046;
  const lit = new Set(shown?.based_on ?? []);
  const names: Record<Scenario, string> = { likely: t("likely"), hopeful: t("hopeful"), worst: t("worst") };
  const colourOf = (e: Exhibit) => (e.year === 2046 && e.scenario !== "likely" ? SCENE_COLOUR[e.scenario] : room.accent);
  const highlightFor = (metric: string): Highlight | undefined => {
    const p = shown?.projected.find((x) => x.metric === metric);
    return shown && p ? { year: shown.year, value: p.value, colour: colourOf(shown), label: `${shown.year} ${names[shown.scenario]}` } : undefined;
  };
  const jump = (id: string) => document.getElementById(id)?.focus();
  const i = rooms.findIndex((r) => r.id === room.id);
  const prev = rooms[(i - 1 + rooms.length) % rooms.length];
  const next = rooms[(i + 1) % rooms.length];
  const model = room.centerpiece ?? room.exhibits.find((e) => e.model)?.model ?? null;
  const story = room.exhibits.some((e) => e.kind === "story");
  const futureYears = [...new Set(room.exhibits.map((e) => e.year))].sort();
  const zones: [string, string, string][] = [
    ["#zone-past", "I", roundRoom ? t("gallery") : t("zone1")],
    ...(room.series.length ? [["#zone-trends", "II", t("zone2")] as [string, string, string]] : []),
    ["#zone-future", "III", t("zone3")],
    ["#zone-rotunda", "IV", t("zone4")],
  ];

  return (
    <div>
      {/* hero */}
      <section className="relative mx-auto flex min-h-[70vh] max-w-6xl flex-col justify-end px-6 pb-16 pt-32">
        <Link to="/" className="mb-8 w-fit font-mono text-xs uppercase tracking-[0.25em] text-ink-faint hover:text-ink">← {t("backToHub")}</Link>
        <p className="font-mono text-xs uppercase tracking-[0.35em] text-[var(--room-accent)]">
          {t("room")} · {wing ? (lang === "fr" ? wing.name_fr : wing.name_en) : ""}
        </p>
        <motion.h1
          initial={{ opacity: 0, y: 30, letterSpacing: "0.08em" }}
          animate={{ opacity: 1, y: 0, letterSpacing: "0em" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="text-glow mt-3 font-display text-7xl font-semibold leading-none sm:text-9xl"
          style={{ color: "var(--room-accent)" }}
        >
          {name}
        </motion.h1>
        <p className="mono-num mt-4 text-xl tracking-[0.3em] text-ink-dim">2006 — 2026 — 2046</p>
        {room.hasData && (
          <nav aria-label={name} className="mt-10 flex flex-wrap gap-2">
            {zones.map(([href, n, label]) => (
              <a key={href} href={href} className="glass rounded-full px-4 py-2 text-sm text-ink-dim transition-colors hover:text-ink">
                <span className="mono-num mr-2 text-[var(--room-accent)]">{n}</span>{label}
              </a>
            ))}
          </nav>
        )}
      </section>

      {!room.hasData ? (
        <section className="mx-auto max-w-6xl px-6 pb-24">
          <p className="glass max-w-2xl rounded-2xl p-6 text-lg text-ink-dim">{t("roomInPrep")}</p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <ComingSoon year={2030} scenario="likely" />
            <ComingSoon year={2036} scenario="likely" />
            <ComingSoon year={2046} scenario="likely" />
          </div>
        </section>
      ) : (
        <>
          <section aria-labelledby="z1" id="zone-past" className="scroll-mt-16 py-16">
            {roundRoom ? (
              <>
                <ZoneHeading n="I · 2006 — 2026 — 2046" id="z1" title={t("gallery")} lead={t("galleryLead")} />
                <RoundRoom room={room} />
              </>
            ) : (
              <>
                <ZoneHeading n="I · 2006 — 2026" id="z1" title={t("zone1")} lead={t("zone1Lead")} />
                <PastWall items={room.milestones} lit={lit} />
              </>
            )}
          </section>

          {room.series.length > 0 && (
            <section aria-labelledby="z2" id="zone-trends" className="scroll-mt-16 py-16">
              <ZoneHeading n="II · 2006 — 2046" id="z2" title={t("zone2")} lead={t("zone2Lead")} />
              <div className="mx-auto grid max-w-6xl gap-8 px-6">
                {room.series.map((s) => <TrendHorizon key={s.metric} s={s} highlight={highlightFor(s.metric)} />)}
              </div>
            </section>
          )}

          <section aria-labelledby="z3" id="zone-future" className="scroll-mt-16 py-16">
            <ZoneHeading n={`III · ${(story ? futureYears : [2030, 2036, 2046]).join(" — ")}`} id="z3" title={t("zone3")} lead={story ? t("zone3LeadStory") : t("zone3Lead")} />
            {story ? (
              <div className="mx-auto grid max-w-6xl gap-8 px-6 md:grid-cols-2">
                {[...room.exhibits].sort((a, b) => a.year - b.year).map((e, k) => (
                  <div key={e.id} className={k === room.exhibits.length - 1 && room.exhibits.length % 2 ? "md:col-span-2" : ""}>
                    <FutureVitrine large={k === room.exhibits.length - 1 && room.exhibits.length % 2 === 1} e={e} series={room.series} milestones={room.milestones} onJump={jump} />
                  </div>
                ))}
              </div>
            ) : (
            <div className="mx-auto max-w-6xl px-6" onMouseLeave={() => setFocusEx(null)}>
              <div className="grid gap-8 md:grid-cols-2">
                {byYear.y2030 ? <FutureVitrine e={byYear.y2030} series={room.series} milestones={room.milestones} onFocusExhibit={setFocusEx} onJump={jump} /> : <ComingSoon year={2030} scenario="likely" />}
                {byYear.y2036 ? <FutureVitrine e={byYear.y2036} series={room.series} milestones={room.milestones} onFocusExhibit={setFocusEx} onJump={jump} /> : <ComingSoon year={2036} scenario="likely" />}
              </div>

              <div className="mt-20 scroll-mt-24" id="scenario-2046">
                <ScenarioSwitcher value={scenario} onChange={(s) => { setScenario(s); setFocusEx(null); }} />
                <div className="mt-10 grid gap-8">
                  <AnimatePresence mode="wait">
                    <motion.div key={scenario} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.35 }}>
                      {current2046 ? (
                        <FutureVitrine large e={current2046} series={room.series} milestones={room.milestones} onFocusExhibit={setFocusEx} onJump={jump} />
                      ) : (
                        <ComingSoon year={2046} scenario={scenario} />
                      )}
                    </motion.div>
                  </AnimatePresence>
                  {current2046 && <LineageMap e={current2046} milestones={room.milestones} />}
                </div>
              </div>
            </div>
            )}
          </section>

          <section aria-labelledby="z4" id="zone-rotunda" className="scroll-mt-16 py-16">
            <ZoneHeading n="IV" id="z4" title={t("zone4")} lead="" />
            <Rotunda room={room} model={model} fallbackImage={current2046} />
          </section>
        </>
      )}

      <nav aria-label="Salles / Rooms" className="mx-auto flex max-w-6xl justify-between gap-4 px-6 py-16">
        <Link to={`/room/${prev.id}`} className="group text-left">
          <span className="block font-mono text-xs uppercase tracking-[0.2em] text-ink-faint">← {t("prev")}</span>
          <span className="font-display text-2xl font-semibold transition-colors group-hover:text-ink" style={{ color: prev.accent }}>{lang === "fr" ? prev.name_fr : prev.name_en}</span>
        </Link>
        <Link to={`/room/${next.id}`} className="group text-right">
          <span className="block font-mono text-xs uppercase tracking-[0.2em] text-ink-faint">{t("next")} →</span>
          <span className="font-display text-2xl font-semibold transition-colors group-hover:text-ink" style={{ color: next.accent }}>{lang === "fr" ? next.name_fr : next.name_en}</span>
        </Link>
      </nav>
    </div>
  );
}
