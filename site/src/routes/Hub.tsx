import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { animate, motion, useInView, useReducedMotion } from "motion/react";
import { museum, rooms, stats } from "../lib/data";
import { useLang } from "../lib/i18n";
import { useRoomMood } from "../components/Layout";
import TimeJumpIntro, { INTRO_KEY } from "../components/museum/TimeJumpIntro";
import { hasWebGL, useMedia } from "../components/museum/bits";

const PortalRing = lazy(() => import("../components/three/PortalRing"));

function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  const { num } = useLang();
  const [v, setV] = useState(reduced ? to : 0);
  useEffect(() => {
    if (!inView || reduced) return setV(to);
    const c = animate(0, to, { duration: 1.6, ease: "easeOut", onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView, to, reduced]);
  return <span ref={ref} className="mono-num">{num(v)}</span>;
}

export default function Hub() {
  const { t, lang } = useLang();
  const navigate = useNavigate();
  const reduced = !!useReducedMotion();
  const wide = useMedia("(min-width: 768px)");
  const [intro, setIntro] = useState(() => !sessionStorage.getItem(INTRO_KEY) && !new URLSearchParams(location.search).has("nointro"));
  const [gl] = useState(hasWebGL);
  useRoomMood("#00F0FF");

  const title = lang === "fr" ? museum.title_fr : museum.title_en;
  const [name, years] = title.split(", ");

  return (
    <>
      {intro && <TimeJumpIntro onDone={() => setIntro(false)} />}

      <section className="relative mx-auto flex min-h-[78vh] max-w-6xl flex-col justify-center px-6 pt-28">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: intro ? 3.6 : 0.1 }}
          className="mb-5 font-mono text-xs uppercase tracking-[0.4em] text-[var(--room-accent)]"
        >
          La Nuit de l'Info · 2026 → 2046
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: intro ? 3.7 : 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-5xl font-semibold leading-[0.95] sm:text-7xl lg:text-8xl"
        >
          {name}
          <span className="mt-3 block text-glow text-[var(--room-accent)] mono-num text-3xl font-normal tracking-[0.2em] sm:text-4xl">{years}</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: intro ? 4 : 0.35 }}
          className="mt-8 max-w-2xl text-lg text-ink-dim sm:text-xl"
        >
          {t("tagline")}
        </motion.p>

        <dl className="mt-10 grid max-w-2xl grid-cols-3 gap-4">
          {[
            [stats.roomsWithData, `${t("rooms")} / ${stats.rooms}`],
            [stats.milestones, t("milestones")],
            [stats.points, t("dataPoints")],
          ].map(([n, label]) => (
            <div key={String(label)} className="border-l border-white/10 pl-4">
              <dd className="text-3xl text-ink sm:text-4xl"><CountUp to={Number(n)} /></dd>
              <dt className="mt-1 text-xs uppercase tracking-widest text-ink-faint">{label}</dt>
            </div>
          ))}
        </dl>

        <a href="#wings" className="mt-12 inline-flex w-fit items-center gap-3 rounded-full bg-[var(--room-accent)] px-6 py-3 font-semibold text-[#06070A] shadow-[0_0_40px_-6px_var(--room-accent)] transition-transform hover:scale-[1.03]">
          {t("enter")} <span aria-hidden="true">↓</span>
        </a>
      </section>

      {/* The rotunda in 3D; the wing list below is its accessible twin */}
      {gl && wide && (
        <section aria-hidden="true" className="relative h-[72vh] w-full">
          <Suspense fallback={<div className="h-full w-full" />}>
            <PortalRing rooms={rooms} lang={lang} reduced={reduced} onEnter={(id) => navigate(`/room/${id}`)} />
          </Suspense>
          <p className="pointer-events-none absolute inset-x-0 bottom-6 text-center font-mono text-xs uppercase tracking-[0.3em] text-ink-faint">
            {lang === "fr" ? "Cliquez sur un portail pour entrer" : "Click a portal to enter"}
          </p>
        </section>
      )}

      <section id="wings" aria-labelledby="wings-title" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
        <h2 id="wings-title" className="font-display text-4xl font-semibold sm:text-5xl">{t("wings")}</h2>
        <div className="mt-10 grid gap-10">
          {museum.wings.map((w, wi) => (
            <div key={w.id}>
              <h3 className="mb-4 flex items-baseline gap-3">
                <span className="mono-num text-sm text-ink-faint">0{wi + 1}</span>
                <span className="font-display text-2xl font-semibold">{lang === "fr" ? w.name_fr : w.name_en}</span>
              </h3>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {w.rooms.map((id) => {
                  const r = rooms.find((x) => x.id === id);
                  if (!r) return null;
                  return (
                    <li key={id}>
                      <Link
                        to={`/room/${id}`}
                        style={{ "--room-accent": r.accent } as React.CSSProperties}
                        className="glass group relative flex h-full flex-col gap-3 overflow-hidden rounded-2xl p-5 transition-transform hover:-translate-y-1"
                      >
                        <span aria-hidden="true" className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-25 blur-2xl transition-opacity group-hover:opacity-60" style={{ background: r.accent }} />
                        <span className="flex items-center justify-between">
                          <span className="font-display text-3xl font-semibold" style={{ color: r.accent }}>{lang === "fr" ? r.name_fr : r.name_en}</span>
                          <span className={`stamp ${r.hasData ? "" : "opacity-60"}`} style={{ color: r.hasData ? r.accent : undefined }}>
                            {r.hasData ? t("open") : t("inPrep")}
                          </span>
                        </span>
                        {r.hasData ? (
                          <span className="mono-num text-sm text-ink-dim">
                            {r.milestones.length} {t("milestones")} · {r.series.length} × 2006→2046 · {r.exhibits.length} {t("exhibits")}
                          </span>
                        ) : (
                          <span className="text-sm text-ink-faint">{t("roomInPrep")}</span>
                        )}
                        <span aria-hidden="true" className="mt-auto font-mono text-xs uppercase tracking-[0.2em] text-ink-faint transition-colors group-hover:text-ink">→</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {museum.cross_room.length > 0 && (
          <div className="mt-14">
            <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-ink-faint">{t("crossRoom")}</h3>
            <ul className="grid gap-4 sm:grid-cols-2">
              {museum.cross_room.map((c) => (
                <li key={c.id} className="glass rounded-2xl p-5">
                  <p className="font-display text-2xl font-semibold">{lang === "fr" ? c.title_fr : c.title_en}</p>
                  <p className="mt-2 mono-num text-sm text-ink-dim">
                    {c.rooms.map((id) => {
                      const r = rooms.find((x) => x.id === id);
                      return r ? (lang === "fr" ? r.name_fr : r.name_en) : id;
                    }).join(" × ")} · {c.years.join(" → ")}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </>
  );
}
