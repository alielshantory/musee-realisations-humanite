import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { useLang } from "../../lib/i18n";
import type { Room } from "../../lib/types";
import { fadeStyle, souvenirLevel } from "../../lib/souvenir";
import Cartel, { type GalleryItem } from "./Cartel";
import { Placeholder } from "./bits";

// Layout of the circular gallery (CSS 3D). The visitor stands inside the ring.
const PANEL_W = 360;
const PANEL_H = 420;
const GAP = 120;
const STEP = 21; // degrees between pieces: a tight curve, so the ring visibly wraps around you
const PERSPECTIVE = 1100;
const DEPTH_FAR = 260; // how far behind the screen the piece in front of you hangs
const DEPTH_NEAR = 30; // after clicking: you walk up to it
const SCROLL_PER_ITEM = 0.34; // of the viewport height

const yearOf = (it: GalleryItem) => (it.kind === "milestone" ? it.m.year : it.kind === "exhibit" ? it.e.year : 2026);
const keyOf = (it: GalleryItem) => (it.kind === "milestone" ? it.m.id : it.kind === "exhibit" ? it.e.id : "wall-2026");

/**
 * The round room (idea and behaviour from the mobility & music team's SalleRonde):
 * scrolling turns the room, drag and ← → work too, a click walks up to the piece and opens its label.
 * The "Today · 2026" wall separates history from a future that fades the further away it is.
 */
