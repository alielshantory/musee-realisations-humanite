# Data contract: pipeline → website

One contract for all 8 domains. The pipeline writes it (`pipeline/publish_site.py`), the website reads it, and neither side hardcodes a domain. If you need a field that isn't here, add it here first, then to `publish_site.py`, then to the site's types, so the three never drift apart.

## Contents
1. Folder layout
2. `museum.config.json`: the registry
3. `milestones.json`: the past wall
4. `series.json`: the trend horizon
5. `exhibits.json`: memories of the future
6. Rules the checker enforces
7. Language fallback

## 1. Folder layout

```
site/
  src/data/museum.config.json                 registry of wings, rooms, cross-room exhibits
  src/data/domains/<domain>/milestones.json   written by publish_site.py
  src/data/domains/<domain>/series.json       written by publish_site.py
  src/data/domains/<domain>/exhibits.json     written by publish_site.py ([] until generated)
  public/images/domains/<domain>/milestones/<milestone id>.webp
  public/images/domains/<domain>/exhibits/<exhibit id>.webp
  public/images/domains/<domain>/charts/<series slug>.webp
  public/models/<exhibit id>.glb               3D model of one exhibit (optional)
  public/models/<room id>-centerpiece.glb      room centerpiece (optional, path set in the config)
```

The domain files are generated: edit the pipeline data in `data/<domain>/` and republish, rather than editing the site copies by hand, or the next publish overwrites the change.

## 2. `museum.config.json`

```json
{
  "title_fr": "...", "title_en": "...", "default_lang": "fr",
  "wings": [{ "id": "inventions", "name_fr": "Inventions", "name_en": "Inventions", "rooms": ["mobility", "robotics", "energy"] }],
  "rooms": [{
    "id": "robotics", "name_fr": "Robotique", "name_en": "Robotics", "wing": "inventions",
    "accent": "#00F0FF", "icon": "robotics",
    "centerpiece": "/models/robotics-centerpiece.glb",
    "status": "planned | in_progress | ready"
  }],
  "cross_room": [{ "id": "exo-wear", "rooms": ["robotics", "fashion"], "title_fr": "...", "title_en": "...", "years": [2036, 2046], "centerpiece": null, "status": "planned" }]
}
```

- `centerpiece: null` means no model yet: the site shows its procedural hologram instead.
- A room whose data folder doesn't exist yet still appears in the hub, marked "en préparation / in preparation".

## 3. `milestones.json`: array of 8–20

```json
{
  "id": "robotics_2020_spot",
  "domain": "robotics",
  "year": 2020,
  "name": "Spot goes on sale",
  "maker": "Boston Dynamics (USA)",
  "theme": "Legged robots at work",
  "what_it_does": "...",
  "key_tech": ["..."],
  "metrics": [{ "name": "price", "value": 74500, "unit": "USD" }],
  "limits": ["..."],
  "impact": "...",
  "source": "https://...",
  "visual_description": "...",
  "status": "verified | to_check",
  "image": "/images/domains/robotics/milestones/robotics_2020_spot.webp",
  "image_credit": "IAEA Imagebank",
  "image_license": "CC BY 4.0",
  "image_page": "https://commons.wikimedia.org/wiki/File:...",
  "image_caption": null,
  "image_note": null,
  "name_fr": "optional", "what_it_does_fr": "optional", "impact_fr": "optional", "theme_fr": "optional"
}
```

- `id` = `<domain>_<year>_<slug>`, unique across the museum.
- `image: null` means no licensed photo exists. The site shows the placeholder and `visual_description` instead. It never fetches a substitute.
- `image_note` set means the absence is deliberate (for example a memorial with no disaster photo). Show the note's intent: a plain, quiet card.
- Show the **"Verified archive"** stamp only when `status` is `verified`. A `to_check` card gets no stamp.
- Whenever `image` is shown, show `image_credit` and `image_license` next to it (CC BY and CC BY-SA require it), linking to `image_page`.

## 4. `series.json`: array of 1+ series

