# Plan: Robotics and Fashion

Domains: **Robotics** (Inventions room) and **Fashion** (Innovation room)
Event: La Nuit de l'Info 2026, "Museum of Humanity's Achievements, 2006–2046"

---

## Same layout for both domains

Each domain gets one gallery with three parts:

1. **Past wall (2006–2026):** a timeline of 12–15 real milestones, each labelled *Verified archive* with a source.
2. **Trend chart:** one number tracked per year, with the curve extended to 2046.
3. **Future (2030 / 2036 / 2046):** one *likely* exhibit per year, plus *hopeful* and *worst case* versions for 2046 only.

That makes **5 future exhibits per domain**: enough to impress, while keeping review time manageable.

---

## Robotics

### Starting milestone list

These are a starting point. Check every date against a source before use.

| Year | Milestone | Theme |
|---|---|---|
| 2008 | Universal Robots UR5, an early "cobot" safe to work beside people | Robots leave the cage |
| 2010 | ROS, the free robot software that labs share | Open source |
| 2011 | Robonaut 2 on the ISS | Robots in space |
| 2012 | Amazon buys Kiva (warehouse robots); Rethink's Baxter | Logistics, cheap cobots |
| 2013 | Boston Dynamics Atlas | Humanoids |
| 2014 | SoftBank Pepper | Social robots |
| 2015 | DARPA Robotics Challenge finals | Robots in disasters, and their famous falls |
| 2019 | OpenAI robot hand solves a Rubik's cube | Learning by AI |
| 2020 | Spot goes on sale | Legged robots at work |
| 2023 | Google DeepMind RT-2, a robot that takes instructions in plain language | AI brains for robots |
| 2024 | Electric Atlas; Figure and Tesla humanoids in factory trials | The humanoid race |
| 2025–26 | *Add the latest from news* | Present day |

### Numbers to track

- **Main:** industrial robots installed per year (source: International Federation of Robotics, IFR)
- **Optional:** price of a typical robot arm

### Future exhibits

| Year | Scenario | Exhibit |
|---|---|---|
| 2030 | Likely | Humanoids doing repetitive warehouse and factory shifts |
| 2036 | Likely | A home robot that learns a new chore by watching you once |
| 2046 | Likely | Robots as ordinary as dishwashers, and regulated like cars |
| 2046 | Hopeful | Care robots that let older people live at home; robots that repair bridges and pipes |
| 2046 | Worst case | Robots only the rich can afford; towns where jobs disappeared |

**3D centrepiece:** the 2036 home robot, shown as one rotating 3D model in the room.

---

## Fashion

### Starting milestone list

These are a starting point. Check every date against a source before use.

| Year | Milestone | Theme |
|---|---|---|
| 2008 | Vinted founded | Resale |
| 2011 | Iris van Herpen shows 3D-printed couture in Paris | 3D printing |
| 2012 | Nike Flyknit / Adidas Primeknit | Knitting machines replace sewing |
| 2013 | Rana Plaza factory collapse, which started the Fashion Revolution movement | The human cost, and the push for transparency |
| 2015 | Google Project Jacquard (touch-sensitive fabric); Levi's jacket with it in 2017 | Smart textiles |
| 2016 | Adidas × Parley shoe made from ocean plastic | Recycling |
| 2019 | A digital-only dress sold (The Fabricant) | Virtual fashion |
| 2020 | Mylo mushroom-based leather | Grown materials |
| 2022 | Coperni's spray-on dress at Paris Fashion Week | New ways to make clothes |
| 2022 | France bans destroying unsold clothes (AGEC law); EU textile strategy | Laws push circular fashion |
| 2025–26 | *Add the latest* | Present day |

### Numbers to track

- **Main:** global fibre production, million tonnes per year (source: Textile Exchange). Good yearly data; it roughly doubled since 2000.
- **Optional:** recycled share of fibre production (%)

### Future exhibits

| Year | Scenario | Exhibit |
|---|---|---|
| 2030 | Likely | Every garment has a digital passport you scan to see what it's made of and how to repair it |
| 2036 | Likely | Clothes grown from fungi or bacteria, knitted to order with no unsold stock |
| 2046 | Likely | Most clothes are rented; owning lots of clothes is out of fashion |
| 2046 | Hopeful | Self-repairing fabric and fully circular wardrobes |
| 2046 | Worst case | Ultra-fast fashion run by AI, with mountains of waste |

---

## Cross-room exhibit: Robotics × Fashion

**"Exo-wear" (2036–2046):** a soft exoskeleton built into everyday trousers that helps older people walk.

It links both domains, tells a moving human story, and could replace the home robot as the 3D centrepiece.

---

## Schedule

H+0 = when you start working on your domains.

| When | Task | Done when |
|---|---|---|
| H+0 → H+1.5 | Robotics data | 12+ milestones and 1 yearly series in JSON, all with sources |
| H+1.5 → H+3 | Fashion data | Same for fashion |
| H+3 → H+4 | Trend script and forecast prompt, tested on robotics | 1 exhibit that passes the checks |
| H+4 → H+5 | Generate and review robotics | 5 exhibits with images |
| H+5 → H+6 | Generate and review fashion | 5 exhibits with images |
| H+6 → H+7.5 | Exo-wear exhibit and the 3D model | Cross-room exhibit live |
| H+7.5 → end | Help the team: French text, polish | — |

---

## Tips

- **Research faster:** have an LLM draft the milestone list in the JSON format, then spend your time *checking* it. Open each source and fix wrong dates. Checking a draft is about three times faster than researching from scratch.
- **If you run out of time, cut in this order:**
  1. The 3D model
  2. The optional second number per domain
  3. The worst-case exhibits

  Always keep the past wall and at least the three *likely* exhibits per domain.

---

## Data format reminder

**Milestone (input):** `id`, `domain`, `year`, `name`, `maker`, `what_it_does`, `key_tech[]`, `metrics[]` (name, value, unit), `limits[]`, `impact`, `source`, `status`

**Yearly series (input):** `domain`, `metric`, `unit`, `better_when` (higher / lower), `points[]` (year, value, source). At least 8 points, one source and one unit for the whole series.

**Exhibit (output):** `id`, `domain`, `year` (2030 / 2036 / 2046), `scenario` (hopeful / likely / worst), `title_fr`, `title_en`, `story_fr`, `story_en` (80–120 words each), `projected` (from the Python script, not the LLM), `based_on[]` (2+ milestone ids), `breakthroughs_needed[]`, `limits[]`, `confidence`, `alt_text` (under 150 characters), `image_prompt` (starts with the house style), `label` = "Memory of the future"