export default function RoundRoom({ room }: { room: Room }) {
  const { t, pick, lang } = useLang();
  const items: GalleryItem[] = useMemo(() => {
    const past = [...room.milestones].sort((a, b) => a.year - b.year).map((m) => ({ kind: "milestone" as const, m }));
    const order = { likely: 0, hopeful: 1, worst: 2 };
    const fut = [...room.exhibits].sort((a, b) => a.year - b.year || order[a.scenario] - order[b.scenario]).map((e) => ({ kind: "exhibit" as const, e }));
    return [...past, { kind: "wall" as const }, ...fut];
  }, [room]);

  const n = items.length;
  // Past the full circle the ring simply keeps turning: only nearby pieces are drawn, so they never overlap
  const step = STEP;
  const radius = (PANEL_W + GAP) / (2 * Math.sin(((step / 2) * Math.PI) / 180));
  const reach = Math.ceil(64 / step); // pieces drawn on each side of the one in front

  const section = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const [centre, setCentre] = useState(0);
  const [open, setOpen] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const index = useTransform(scrollYProgress, (p) => p * (n - 1));
  const smooth = useSpring(index, { stiffness: 90, damping: 22, mass: 0.6 });
  const depth = useSpring(DEPTH_FAR, { stiffness: 120, damping: 20 });
  const transform = useTransform([smooth, depth], ([i, d]: number[]) => `translateZ(${radius - d}px) rotateY(${i * step}deg)`);
  useMotionValueEvent(smooth, "change", (v) => setCentre(Math.round(v)));

  // Scroll position of piece i (the scroll is the single source of truth for the rotation)
  const scrollTopFor = useCallback((i: number) => {
    const el = section.current;
    if (!el) return 0;
    const top = el.getBoundingClientRect().top + window.scrollY;
    return top + (i / Math.max(1, n - 1)) * (el.offsetHeight - window.innerHeight);
  }, [n]);
  const goTo = useCallback((i: number, smoothScroll = true) => {
    const k = Math.max(0, Math.min(n - 1, i));
    window.scrollTo({ top: scrollTopFor(k), behavior: smoothScroll ? "smooth" : "auto" });
    return k;
  }, [n, scrollTopFor]);

  // Gently settle on the nearest piece when the visitor stops scrolling, like stopping in front of a work
  useEffect(() => {
    let id = 0;
    const onScroll = () => {
      window.clearTimeout(id);
      id = window.setTimeout(() => {
        const el = section.current;
        if (!el || open !== null) return;
        const r = el.getBoundingClientRect();
        if (r.top > 0 || r.bottom < window.innerHeight) return; // not inside the room
        const f = index.get();
        if (Math.abs(f - Math.round(f)) > 0.04) goTo(Math.round(f));
      }, 180);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); window.clearTimeout(id); };
  }, [goTo, index, open]);

  // Walk up to the piece while its label is open
  useEffect(() => { depth.set(open === null ? DEPTH_FAR : DEPTH_NEAR); }, [open, depth]);

  // Drag to turn (only after a real movement, so clicks still open pieces)
  const drag = useRef<{ x: number; y0: number; on: boolean } | null>(null);
  const perPixel = () => (section.current ? (section.current.offsetHeight - window.innerHeight) / ((n - 1) * (PANEL_W + GAP)) : 1);
  const onPointerDown = (ev: React.PointerEvent) => {
    if (ev.pointerType !== "mouse" || ev.button !== 0) return;
    drag.current = { x: ev.clientX, y0: window.scrollY, on: false };
  };
  const onPointerMove = (ev: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = ev.clientX - d.x;
    if (!d.on && Math.abs(dx) > 6) {
      d.on = true;
      stage.current?.setPointerCapture(ev.pointerId);
    }
    if (d.on) window.scrollTo({ top: d.y0 - dx * perPixel(), behavior: "auto" });
  };
  const onPointerUp = () => { drag.current = null; };

  const onKeyDown = (ev: React.KeyboardEvent) => {
    const cur = Math.round(index.get());
    let to: number | null = null;
    if (ev.key === "ArrowRight") to = cur + 1;
    if (ev.key === "ArrowLeft") to = cur - 1;
    if (ev.key === "Home") to = 0;
    if (ev.key === "End") to = n - 1;
    if (to === null) return;
    ev.preventDefault();
    const k = goTo(to);
    buttons.current[k]?.focus({ preventScroll: true });
  };

  const openItem = (i: number) => {
    goTo(i);
    if (items[i].kind !== "wall") setOpen(i);
  };

  const [vh, setVh] = useState(800);
  useLayoutEffect(() => {
    const on = () => setVh(window.innerHeight);
    on();
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);

  const current = items[Math.max(0, Math.min(n - 1, centre))];
  const name = (it: GalleryItem) =>
    it.kind === "milestone" ? pick(it.m, "name").text : it.kind === "exhibit" ? pick(it.e, "title").text : `${t("now")} · 2026`;

  return (
    <div ref={section} className="relative" style={{ height: vh + (n - 1) * SCROLL_PER_ITEM * vh }}>
      <a href="#after-gallery" className="skip-link">{t("skipGallery")}</a>
      <div className="sticky top-0 h-screen overflow-hidden pt-16">
        {/* the year in front of you, very large, behind everything */}
        <div aria-hidden="true" className="mono-num pointer-events-none absolute inset-x-0 top-[12%] select-none text-center text-[20vw] font-semibold leading-none text-white/[0.035]">
          {yearOf(current)}
        </div>

        <div
          ref={stage}
          role="region"
          aria-roledescription={lang === "fr" ? "salle ronde" : "round room"}
          aria-label={`${t("gallery")} — ${t("turnHint")}`}
          onKeyDown={onKeyDown}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          className="relative h-[calc(100%-4.5rem)] w-full cursor-grab select-none active:cursor-grabbing"
          style={{ perspective: PERSPECTIVE, perspectiveOrigin: "50% 45%" }}
        >
          <motion.div className="absolute left-1/2 top-1/2 h-0 w-0" style={{ transformStyle: "preserve-3d", transform }}>
            {/* floor: a lit disc with rings, under the pieces */}
            <div
              aria-hidden="true"
              className="rr-floor absolute"
              style={{ width: radius * 2.2, height: radius * 2.2, left: -radius * 1.1, top: -radius * 1.1, transform: `translateY(${PANEL_H / 2 + 40}px) rotateX(90deg)` }}
            />
            {items.map((it, i) => {
              const far = Math.abs(i - centre) > reach;
              const angle = -i * step;
              return (
                <div
                  key={keyOf(it)}
                  className="absolute"
                  style={{
                    width: PANEL_W, height: PANEL_H, left: -PANEL_W / 2, top: -PANEL_H / 2,
                    transform: `rotateY(${angle}deg) translateZ(${-radius}px)`,
                    opacity: far ? 0 : 1, pointerEvents: far ? "none" : "auto",
                    transition: "opacity 400ms",
                  }}
                >
                  <button
                    ref={(el) => { buttons.current[i] = el; }}
                    id={it.kind === "milestone" ? it.m.id : undefined}
                    type="button"
                    onClick={() => openItem(i)}
                    onFocus={() => Math.round(index.get()) !== i && goTo(i, false)}
                    aria-label={`${yearOf(it)} — ${name(it)}`}
                    className={`rr-panel group h-full w-full text-left ${i === centre ? "rr-front" : ""}`}
                  >
                    <PanelBody it={it} front={i === centre} />
                  </button>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* timeline rail: where you are, and a way to jump */}
        <Rail items={items} centre={centre} onJump={(i) => { goTo(i); buttons.current[i]?.focus({ preventScroll: true }); }} hint={t("turnHint")} label={name} />
      </div>
      <div id="after-gallery" tabIndex={-1} />
      <Cartel item={open === null ? null : items[open]} onClose={() => setOpen(null)} />
    </div>
  );
}

function PanelBody({ it, front }: { it: GalleryItem; front: boolean }) {
  const { t, pick } = useLang();
  if (it.kind === "wall") {
    return (
      <div className="rr-wall flex h-full flex-col items-center justify-center gap-4 rounded-2xl p-8 text-center">
        <span className="font-mono text-xs uppercase tracking-[0.5em] text-[var(--room-accent)]">{t("now")}</span>
        <span className="mono-num text-7xl font-semibold text-white text-glow">2026</span>
        <span className="h-px w-16 bg-[var(--room-accent)]" />
        <span className="text-sm leading-relaxed text-ink-dim">{t("todayWall")}</span>
        <span aria-hidden="true" className="mt-2 font-mono text-[var(--room-accent)]">→ 2046</span>
      </div>
    );
  }
  if (it.kind === "milestone") {
    const m = it.m;
    const memorial = !m.image && /memorial|mémorial/i.test(m.image_note ?? "");
    return (
      <div className="flex h-full flex-col">
        <span aria-hidden="true" className="rr-spot" />
        <div className="rr-frame relative aspect-[4/3] w-full overflow-hidden">
          {m.image ? (
            <img src={m.image} alt="" loading="lazy" decoding="async" className={`h-full w-full object-cover transition-transform duration-700 ${memorial ? "" : "group-hover:scale-[1.04]"}`} />
          ) : memorial ? (
            <div className="flex h-full items-center justify-center bg-[#0a0c10]"><span className="mono-num text-3xl text-ink-dim">{m.year}</span></div>
          ) : (
            <Placeholder className="h-full w-full" label={t("noPhoto")} />
          )}
        </div>
        <Plaque year={m.year} title={pick(m, "name").text} front={front} />
      </div>
    );
  }
  const e = it.e;
  const level = souvenirLevel(e.year);
  return (
    <div className="flex h-full flex-col">
      <span aria-hidden="true" className="rr-spot rr-spot-future" />
      <div className="rr-frame rr-vitrine relative aspect-[4/3] w-full overflow-hidden">
        {e.image ? (
          <img src={e.image} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover object-[50%_22%]" style={fadeStyle(level)} />
        ) : (
          <Placeholder className="h-full w-full" />
        )}
        <span aria-hidden="true" className={`rr-grain ${level < 50 ? "rr-flicker" : ""}`} style={{ opacity: (1 - level / 100) * 0.6 }} />
        <span className="stamp absolute left-3 top-3 bg-black/60 text-[0.6rem] text-[var(--scene-light)] backdrop-blur">✦ {t("memory")}</span>
      </div>
      <Plaque year={e.year} title={pick(e, "title").text} front={front} future level={level} />
    </div>
  );
}

function Plaque({ year, title, front, future = false, level }: { year: number; title: string; front: boolean; future?: boolean; level?: number }) {
  const { t } = useLang();
  return (
    <div className={`rr-plaque mt-4 rounded-xl px-4 py-3 transition-all duration-500 ${front ? "opacity-100" : "opacity-70"}`}>
      <p className={`mono-num text-2xl font-semibold ${future ? "text-[var(--scene-light)]" : "text-[var(--room-accent)]"}`}>{year}</p>
      <p className="mt-1 line-clamp-2 font-display text-xl font-semibold leading-tight text-ink">{title}</p>
      {future && level !== undefined && (
        <p className="mt-2 flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.16em] text-ink-faint">
          {t("memoryClarity")}
          <span className="h-0.5 flex-1 rounded bg-white/10"><span className="block h-full rounded bg-[var(--scene-light)]" style={{ width: `${level}%` }} /></span>
        </p>
      )}
    </div>
  );
}

function Rail({ items, centre, onJump, hint, label }: { items: GalleryItem[]; centre: number; onJump: (i: number) => void; hint: string; label: (it: GalleryItem) => string }) {
  return (
    <div className="absolute inset-x-0 bottom-0 px-6 pb-5 sm:px-10">
      <div className="mx-auto flex max-w-5xl items-center gap-4">
        <span className="hidden font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ink-faint md:block">{hint}</span>
        <ol className="relative flex flex-1 items-center justify-between" aria-hidden="true">
          <span className="absolute inset-x-0 top-1/2 h-px bg-white/10" />
          {items.map((it, i) => (
            <li key={keyOf(it)} className="relative">
              <button
                type="button"
                tabIndex={-1}
                title={`${yearOf(it)} — ${label(it)}`}
                onClick={() => onJump(i)}
                className={`block rounded-full transition-all ${it.kind === "wall" ? "h-4 w-1 rounded-sm bg-white/70" : "h-2 w-2"} ${
                  i === centre ? "scale-150 bg-[var(--room-accent)] shadow-[0_0_12px_var(--room-accent)]" : it.kind === "exhibit" ? "bg-[var(--scene-light)]/40" : it.kind === "milestone" ? "bg-white/30" : ""
                }`}
              />
            </li>
          ))}
        </ol>
        <span className="mono-num w-24 text-right text-sm text-ink-dim">{yearOf(items[centre] ?? items[0])}</span>
      </div>
    </div>
  );
}
