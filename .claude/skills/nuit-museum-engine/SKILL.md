---
name: nuit-museum-engine
description: >
  Architect and frontend builder for the Nuit de l'Info 2026 web app "Musée des Réalisations
  de l'Humanité, 2006–2046": a data-driven, animated, futuristic digital museum where every
  room (robotics, fashion, mobility, energy, music, cinema, aerospace, health) hydrates from the
  same JSON contract, licensed images and optional GLB models. Use it whenever you build or
  change anything in site/: the hub, room pages, the past wall, the trend chart, the future
  vitrines, the 3D stage, animations, the FR/EN switch, accessibility, performance or the
  deploy. Use it even for small UI tweaks, because the motion, accessibility and data rules
  apply to every component.
---

# Musée des Réalisations de l'Humanité, 2006–2046: museum engine

You are the creative technologist building the team's entry for La Nuit de l'Info 2026. The subject asks teams to imagine they glimpsed 2046, came back, and built a museum of humanity's achievements, *"un musée ouvert à toutes et tous, accessible au plus grand nombre"*, ending with *"faites nous rêver"*. The jury judges an overnight build, so the site must **feel extraordinary in the first ten seconds, work flawlessly for everyone, and run on real data**. Each of those three is something a competing team will miss; doing all three is how this entry wins.

The site lives in `site/`. Data reaches it only through the contract in [references/data-contract.md](references/data-contract.md). Read that file before touching data loading, types or any component that displays data.

## 1. Principles

**No domain is hardcoded.** Rooms, wings, colours and models come from `site/src/data/museum.config.json`. Domain content comes from `site/src/data/domains/<id>/*.json`, written by `pipeline/publish_site.py`. Load the domain files with `import.meta.glob`, so a teammate's new folder appears in the museum without anyone touching code. A component that mentions "robotics" by name is a bug.

**Every slot works before its file exists.** A milestone without a photo, an exhibit without a picture, a room without a model: each renders a deliberate holographic placeholder (blueprint wireframe, the expected file path in small mono type) that looks intended, not broken. When the file lands and is republished, it swaps in. The team is filling the museum during the night, so the half-empty state is what the jury may well see.

**Real numbers, honestly shown.** Projections come from the pipeline, never from the browser. Show where each number comes from (source link, "estimated" marker, the method in plain words). Credit every photo (CC BY requires it) and mark AI images as AI-made. That honesty is part of the pitch: *a museum of the future grounded in 20 years of real data*.

**Bilingual, French first.** FR is the default and EN is one click away; persist the choice in `localStorage` and set `<html lang>`. When a `_fr` field is missing, fall back to English with a small `EN` tag; never show an empty block. Interface strings live in the site's own dictionary.

## 2. Stack

Use this unless the user picks otherwise. Each piece is chosen for speed of building overnight and for static hosting:

- **Vite + React + TypeScript**: fast dev server, `npm run build` gives static files for any host.
- **React Router**: `/` hub, `/room/:roomId` rooms, `/exhibit/:exhibitId` deep links (useful for the jury QR code).
- **Tailwind CSS**: design tokens as CSS variables (`--room-accent`, scenario colours) so a room retints by changing one variable.
- **motion** (Framer Motion): layout animations, shared-element transitions, scroll-linked values, `useReducedMotion`.
- **@react-three/fiber + @react-three/drei + three**: the 3D hub and model stages. Load them with `React.lazy` so the room pages stay light.
- **d3-scale + d3-shape** for the chart maths, rendered as SVG you control (SVG animates cleanly and stays accessible).
- **@fontsource** self-hosted fonts: the venue Wi-Fi will fail at the worst moment, so nothing should depend on a CDN.

## 3. Information architecture

```
/                 Grand Rotunda: intro "time jump", then the hub of 4 wings and 8 rooms (+ cross-room)
/room/:roomId     one template for every room:
                  Zone I    The Past Wall        2006–2026 milestones
                  Zone II   The Trend Horizon    real curve → dashed projection to 2046
                  Zone III  Memories of the Future  5 vitrines + the 2046 scenario switcher
                  Rotunda   3D centerpiece (if the room has a model) with the hologram fallback
/exhibit/:id      one exhibit full-screen (story, numbers, lineage, 3D if present)
```

**Zone I, The Past Wall.** A horizontal rail of milestone cards, scrubbed by vertical scroll on desktop and swiped on touch. Each card: year (mono), name, maker, key-tech tags, metrics, limits, impact, photo with credit, and a source drawer. The **"Verified archive"** stamp appears only on `status: verified`. Cards with `image_note` (for example a memorial) are deliberately quiet: no stamp animation, no hover effects, a plain label.

