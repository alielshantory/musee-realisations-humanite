---
name: museum-domain-pipeline
description: >
  Builds one room of the Nuit de l'Info 2026 museum ("Musée des Réalisations de l'Humanité,
  2006–2046") from scratch: finds real yearly data for a domain (energy, mobility, music,
  cinema, aerospace, health, or a new one), drafts 2006–2026 milestones, collects licensed
  photos, fits trend projections to 2030/2036/2046, prepares the paste-ready prompts for
  Claude (stories), Gemini (2D pictures) and ChatGPT (3D models), and publishes everything
  to the website. Use it whenever someone wants to start, continue, fix or publish a museum
  domain or room, add milestones or data series, fix a forecast, or turn a Claude reply into
  exhibits, even if they only say "do energy now" or "same as robotics for music".
---

# Museum domain pipeline

This turns a domain name into a finished museum room: real data → milestones → photos → trends → forecast stories → image prompts → website. Robotics and fashion were built this way. Their files are the worked examples to copy from: `data/robotics/`, `data/fashion/`, `handoff/robotics/`, `pipeline/fetch_robotics.py` (data from APIs) and `pipeline/fetch_fashion.py` (numbers typed in from reports).

The output format is fixed by the website's contract: [../nuit-museum-engine/references/data-contract.md](../nuit-museum-engine/references/data-contract.md). `pipeline/publish_site.py` converts and checks against it, so as long as you produce the pipeline files below, the site side takes care of itself.

## Who you're working with

The people running this are students at an overnight hackathon, often tired, sometimes not technical, and some don't read French. Explain each step in a few plain sentences, give them numbered steps when they have to act (paste this, attach that, save as), and ask before anything that costs money (API calls) or is hard to undo. When they say "where are we", answer in a few lines.

## Files per domain

```
pipeline/fetch_<domain>.py       gets or types in the yearly data → data/<domain>/series.json
data/<domain>/series.json        [{domain, metric, entity, unit, points: [{year, value, source, note}]}]
data/<domain>/milestones.json    8–20 past milestones (schema: copy data/robotics/milestones.json)
data/<domain>/images/            licensed photos (fetch_images.py); images/reference_only/ for unlicensed
data/<domain>/trends.json        projections (trends.py)
data/<domain>/charts/*.png       "how we predicted this" charts (trends.py)
handoff/<domain>/1_paste_into_claude.md, photos_to_attach/   (forecast.py --export)
handoff/<domain>/<Claude's reply>.md                         (saved by the user)
data/<domain>/exhibits.json      (forecast.py --import)
handoff/<domain>/2_gemini_2d_prompts.md, 3_chatgpt_3d_prompts.md
handoff/<domain>/<slot>.png, <slot>.glb    pictures and models the user generated
```

## Step 1: Data series (1–2 per domain)

Find one or two **global yearly numbers** that tell the domain's story from about 2006 to 2026, have at least 8 real data points, and come from an authority: an international agency, an industry body's own report, or a large open database. Pick numbers whose growth or decline means something to a visitor, for example fibre produced versus share recycled, or robots installed versus research papers.

- Good open sources: Our World in Data grapher CSVs (`https://ourworldindata.org/grapher/<slug>.csv?v=1&csvType=full&useColumnShortNames=true`; column names are lowercase), the World Bank API, IEA/IRENA/Ember data, arXiv counts, Wikidata SPARQL.
- If there's no API, download the primary report and read the numbers yourself, as `fetch_fashion.py` does: keep each value's report URL and page, and prefer the latest report's revision of a year. Large PDFs often break web-fetch tools; download them with curl into the scratchpad and extract the text with `pypdf`.
- **Never invent or interpolate a data point.** A gap is fine (the trend code handles uneven years). Leave out a number you can't source and say so.
- A year that isn't over yet is counted up to a date: record it and add it to the series config as a partial year, so it's scaled to a full-year estimate, as robotics did for arXiv 2026.
- Write `pipeline/fetch_<domain>.py` so the data can be rebuilt, then run it.

## Step 2: Milestones (aim for 15–19)

Draft milestones from 2006 to 2026 in exactly the robotics schema (`id` like `ene-2010-slug`, plus `domain, year, name, maker, theme, what_it_does, key_tech, metrics, limits, impact, source, visual_description, status`).

- **Mix the story:** breakthroughs, products people know, failures and their limits, laws, and the human or environmental cost. A wall of success stories is less credible and gives the forecast nothing to solve.
- **`limits` matter most.** The forecast prompt builds the future by solving past limits, so every milestone needs real, specific limits.
- `visual_description` describes what it looks like (shape, colours, materials), because many milestones won't have a photo and the image generators rely on it.
- Only state facts and numbers you're confident about. Leave out a metric rather than guess it, and set `status: "to_check"` on everything. The user (or a review board) verifies, then you set `"verified"`.
- Check that every `source` URL exists (the Wikipedia API with `redirects=1` does this in one call).