```json
{
  "domain": "fashion",
  "metric": "global fibre production per year",
  "label_en": "Global fibre production per year (Textile Exchange)",
  "label_fr": "Production mondiale de fibres textiles par an",
  "unit": "million tonnes", "unit_fr": "millions de tonnes",
  "better_when": "lower",
  "points": [{ "year": 2025, "value": 139, "source": "https://...", "estimated": false }],
  "projection": {
    "method": "pipeline/trends.py: median of 3 models (fast, steady, slowing)",
    "models": { "fast": "assumption in plain words", "steady": "...", "slowing": "..." },
    "targets": { "2030": { "likely": 159, "range": [157, 172] }, "2036": {}, "2046": {} },
    "curve": [{ "year": 2026, "likely": 143, "low": 138, "high": 146 }]
  },
  "chart_image": "/images/domains/fashion/charts/global-fibre-production-per-year.webp"
}
```

- `points` are real data (at least 8). A point with `estimated: true` is a partial year scaled up: draw it hollow and show its `note`.
- `projection.curve` has one entry per year from the year after the last point to 2046. Draw `likely` as the dashed line and the `low`–`high` band behind it. The site never calculates projections itself.
- `better_when` says which direction is good news (`lower` for fibre production, `higher` for recycling). Use it for colour and wording ("↓ better"), and remember that the hopeful exhibit sits at the good end of the band.
- `chart_image` is the static chart, a fallback for no-JS and print.

## 5. `exhibits.json`: array of exactly 5 (or `[]`)

Order: `2030 likely`, `2036 likely`, `2046 likely`, `2046 hopeful`, `2046 worst`.

```json
{
  "id": "robotics_2036_likely",
  "domain": "robotics",
  "year": 2036,
  "scenario": "likely | hopeful | worst",
  "title_fr": "...", "title_en": "...",
  "story_fr": "80–120 words", "story_en": "80–120 words",
  "projected": [{ "metric": "industrial robots installed per year", "value": 929491, "unit": "robots", "range": [613312, 963684], "year": 2036, "method": "pipeline/trends.py" }],
  "based_on": ["robotics_2024_electric_atlas", "robotics_2023_digit"],
  "evolved_from_designs": "...",
  "breakthroughs_needed": ["..."],
  "limits": ["..."],
  "confidence": "low | medium | high",
  "alt_text_fr": "< 150 characters", "alt_text_en": "< 150 characters",
  "scene": "...",
  "image": "/images/domains/robotics/exhibits/robotics_2036_likely.webp",
  "model": "/models/robotics_2036_likely.glb",
  "image_prompt": "MUSEUM ARCHIVE HOUSE STYLE: ...",
  "image_credit": "AI-generated image from a prompt written with Claude",
  "label": "Memory of the future"
}
```

- `projected` is a list: one entry per series of the domain. Its values come from `trends.json`, never from a language model. Mark the exhibit's year and value on the chart from these.
- `based_on` holds milestone ids from the same domain. Draw the lineage threads from them.
- `image` and `model` may be `null`: show the holographic placeholder until the files arrive.
- Generated images are not photos: show `image_credit` so visitors know an AI made them.

## 6. Rules the checker enforces (`publish_site.py`)

| Rule | Normal publish | `--strict` |
|---|---|---|
| 8–20 milestones, unique ids | error | error |
| A shown photo has a licence and credit; never a `reference_only` file | error | error |
| A series has ≥ 8 points and a yearly curve | error | error |
| Exactly the 5 exhibit slots, in order | error | error |
| `based_on`: ≥ 2 ids, all existing | error | error |
| `projected` values equal `trends.json` | error | error |
| Stories 80–120 words, alt text < 150 characters | warning | error |
| French and English text both present | warning | error |
| Milestone `status` is `verified` | warning | error |
| Exhibit picture present | warning | error |

## 7. Language fallback

French is the default. If a `_fr` field is missing or empty, show the English text with a small `EN` tag, and the reverse in English mode. Never show an empty block. Labels the site owns (zone names, buttons, stamps) live in the site's own FR/EN dictionary, not in the data.
