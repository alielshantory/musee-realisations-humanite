import { useLayoutEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useLang } from "../../lib/i18n";
import type { Milestone } from "../../lib/types";
import MilestoneCard from "./MilestoneCard";
import { useMedia } from "./bits";

const CARD_W = 360;
const GAP = 24;

/** Desktop: vertical scroll drives the rail sideways, with the current year large behind it. */
function ScrubRail({ items, lit }: { items: Milestone[]; lit: Set<string> }) {
  const section = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const [maxX, setMaxX] = useState(0);
  const [year, setYear] = useState(items[0]?.year ?? 2006);

  useLayoutEffect(() => {
    const measure = () => {
      if (rail.current) setMaxX(Math.max(0, rail.current.scrollWidth - window.innerWidth + 48));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [items.length]);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });
  const x = useTransform(smooth, [0, 1], [0, -maxX]);
  const bgX = useTransform(smooth, [0, 1], [0, -maxX * 0.25]);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const i = Math.min(items.length - 1, Math.max(0, Math.round(p * (items.length - 1))));
    setYear(items[i].year);
  });

  // Keyboard: when a card (or a link inside it) gets focus, scroll so the rail shows it
  const onFocus = (index: number) => {
    if (!section.current || maxX === 0) return;
    const top = section.current.getBoundingClientRect().top + window.scrollY;
    const target = Math.min(1, (index * (CARD_W + GAP)) / maxX);
    window.scrollTo({ top: top + target * maxX, behavior: "auto" });
  };

  return (
    <div ref={section} style={{ height: `calc(100vh + ${maxX}px)` }} className="relative">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-16">
        <motion.div
          aria-hidden="true"
          style={{ x: bgX }}
          className="mono-num pointer-events-none absolute left-[6vw] top-1/2 -translate-y-1/2 select-none text-[22vw] font-semibold leading-none text-white/[0.035]"
        >
          {year}
        </motion.div>
        <div className="relative mb-6 flex items-center gap-4 px-6 sm:px-10">
          <div className="h-px flex-1 bg-gradient-to-r from-[var(--room-accent)]/60 to-transparent" />
          <span className="mono-num text-sm text-ink-dim" aria-live="off">{year}</span>
        </div>
        <motion.div ref={rail} style={{ x }} className="flex gap-6 px-6 sm:px-10" role="list">
          {items.map((m, i) => (
            <div key={m.id} role="listitem" className="shrink-0" style={{ width: CARD_W }} onFocusCapture={() => onFocus(i)}>
              <MilestoneCard m={m} lit={lit.has(m.id)} />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

/** Reduced motion (or touch): a normal horizontal list with previous/next buttons. */
function PlainRail({ items, lit }: { items: Milestone[]; lit: Set<string> }) {
  const { t } = useLang();
  const box = useRef<HTMLDivElement>(null);
  const move = (dir: 1 | -1) => box.current?.scrollBy({ left: dir * (CARD_W + GAP), behavior: "auto" });
  return (
    <div className="relative">
      <div className="mb-4 flex justify-end gap-2 px-6 sm:px-10">
        <button type="button" onClick={() => move(-1)} className="glass rounded-full px-4 py-2 text-sm" aria-label={t("prev")}>←</button>
        <button type="button" onClick={() => move(1)} className="glass rounded-full px-4 py-2 text-sm" aria-label={t("next")}>→</button>
      </div>
      <div ref={box} role="list" className="scrollbar-none flex snap-x snap-mandatory scroll-px-6 gap-6 overflow-x-auto px-6 pb-6 sm:scroll-px-10 sm:px-10">
        {items.map((m) => (
          <div key={m.id} role="listitem" className="shrink-0 snap-start" style={{ width: CARD_W }}>
            <MilestoneCard m={m} lit={lit.has(m.id)} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PastWall({ items, lit }: { items: Milestone[]; lit: Set<string> }) {
  const reduced = useReducedMotion();
  const wide = useMedia("(min-width: 768px)");
  const fine = useMedia("(pointer: fine)");

  if (!wide) {
    return (
      <ol className="flex flex-col gap-6 px-4">
        {items.map((m) => (
          <li key={m.id}><MilestoneCard m={m} lit={lit.has(m.id)} /></li>
        ))}
      </ol>
    );
  }
  return reduced || !fine ? <PlainRail items={items} lit={lit} /> : <ScrubRail items={items} lit={lit} />;
}