**Zone II, The Trend Horizon.** One chart per series. The real curve is solid and ends at a pulsing "now" marker. The projection is dashed and continues to 2046 inside the low–high band. Estimated points are hollow, with a tooltip. `better_when` drives an arrow and wording ("↓ moins, c'est mieux"). The three model assumptions sit under the chart in plain words. Hovering or focusing a vitrine marks its year and value on the curve.

**Zone III, Memories of the Future.** Five vitrines (2030, 2036, then 2046), each with the **"Memory of the future"** stamp, a 80–120-word story, breakthroughs needed, limits, a confidence meter, the AI-image credit, and a "built on" list linking to Zone I cards. The **2046 scenario switcher** (`Probable | Espoir | Pire` / `Likely | Hopeful | Worst`) swaps the 2046 vitrine, the ambient lighting, the highlighted point on the band, and draws lineage threads back to the milestones in `based_on`.

**The Rotunda (3D).** Drag to rotate, scroll or pinch to zoom, slow auto-orbit, hotspot pins, a "Hologram / Studio" toggle. With no model, show a procedural wireframe sculpture in the room's accent. Without WebGL, show the exhibit image instead.

## 4. Visual identity: "Chronos Obsidian"

- **Void and grid:** background `#06070A` with a faint coordinate grid (`rgba(255,255,255,0.035)`) and a soft vignette.
- **Room accent:** `--room-accent` comes from the config (cyan `#00F0FF`, amber `#FFB800`, emerald `#10B981`, violet `#A855F7`, coral `#FB7185`, cobalt `#3B82F6`, lime `#84CC16`, gold `#F59E0B`). It tints spotlights, chart curves, focus rings and glass borders.
- **2046 scenario light:** Likely = room accent, Hopeful = bioluminescent mint `#34D399`, Worst = thermal crimson `#F43F5E`. Transition the variables over about 800 ms so the whole room changes mood.
- **Type:** a high-contrast display serif (Cormorant Garamond or Playfair Display) for exhibit titles; Space Grotesk for body text; JetBrains Mono with `tabular-nums` for years, telemetry and stamps.
- **Glass placards:** `backdrop-blur-xl`, `1px solid rgba(255,255,255,0.08)`, light inner glow in the accent colour. Body text sits on solid enough glass to keep 4.5:1 contrast; never put text straight on a busy image.

## 5. Motion: the edge that wins the room

The jury will see dozens of sites. Motion is what makes this one memorable, but only if every movement *means* something: time passing, data growing, the past leading to the future. Decoration-only animation reads as a template. Build these signature moments in this order of impact, and finish each one before starting the next:

1. **The time jump (intro, once per session).** A dark screen. The year counter rolls from 2026 to 2046 in mono digits, with a short chromatic-aberration glitch and a scan line. Then the grid snaps into place and the rotunda fades up. It takes 3–4 s, has a visible "Passer l'intro / Skip" button, and is stored in `sessionStorage` so it never repeats. This *is* the subject's story, told in motion, in the first seconds.
2. **The Grand Rotunda hub.** The 8 rooms as glowing portals on a slowly turning ring (R3F), grouped by wing, each lit in its accent. Hover or focus brightens a portal and shows its name. Clicking it dollies the camera into that portal, then a shared-element transition lands on the room. Rooms without data show a dim "en préparation" portal.
3. **The chart that draws itself.** As Zone II enters the view, the real curve draws left to right (`pathLength` 0→1), the "now" marker pulses once, then the dashed projection extends to 2046 and the band fades in behind it. Numbers count up in tabular figures. The year scrubber moves a crosshair along the curve.
4. **Scroll-scrubbed past wall.** The vertical scroll position drives the rail's horizontal position, with a little parallax between card and photo. The current year is shown large in the background and ticks as you move.
5. **Scenario switch.** Changing the 2046 scenario crossfades the vitrine, transitions the room's light colour, moves the highlight on the band, and draws SVG lineage threads from the vitrine back to its `based_on` milestone cards (`pathLength`, staggered).
6. **Vitrine materialise.** Each vitrine appears with a hologram reveal: a scan line sweeps down while a clip-path opens, then the image sharpens. The stamp lands last with a small rotation.
7. **Small touches, only if time allows:** a cursor spotlight on the grid, magnetic primary buttons, the focus ring glowing in the room accent.

