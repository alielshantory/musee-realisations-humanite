# Musée des Réalisations de l'Humanité, 2006–2046

La Nuit de l'Info 2026. A museum website where each room shows 20 years of real milestones (2006–2026), a forecast to 2046, and "memories of the future".

## Run the website

```
cd site
npm install      (first time only)
npm run dev      then open http://localhost:5173   (add ?nointro to skip the intro)
```

## Folders

| Folder | What's in it | Who edits it |
|---|---|---|
| `site/` | The website (React + Vite). Room data in `site/src/data/` is generated: don't edit it by hand | code |
| `pipeline/` | Python scripts: fetch data, forecasts, import teammates' work, publish to the site | code |
| `data/<room>/` | Each room's source data: milestones, series, forecasts, exhibits, licensed photos | scripts + people |
| `handoff/<room>/` | Paste-ready prompts for Claude (stories), Gemini (2D pictures), ChatGPT (3D), and the finished exhibit pictures (`2030-likely.jpg`…) | people |
| `team-inbox/` | Everything teammates sent, exactly as received (originals in `_zips/`) | nobody: read only |
| `images-sorted/` | The WhatsApp images sorted by room: energy, health, fashion, robotics | reference |
| `docs/` | The subject PDFs and the robotics/fashion plan | reference |
| `skill-tests/` | Test run of the room-building skill | reference |

## Rooms

| Room | Milestones | Forecast | Future exhibits |
|---|---|---|---|
| Robotics | 19 | 2 series | 5 (1 picture missing, no French text) |
| Fashion | 18 | 2 series | 5 (3 pictures missing) |
| Energy | 18 | 2 series | none yet |
| Aerospace | 9 | story room | 5 (English only) |
| Cinema | 9 | story room | 5 (English only) |
| Mobility | 15 | story room | 10 (French only) |
| Music | 15 | story room | 10 (French only, 10 pictures missing) |
| Health | 14 | story room | 5 (3 pictures missing). 4 milestones use TEMPORARY unlicensed photos (`temp_photo`) |

## Common jobs

```
python pipeline/publish_site.py <room>          put a room's data and pictures on the site
python pipeline/publish_site.py --all --check-only   check every room
python pipeline/import_team.py aerospace cinema mobility music   re-import teammates' work
python pipeline/import_team.py mobility-future music-future      re-import the 20 future inventions
python pipeline/fetch_images.py data/<room>/milestones.json      download licensed photos
```

## Photo rule

Only photos with a known free licence (credited) are shown in the museum. Photos without one are kept in `data/<room>/reference_only/` and never displayed. AI pictures are labelled as AI-made.
