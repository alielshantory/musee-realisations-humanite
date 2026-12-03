The energy room is ready for your teammate. Data, milestones, photos and forecast numbers are done, the paste-ready file for Claude is written, and the room is published on the site (with "coming soon" vitrines until the stories come back).

**What's in it**

- **Two numbers tell the story** (real data, 2006–2025, from Our World in Data):
  - Share of the world's electricity from **solar and wind** (Ember): 0.7% in 2006 → **17.3% in 2025**. Higher is better.
  - World **CO2 emissions** from fossil fuels and industry (Global Carbon Budget 2026): 30.6 → **39.0 billion tonnes**. Lower is better.
  - There are no 2026 numbers yet: both sources publish a year's figures the year after.
- **18 milestones, 2006–2025.** They mix breakthroughs (perovskite solar cells, NIF fusion ignition, floating wind), things people know (Powerwall, the light-bulb ban), failures (Flamanville 3 twelve years late, the 2025 Spain/Portugal blackout), agreements (Paris, COP28) and the costs (Deepwater Horizon, Fukushima, Europe's 2022 gas shock). Each one has real limits, a source link and a description of what it looks like.
- **12 licensed photos** from Wikimedia Commons (CC or public domain, with credits). The other 6 have no photo on purpose: the two disasters get a quiet memorial card, and the treaties, the gas crisis and the Hornsdale battery have no suitable licensed photo.
- **Forecasts** (median of three models, with a range):

| | 2030 | 2036 | 2046 |
|---|---|---|---|
| Solar + wind share | 26.5% (23.8–30.3) | 35.7% (31.7–48.5) | 44.7% (42.3–77.0) |
| CO2 emissions, billion t | 40.6 (39.2–40.7) | 41.9 (39.7–42.7) | 43.2 (40.2–46.1) |

**Two things your teammate should know before writing**

1. **Even the hopeful CO2 number (40.2 billion t in 2046) is a bit above today's 39.0.** The trend models can only extend what the data shows, and world emissions haven't started falling yet. So "hopeful" here means "emissions stopped growing", not "emissions fell". The stories have to work with that, and they will: the numbers stay fixed.
2. **I left 2020 out of the CO2 forecast.** The COVID dip made the recent growth look twice as fast as the decade's trend (2.1% a year instead of 0.9%). The catch: 2020 also doesn't show on the website's CO2 chart. Tell me if you'd rather keep it on the chart.

**Steps for your teammate (about 10 minutes)**

1. Open a **new chat** on claude.ai.
2. Open `handoff/energy/1_paste_into_claude.md`, copy **all** of it and paste it into the chat.
3. Attach **all 12 photos** from `handoff/energy/photos_to_attach/`.
4. Send. When Claude replies, copy the **whole reply** and save it as a `.md` file in `handoff/energy/`, for example `handoff/energy/energy_reply.md`.
5. Tell me it's there. I'll check it and turn it into the room's 5 exhibits, then prepare the Gemini (2D pictures) and ChatGPT (3D) prompts.

**Warnings from the publish check (none of them block anything)**

- **18 × "not verified yet":** every milestone is marked `to_check`, so it gets no "Verified archive" stamp. Someone needs to read them and click through the sources. I checked every source link and took the numbers from those pages, but a person should confirm them. Then I'll switch them to verified.
- **"No exhibits.json yet":** the 5 future vitrines say "coming soon" until the steps above are done.

**One thing I didn't touch:** the energy room still says `planned` in `site/src/data/museum.config.json`. Want me to set it to `in_progress` now that it has content?