## Step 3: Photos (licensed only)

```
python pipeline/fetch_images.py data/<domain>/milestones.json
```

The script takes `image_url`, then `image` (a Commons `Special:FilePath` link), then the Wikipedia article's main image, and records the licence, credit and page.

- **Only licensed images may be shown in the museum.** The team decided this. Wikimedia Commons with a CC or public-domain licence is fine.
- Search Commons yourself for the best photo and set `image`. Check each candidate's description and licence first: Wikipedia main images are often logos, maps or the wrong object.
- Where there's only a logo or nothing, set `image_note` (the reason) so no wrong fallback is fetched. A memorial or disaster gets no photo on purpose.
- Photos the user supplies without a licence go to `images/reference_only/` and `reference_images` with a `reference_images_note`. They can be attached to the AI prompts as design references, but never shown. `publish_site.py` refuses them.
- After downloading, look at each photo and correct its `visual_description` to match it.
- Wikimedia rate-limits fast requests (HTTP 429): pause 2–3 s between calls and respect `Retry-After`.

## Step 4: Trends

In `pipeline/trends.py`, add the domain to `SERIES` (metric, entity, years to leave out, label, partial years), a French label in `LABELS_FR`, and the metric to `BETTER_WHEN_LOWER` if less is better (fibre, emissions, waste). Then run:

```
python pipeline/trends.py <domain>
```

It fits three models (fast, steady, slowing). For each target year, "likely" is the middle model and the range runs from the lowest to the highest. It also writes a yearly curve for the website chart and a PNG chart. **Look at the numbers and the chart before moving on**, and fix anything absurd at the data level rather than in the story:

- a projection below today's real value, or a 2030 value that the current year already beats (usually a missing recent year);
- a "slowing" model that never slows (no ceiling visible yet; the code then assumes slowing from today at twice today's level);
- small values such as percentages must keep one decimal.

## Step 5: Forecast stories, by hand (default) or by API

The team usually pastes prompts into claude.ai by hand rather than paying for API calls:

```
python pipeline/forecast.py <domain> --export
```

This writes `handoff/<domain>/1_paste_into_claude.md` and `photos_to_attach/`. If any photo needs a caveat (shows an earlier model, is a figure with several panels), add a line to `PHOTO_NOTES` in `forecast.py` first. Then give the user these steps: open a new Claude chat, paste the whole file, attach the photos, send, and save the whole reply as a `.md` file in `handoff/<domain>/`.

When the reply comes back:

```
python pipeline/forecast.py <domain> --import "handoff/<domain>/<reply file>.md"
```

This checks word counts, alt-text length, milestone ids, confidence levels and real-company names, then writes `data/<domain>/exhibits.json`. If the reply lacks French, tell the user to ask the same chat: *"Now give me the same JSON with title_fr, story_fr and alt_text_fr, written as natural French."*, then import again. Also check that the numbers in the stories match the fixed numbers. The API route (`forecast.py <domain>`) needs `ANTHROPIC_API_KEY` and costs money, so only use it if the user asks.

## Step 6: Prompt files for pictures and 3D

Split the image prompts into two files, using `handoff/robotics/2_gemini_2d_prompts.md` and `3_chatgpt_3d_prompts.md` as templates:

- **2D (Gemini):** for each slot, the full prompt starting with `MUSEUM ARCHIVE HOUSE STYLE:`, the photos to attach, and `Save as: <slot>.png`. One new chat per exhibit, so earlier pictures don't leak into the next.
- **3D (ChatGPT):** prompt A (a turnaround sheet from the matching 2D picture, for Meshy, Tripo or TRELLIS) and prompt B (a low-poly GLB built with code, as a fallback). 3D tools can't handle scenes, so a scene with several objects becomes **one object** in 3D. Recommend doing 3D for one or two showpiece exhibits only.

## Step 7: Publish to the website

```
python pipeline/publish_site.py <domain>             # convert, check, copy media
python pipeline/publish_site.py <domain> --strict    # before the final demo: warnings become errors
```

Fix every error. Explain the warnings (missing French, missing pictures, unverified milestones) in plain words and say which step fixes each. Then set the room's `status` in `site/src/data/museum.config.json` to `in_progress` or `ready`.

## Rules that hold across all steps

- **Numbers are fixed by code.** The stories round them, but never change them or add new statistics. If a number doesn't fit a story, the story changes.
- **No real company or person is credited with a future invention.** Real names only appear for the past.
- **Hopeful but believable.** The worst case is a warning that says what would have prevented it.
- **Accessibility:** alt text under 150 characters in both languages; stories a 12-year-old can follow and an engineer respects.
- Keep the user's private details out of any request to an outside service.
