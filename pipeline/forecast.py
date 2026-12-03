"""Generate a domain's future exhibits with Claude, from its milestones and trends.

Inputs (data/<domain>/):  milestones.json, trends.json
Prompt:                   pipeline/prompts/forecast_system.md
Output:                   data/<domain>/exhibits.json

Five exhibits per domain: 2030 likely, 2036 likely, 2046 likely, 2046 hopeful,
2046 worst. All five come from one request, so they form one consistent timeline.

What the code does, not the model:
  - the projected numbers (taken from trends.json and put into each exhibit)
  - the image prompt (house style + the model's scene description)
  - the checks agreed for the output; failures are sent back once, then flagged

Usage:
  python pipeline/forecast.py robotics --dry-run   # build the prompt only, no API call
  python pipeline/forecast.py robotics             # needs ANTHROPIC_API_KEY (pip install anthropic)

By hand, without the API:
  python pipeline/forecast.py robotics --export            # handoff/robotics/: message + photos
  python pipeline/forecast.py robotics --import reply.md   # check Claude's reply, save exhibits.json
"""

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MODEL = "claude-opus-5-5"
SYSTEM = (ROOT / "pipeline" / "prompts" / "forecast_system.md").read_text(encoding="utf-8")

HOUSE_STYLE = ("MUSEUM ARCHIVE HOUSE STYLE: museum exhibit photograph, realistic product-photography style, soft studio lighting, "
               "neutral warm-grey backdrop, three-quarter view, sharp detail, "
               "no text, no logos, no recognisable faces. ")

SLOTS = [
    {"slot_id": "2030-likely",  "year": 2030, "scenario": "likely",  "anchor": "likely"},
    {"slot_id": "2036-likely",  "year": 2036, "scenario": "likely",  "anchor": "likely"},
    {"slot_id": "2046-likely",  "year": 2046, "scenario": "likely",  "anchor": "likely"},
    {"slot_id": "2046-hopeful", "year": 2046, "scenario": "hopeful", "anchor": "best"},
    {"slot_id": "2046-worst",   "year": 2046, "scenario": "worst",   "anchor": "worst"},
]
SLOT_IDS = [s["slot_id"] for s in SLOTS]

SCHEMA = {
    "type": "object",
    "properties": {
        "exhibits": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "slot_id": {"type": "string", "enum": SLOT_IDS},
                    "title_fr": {"type": "string"},
                    "title_en": {"type": "string"},
                    "story_fr": {"type": "string"},
                    "story_en": {"type": "string"},
                    "based_on": {"type": "array", "items": {"type": "string"}},
                    "evolved_from_designs": {"type": "string"},
                    "breakthroughs_needed": {"type": "array", "items": {"type": "string"}},
                    "limits": {"type": "array", "items": {"type": "string"}},
                    "confidence": {"type": "string", "enum": ["low", "medium", "high"]},
                    "alt_text_fr": {"type": "string"},
                    "alt_text_en": {"type": "string"},
                    "scene": {"type": "string"},
                },
                "required": ["slot_id", "title_fr", "title_en", "story_fr", "story_en", "based_on",
                             "evolved_from_designs", "breakthroughs_needed", "limits", "confidence",
                             "alt_text_fr", "alt_text_en", "scene"],
                "additionalProperties": False,
            },
        }
    },
    "required": ["exhibits"],
    "additionalProperties": False,
}

MILESTONE_FIELDS = ["id", "year", "name", "maker", "what_it_does", "key_tech", "metrics",
                    "limits", "impact", "visual_description"]


# ---------------------------------------------------------------- inputs

def load(domain):
    d = ROOT / "data" / domain
    milestones = json.loads((d / "milestones.json").read_text(encoding="utf-8"))
    trends = json.loads((d / "trends.json").read_text(encoding="utf-8"))
    return milestones, trends


def slot_numbers(trends, slot):
    """The fixed number(s) for one exhibit, one per trend series."""
    out = []
    for t in trends:
        p = t["projections"][str(slot["year"])]
        good, bad = (p["range"][0], p["range"][1]) if t.get("better_when") == "lower" else (p["range"][1], p["range"][0])
        value = {"likely": p["likely"], "best": good, "worst": bad}[slot["anchor"]]
        out.append({"metric": t["metric"], "unit": t["unit"], "value": value,
                    "range": p["range"], "last_real_value": t["last_value"],
                    "last_real_year": t["data_years"][1]})
    return out


