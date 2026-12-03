import { useLang } from "../../lib/i18n";
import type { Milestone } from "../../lib/types";
import { FallbackTag, FigureAndTestimony, Placeholder, T, useFormat } from "./bits";

export default function MilestoneCard({ m, lit = false }: { m: Milestone; lit?: boolean }) {
  const { t, pick } = useLang();
  const f = useFormat();
  // One language tag per card, not one per field
  const fallback = ["name", "what_it_does", "impact"].some((k) => pick(m, k).fallback);
  const memorial = !m.image && /memorial|mémorial/i.test(m.image_note ?? "");

  return (
    <article
      id={m.id}
      tabIndex={-1}
      aria-labelledby={`${m.id}-title`}
      className={`glass group relative flex h-full w-full flex-col overflow-hidden rounded-2xl transition-[box-shadow,transform] duration-300 ${
        lit ? "ring-2 ring-[var(--scene-light)] shadow-[0_0_40px_-8px_var(--scene-light)]" : ""
      } ${memorial ? "" : "hover:-translate-y-1"}`}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/40">
        {m.image ? (
          <>
            <img
              src={m.image}
              alt={m.visual_description || m.name}
              loading="lazy"
              decoding="async"
              width={640}
              height={480}
              className={`h-full w-full object-cover transition-transform duration-700 ${memorial ? "" : "group-hover:scale-[1.04]"}`}
            />
            <a
              href={m.image_page ?? undefined}
              target="_blank"
              rel="noreferrer"
              title={`${m.image_credit} · ${m.image_license}`}
              className="absolute inset-x-0 bottom-0 line-clamp-2 bg-gradient-to-t from-black/85 to-transparent px-3 pb-2 pt-6 font-mono text-[0.6rem] text-ink-dim hover:text-ink"
            >
              {t("photo")} : {m.image_credit} · {m.image_license}
              {m.image_caption ? ` — ${m.image_caption}` : ""}
            </a>
          </>
        ) : memorial ? (
          <div className="flex h-full flex-col items-center justify-center gap-3 bg-[#0a0c10] p-6 text-center">
            <span aria-hidden="true" className="h-px w-12 bg-ink-faint" />
            <span className="mono-num text-3xl text-ink-dim">{m.year}</span>
            <T obj={m} field="name" tag={false} className="font-display text-xl italic text-ink-dim" />
            <span aria-hidden="true" className="h-px w-12 bg-ink-faint" />
          </div>
        ) : (
          <Placeholder label={t("noPhoto")} path={m.visual_description} className="h-full w-full" />
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="mono-num text-3xl font-semibold text-[var(--room-accent)]">{m.year}</span>
          <span className="ml-auto"><FallbackTag show={fallback} /></span>
          {m.status === "verified" ? (
            <span className="stamp text-[var(--room-accent)]">◆ {t("verified")}</span>
          ) : (
            <span className="stamp text-ink-faint">{t("toCheck")}</span>
          )}
        </div>
        <h3 id={`${m.id}-title`} className="font-display text-2xl font-semibold leading-tight">
          <T obj={m} field="name" tag={false} />
        </h3>
        <p className="text-sm text-ink-faint">{m.maker}</p>
        <T obj={m} field="what_it_does" tag={false} as="p" className="text-[0.95rem] leading-relaxed text-ink-dim" />

        {m.key_tech.length > 0 && (
          <ul className="flex flex-wrap gap-1.5" aria-label={t("keyTech")}>
            {m.key_tech.map((k) => (
              <li key={k} className="rounded-full border border-white/10 px-2.5 py-0.5 text-xs text-ink-dim">{k}</li>
            ))}
          </ul>
        )}

        {m.metrics.length > 0 && (
          <dl className="grid grid-cols-2 gap-2">
            {m.metrics.map((x) => (
              <div key={x.name} className="rounded-lg bg-white/[0.03] p-2">
                <dt className="text-[0.7rem] leading-tight text-ink-faint">{x.name}</dt>
                <dd className="mono-num text-base text-ink">{f.value(x.value, x.unit)}</dd>
              </div>
            ))}
          </dl>
        )}

        <FigureAndTestimony obj={m} compact />

        {m.limits.length > 0 && (
          <div>
            <h4 className="mb-1 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-ink-faint">{t("limits")}</h4>
            <ul className="space-y-1 text-sm text-ink-dim">
              {m.limits.map((l) => (
                <li key={l} className="flex gap-2"><span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--room-accent)]" />{l}</li>
              ))}
            </ul>
          </div>
        )}

        <details className="mt-auto rounded-lg border border-white/5 px-3 py-2 text-sm">
          <summary className="cursor-pointer font-mono text-[0.7rem] uppercase tracking-[0.16em] text-ink-dim hover:text-ink">
            {t("impact")} · {t("source")}
          </summary>
          <T obj={m} field="impact" tag={false} as="p" className="mt-2 text-ink-dim" />
          {m.source && (
            <a href={m.source} target="_blank" rel="noreferrer" className="mt-2 block break-all text-xs text-[var(--room-accent)] underline underline-offset-2">
              {m.source}
            </a>
          )}
        </details>
      </div>
    </article>
  );
}