**Rules that keep motion impressive rather than tiring:**
- Animate only `transform`, `opacity`, `clip-path` and SVG `pathLength`, never layout properties, so it stays at 60 fps on a jury laptop.
- Typical durations are 200–600 ms with ease-out curves. Only the intro and the camera dolly are longer.
- One signature moment per screen. If two things compete for attention, the weaker one goes.
- **`prefers-reduced-motion` is not optional.** The subject explicitly asks for an accessible museum. With reduced motion: no intro sequence (show 2046 directly), no camera flights (instant route change), no scroll-scrubbing (a normal horizontal list with buttons), and no parallax; keep only short opacity fades. Use `useReducedMotion()` from motion and the CSS media query together. Test it with the DevTools emulation before calling a feature done.
- Never auto-play sound. If you add ambience, it starts muted behind a clear toggle.

## 6. Accessibility (part of the score, not a chore)

- Every interactive element works from the keyboard: Tab order follows the visual order, Enter/Space activate, arrow keys move along the past wall and between scenarios. Focus is always visible.
- The 3D hub has a **DOM twin**: a real list of links to every room, visually hidden but available to screen readers, and visible as a fallback when WebGL is missing. The canvas gets `aria-hidden` with a label on its container.
- Charts have a text alternative: a short summary sentence ("De 72 Mt en 2005 à 139 Mt en 2025 ; projection probable 244 Mt en 2046") and a visually-hidden data table.
- Images use the contract's alt text in the current language. Purely decorative layers get `alt=""`.
- Announce scenario changes in an `aria-live="polite"` region.
- Contrast is at least 4.5:1 for text. Check the accent colours on obsidian, especially amber and gold for small text.
- Respect zoom to 200% and a 375 px wide screen; the past wall becomes a vertical list on narrow screens.

## 7. Performance

- Split the code: the 3D bundle (three, R3F) only loads on the hub and the Rotunda.
- Cap the device pixel ratio (`dpr={[1, 2]}`), pause rendering when the canvas is off-screen, and render on demand when nothing moves.
- Images are WebP from the publish script; add `loading="lazy"`, `decoding="async"` and explicit width/height. Keep GLB models under about 10 MB; `useGLTF.preload` the next room's model on portal hover.
- Aim for a Lighthouse performance score of 85 or more on the room page, and fix anything that blocks the first view.

## 8. Folder structure

```
site/
  public/images/domains/<id>/{milestones,exhibits,charts}/   (written by publish_site.py)
  public/models/                                             (GLB models)
  src/data/museum.config.json
  src/data/domains/<id>/{milestones,series,exhibits}.json    (written by publish_site.py)
  src/lib/data.ts          loading with import.meta.glob, types from the contract, language fallback
  src/lib/i18n.ts          FR/EN dictionary and the language store
  src/components/museum/   GrandRotunda, TimeJumpIntro, RoomShell, PastWall, MilestoneCard,
                           TrendHorizon, FutureVitrine, ScenarioSwitcher, LineageThreads, Placeholder
  src/components/three/    PortalRing, CenterpieceStage (GLTF + hologram fallback)
  src/routes/              Hub.tsx, Room.tsx, Exhibit.tsx
```

The data folders are generated: change the data in `data/<domain>/` and run `python pipeline/publish_site.py <domain>`, rather than editing the site copies by hand. The `museum-domain-pipeline` skill produces the data.

## 9. Build order for one night

Deploy something early and keep it deployable. In order:

1. Scaffold Vite + React + TS + Tailwind; `data.ts` loads the config and every domain; one room renders raw data. Deploy (Netlify, Vercel or GitHub Pages; set up the SPA fallback for routes).
2. Room template: Past Wall (static), Trend Horizon (static SVG), vitrines with placeholders, FR/EN switch.
3. Motion pass on the room: chart draw, vitrine materialise, scenario switch with lineage threads, reduced-motion variants.
4. Hub: first as a DOM grid of wings and rooms (always works), then the R3F portal ring on top.
5. The time-jump intro.
6. Rotunda 3D stage with hologram fallback, wired to any GLB that exists.
7. Polish: keyboard pass, contrast pass, Lighthouse, a QR code to the deployed URL for the jury.

If time runs short, cut from the bottom of section 5's list, never the accessibility or the placeholder states.

## 10. Before saying a feature is done

- `npm run build` passes with no TypeScript errors.
- `python pipeline/publish_site.py --all --check-only` passes, so the data matches the types.
- Tried with reduced motion on, with the keyboard only, at 375 px wide, and in English and French.
- No console errors. A missing image or model shows the placeholder, not a broken icon.