def build_user_message(domain, milestones, trends):
    past = [{k: m.get(k) for k in MILESTONE_FIELDS} for m in milestones]
    trend_summary = [{
        "metric": t["metric"], "unit": t["unit"], "real_data_years": t["data_years"],
        "better_future_when": t.get("better_when", "higher"),
        "last_real_value": t["last_value"], "growth_pct_per_year": t["growth_pct_per_year"],
        "models": {n: m["assumption"] for n, m in t["models"].items()},
    } for t in trends]
    slots = [{**{k: s[k] for k in ("slot_id", "year", "scenario")},
              "fixed_numbers": slot_numbers(trends, s)} for s in SLOTS]
    return (
        f"Domain: **{domain}**\n\n"
        f"<past_milestones>\n{json.dumps(past, ensure_ascii=False, indent=1)}\n</past_milestones>\n\n"
        f"<trends>\n{json.dumps(trend_summary, ensure_ascii=False, indent=1)}\n</trends>\n\n"
        f"<exhibits_to_write>\n{json.dumps(slots, ensure_ascii=False, indent=1)}\n</exhibits_to_write>\n\n"
        "Write one exhibit for each slot above, in that order. Use each slot's fixed numbers."
    )


# ---------------------------------------------------------------- checks

def words(text):
    return len(re.findall(r"\b[\w'’-]+\b", text))


TEXT_FIELDS = ["title_fr", "title_en", "story_fr", "story_en", "alt_text_fr", "alt_text_en",
               "evolved_from_designs", "scene", "confidence"]
LIST_FIELDS = ["based_on", "breakthroughs_needed", "limits"]


def check(exhibits, milestones):
    missing = {}
    for e in exhibits:
        gone = [f for f in TEXT_FIELDS if not e.get(f)]
        if gone:
            missing[e.get("slot_id", "?")] = [f"missing {', '.join(gone)}"]
        for f in TEXT_FIELDS:
            e.setdefault(f, "")
        for f in LIST_FIELDS:
            e.setdefault(f, [])
    ids = {m["id"] for m in milestones}
    real_names = set()
    for m in milestones:
        for part in re.split(r"[,;()/]| and | et |, later ", m.get("maker", "")):
            part = part.strip()
            if len(part) > 3 and part.lower() not in {"usa", "france", "japan", "china", "uk"}:
                real_names.add(part)
    problems, warnings = {}, {}
    seen = [e["slot_id"] for e in exhibits]
    if seen != SLOT_IDS:
        problems["_all"] = [f"expected slots {SLOT_IDS} in order, got {seen}"]
    for e in exhibits:
        p = []
        year = int(e["slot_id"][:4])
        for lang in ("fr", "en"):
            if not e[f"story_{lang}"]:
                continue  # reported as missing above
            n = words(e[f"story_{lang}"])
            if not 80 <= n <= 120:
                p.append(f"story_{lang} has {n} words (need 80-120)")
            if len(e[f"alt_text_{lang}"]) >= 150:
                p.append(f"alt_text_{lang} is {len(e[f'alt_text_{lang}'])} characters (need under 150)")
        bad = [i for i in e["based_on"] if i not in ids]
        if bad:
            p.append(f"based_on has unknown ids {bad}")
        if len([i for i in e["based_on"] if i in ids]) < 2:
            p.append("based_on needs at least 2 real milestone ids")
        if not e["breakthroughs_needed"]:
            p.append("breakthroughs_needed is empty")
        if not e["limits"]:
            p.append("limits is empty")
        if year == 2046 and e["confidence"] == "high":
            p.append("2046 confidence cannot be high")
        if year == 2036 and e["confidence"] == "high":
            p.append("2036 confidence should be medium or low")
        story = e["story_fr"] + " " + e["story_en"] + " " + e["title_fr"] + " " + e["title_en"]
        named = sorted(n for n in real_names if n.lower() in story.lower())
        if named:  # allowed for the past, so a warning for a human, not a retry
            warnings[e["slot_id"]] = [f"names real organisations {named}: check no future "
                                      "invention is credited to them"]
        p = missing.get(e["slot_id"], []) + p
        if p:
            problems[e["slot_id"]] = p
    return problems, warnings


# ---------------------------------------------------------------- API call

def call_claude(user_message):
    import anthropic  # only needed for real runs
    client = anthropic.Anthropic()
    with client.beta.messages.stream(
        model=MODEL,
        max_tokens=64000,
        betas=["server-side-fallback-2026-07-01"],
        fallbacks="default",  # if a request is refused, the API retries it on a fallback model
        output_config={"effort": "high",
                       "format": {"type": "json_schema", "schema": SCHEMA}},
        system=SYSTEM,
        messages=[{"role": "user", "content": user_message}],
    ) as stream:
        response = stream.get_final_message()

    if response.stop_reason == "refusal":
        category = response.stop_details.category if response.stop_details else None
        raise RuntimeError(f"Claude declined the request (category: {category})")
    if response.stop_reason == "max_tokens":
        raise RuntimeError("Response was cut off at max_tokens")
    text = next(b.text for b in response.content if b.type == "text")
    u = response.usage
    print(f"    model {response.model}, tokens in {u.input_tokens}, out {u.output_tokens}")
    return json.loads(text)["exhibits"]


# ---------------------------------------------------------------- by hand, without the API

PASTE_FORMAT = """

## The photos

The attached photos show the real past milestones. Each file is named after the milestone's `id` (for example `{example}`). Use them together with `visual_description` for design continuity. Milestones without a photo are described by `visual_description` only.{photo_note}

## What to send back

Reply in two parts and nothing else.

**Part 1.** One ```json code block containing `{{"exhibits": [...]}}`: five exhibits, in the slot order above. Each exhibit has exactly these fields:
- `slot_id`: one of {slots}
- `title_fr`, `title_en`
- `story_fr`, `story_en`: 80–120 words each
- `based_on`: list of past milestone ids (at least 2)
- `evolved_from_designs`: which past designs it descends from, and how
- `breakthroughs_needed`: list of what had to be solved
- `limits`: list of what is still not solved
- `confidence`: "low", "medium" or "high"
- `alt_text_fr`, `alt_text_en`: under 150 characters each
- `scene`: what the exhibit image shows

**Part 2.** A heading "Image prompts". For each exhibit: its `slot_id` as a small heading, then one code block holding the full prompt for the image generator, then a line "Attach:" listing up to 3 photo file names from its `based_on`. Every prompt starts with this exact text, followed by the `scene`, then this sentence:

House style: `{house}`
Closing sentence (only when photos are attached): `{refnote}`
"""

REF_NOTE = ("The attached photos show real designs from the past that this future design evolved from. "
            "Use them only for design lineage (proportions, materials, joints). Create a new, original "
            "design: do not copy them, and show no logos, text or faces.")


PHOTO_NOTES = {
    "robotics": " Note: `rob-2025-figure-03` shows the earlier Figure 02.",
    "fashion": " Note: `fas-2019-restore-exosuit` shows the 2014 Harvard research exosuit that ReStore came from; `fas-2020-mylo` is a figure of four mycelium materials, Mylo is panel (C).",
    "energy": " Note: `ene-2006-iter` shows the ITER construction pit in 2018, not the 2006 signing; `ene-2009-eu-bulb-ban` shows the incandescent bulb that was banned, not its replacement; `ene-2015-powerwall` shows two Powerwall 2 units (2016 model), not the 2015 original; `ene-2020-solar-cheapest` is a photo from the International Space Station of a large solar farm in China (Longyangxia, 2020), as an example of the solar boom.",
}


def export(domain, milestones, trends):
    """Write a ready-to-paste message for Claude and a folder of photos to attach."""
    import shutil
    out = ROOT / "handoff" / domain
    photos = out / "photos_to_attach"
    if photos.exists():
        shutil.rmtree(photos)
    photos.mkdir(parents=True)
    data_dir = ROOT / "data" / domain
    for m in milestones:
        src = m.get("image_file") or (m.get("reference_images") or [None])[0]
        if src and (data_dir / src).exists():
            shutil.copy(data_dir / src, photos / f"{m['id']}{Path(src).suffix}")
    message = (SYSTEM + "\n\n---\n\n" + build_user_message(domain, milestones, trends)
               + PASTE_FORMAT.format(slots=", ".join(f'"{s}"' for s in SLOT_IDS),
                                     photo_note=PHOTO_NOTES.get(domain, ""),
                                     example=next(iter(sorted(p.name for p in photos.iterdir())), "none"),
                                     house=HOUSE_STYLE.strip(), refnote=REF_NOTE))
    (out / "1_paste_into_claude.md").write_text(message, encoding="utf-8")
    n = len(list(photos.iterdir()))
    print(f"Written {out / '1_paste_into_claude.md'}  (~{len(message) // 4:,} tokens)")
    print(f"        {photos}  ({n} photos)")


def import_reply(domain, reply_path, milestones, trends):
    """Check Claude's pasted reply and save it as exhibits.json."""
    text = Path(reply_path).read_text(encoding="utf-8")
    block = re.search(r"```json\s*(.*?)```", text, re.S)
    exhibits = json.loads(block.group(1) if block else text)["exhibits"]
    problems, warnings = check(exhibits, milestones)
    result = finish(domain, exhibits, trends, problems, warnings)
    path = ROOT / "data" / domain / "exhibits.json"
    path.write_text(json.dumps(result, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"Saved {path}")
    for e in result:
        notes = e["problems"] + e["warnings"]
        print(f"  {e['year']} {e['scenario']:8} {e['title_en']}" + ("  ⚠ " + "; ".join(notes) if notes else "  ok"))


# ---------------------------------------------------------------- main

def finish(domain, exhibits, trends, problems, warnings):
    slots = {s["slot_id"]: s for s in SLOTS}
    out = []
    for e in exhibits:
        s = slots[e["slot_id"]]
        nums = slot_numbers(trends, s)
        out.append({
            "id": f"{domain[:3]}-{e['slot_id']}",
            "domain": domain,
            "year": s["year"],
            "scenario": s["scenario"],
            **{k: e[k] for k in ("title_fr", "title_en", "story_fr", "story_en", "based_on",
                                 "evolved_from_designs", "breakthroughs_needed", "limits",
                                 "confidence", "alt_text_fr", "alt_text_en")},
            "projected": [{k: n[k] for k in ("metric", "value", "unit", "range")} for n in nums],
            "scene": e["scene"],
            "image_prompt": HOUSE_STYLE + e["scene"],
            "label": "Memory of the future",
            "status": "needs_human" if e["slot_id"] in problems or "_all" in problems else "to_check",
            "problems": problems.get(e["slot_id"], []) + problems.get("_all", []),
            "warnings": warnings.get(e["slot_id"], []),
        })
    return out


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    if "--import" in sys.argv:
        args = args[:1]
    if len(args) != 1:
        print(__doc__)
        sys.exit(1)
    domain = args[0]
    milestones, trends = load(domain)
    if "--export" in sys.argv:
        return export(domain, milestones, trends)
    if "--import" in sys.argv:
        return import_reply(domain, sys.argv[sys.argv.index("--import") + 1], milestones, trends)
    user_message = build_user_message(domain, milestones, trends)
    data_dir = ROOT / "data" / domain

    if "--dry-run" in sys.argv:
        preview = data_dir / "forecast_prompt_preview.md"
        preview.write_text(f"# SYSTEM\n\n{SYSTEM}\n\n# USER\n\n{user_message}\n", encoding="utf-8")
        print(f"Dry run: prompt written to {preview}")
        print(f"  about {len(SYSTEM + user_message) // 4:,} tokens of input")
        return

    print(f"[{domain}] asking {MODEL} for {len(SLOTS)} exhibits")
    exhibits = call_claude(user_message)
    problems, warnings = check(exhibits, milestones)
    if problems:
        print(f"    {len(problems)} exhibit(s) failed checks, sending them back once")
        retry = (user_message + "\n\nYour previous answer is below. Fix only these problems and return "
                 "all five exhibits again:\n" + json.dumps(problems, ensure_ascii=False, indent=1)
                 + "\n\n<previous_answer>\n" + json.dumps({"exhibits": exhibits}, ensure_ascii=False)
                 + "\n</previous_answer>")
        exhibits = call_claude(retry)
        problems, warnings = check(exhibits, milestones)

    result = finish(domain, exhibits, trends, problems, warnings)
    (data_dir / "exhibits.json").write_text(json.dumps(result, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"\nSaved {data_dir / 'exhibits.json'}")
    for e in result:
        notes = e["problems"] + e["warnings"]
        flag = "  ⚠ " + "; ".join(notes) if notes else ""
        print(f"  {e['year']} {e['scenario']:8} {e['title_en']}{flag}")


if __name__ == "__main__":
    main()
