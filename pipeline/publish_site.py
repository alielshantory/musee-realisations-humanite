"""Convert one domain's pipeline data into the website's format, check it, and copy its media.

Reads   data/<domain>/milestones.json, series.json, trends.json, exhibits.json (optional)
        data/<domain>/images/...                 licensed milestone photos
        handoff/<domain>/<slot>.png|jpg|webp     2D exhibit pictures (e.g. 2030-likely.png)
        handoff/<domain>/<slot>.glb              3D exhibit models (optional)
Writes  site/src/data/domains/<domain>/milestones.json, series.json, exhibits.json
        site/public/images/domains/<domain>/milestones/<id>.webp
        site/public/images/domains/<domain>/exhibits/<id>.webp
        site/public/models/<exhibit id>.glb

The format is described in .claude/skills/nuit-museum-engine/references/data-contract.md.

Errors stop the publish (nothing is written). Warnings are printed and the site shows a
placeholder or falls back to English. --strict turns warnings into errors (use it before
the final demo).

Usage:
  python pipeline/publish_site.py robotics [--strict] [--check-only]
  python pipeline/publish_site.py --all [--strict] [--check-only]
"""

import json
import re
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = ROOT / "site"
SLOTS = ["2030-likely", "2036-likely", "2046-likely", "2046-hopeful", "2046-worst"]
PREFIX = "MUSEUM ARCHIVE HOUSE STYLE: "
MIN_MILESTONES, MAX_MILESTONES, MIN_POINTS = 8, 20, 8


def site_id(domain, old_id):
    """rob-2008-ur5 -> robotics_2008_ur5 (domain name + year + slug, underscores)."""
    rest = old_id.split("-", 1)[1] if re.match(r"^[a-z]+-\d{4}-", old_id) else old_id
    return f"{domain}_{re.sub(r'[^a-z0-9]+', '_', rest.lower()).strip('_')}"


def words(text):
    return len(re.findall(r"\b[\w'’-]+\b", text or ""))


def to_webp(src, dst, max_width=1600):
    from PIL import Image
    dst.parent.mkdir(parents=True, exist_ok=True)
    with Image.open(src) as im:
        if im.mode in ("RGBA", "LA", "P"):
            # Transparent logos (often black) vanish on the dark museum: put them on a light card
            im = im.convert("RGBA")
            card = Image.new("RGBA", im.size, (242, 242, 240, 255))
            card.alpha_composite(im)
            im = card.convert("RGB")
        else:
            im = im.convert("RGB")
        if im.width > max_width:
            im = im.resize((max_width, round(im.height * max_width / im.width)))
        im.save(dst, "WEBP", quality=82, method=6)


def publish(domain, strict=False, check_only=False):
    data = ROOT / "data" / domain
    handoff = ROOT / "handoff" / domain
    errors, warnings, copies = [], [], []
    load = lambda name: json.loads((data / name).read_text(encoding="utf-8")) if (data / name).exists() else None

    milestones_in = load("milestones.json") or []
    trends = load("trends.json") or []
    raw_series = load("series.json") or []
    exhibits_in = load("exhibits.json")

    # ------------------------------------------------------------ milestones
    ids = {m["id"]: site_id(domain, m["id"]) for m in milestones_in}
    if len(set(ids.values())) != len(ids):
        errors.append("two milestones get the same site id")
    if not MIN_MILESTONES <= len(milestones_in) <= MAX_MILESTONES:
        errors.append(f"{len(milestones_in)} milestones (need {MIN_MILESTONES}-{MAX_MILESTONES})")
    milestones = []
    for m in sorted(milestones_in, key=lambda x: (x["year"], x["id"])):
        sid = ids[m["id"]]
        img = None
        if m.get("image_file"):
            if "reference_only" in m["image_file"]:
                errors.append(f"{sid}: image_file points at a reference-only (unlicensed) photo")
            elif not (m.get("image_license") and m.get("image_credit")):
                errors.append(f"{sid}: photo has no licence or credit, so it can't be shown")
            elif not (data / m["image_file"]).exists():
                warnings.append(f"{sid}: photo file missing ({m['image_file']})")
            else:
                img = f"/images/domains/{domain}/milestones/{sid}.webp"
                copies.append((data / m["image_file"], SITE / "public" / img.lstrip("/")))
        elif m.get("temp_photo") and (data / m["temp_photo"]).exists():
            # TEMPORARY, asked for by the team: a photo whose licence we have not checked.
            # Remove "temp_photo" from the milestone (or add a licensed photo) before going public.
            img = f"/images/domains/{domain}/milestones/{sid}.webp"
            copies.append((data / m["temp_photo"], SITE / "public" / img.lstrip("/")))
            m = {**m, "image_credit": "Photo d'illustration", "image_license": "licence non vérifiée (temporaire)"}
            warnings.append(f"{sid}: TEMPORARY unlicensed photo ({m['temp_photo']}): replace before the site goes public")
        if m.get("status") != "verified":
            warnings.append(f"{sid}: not verified yet (no 'Verified archive' badge)")
        out = {
            "id": sid, "domain": domain, "year": m["year"], "name": m["name"], "maker": m.get("maker", ""),
            "theme": m.get("theme", ""), "what_it_does": m.get("what_it_does", ""),
            "key_tech": m.get("key_tech", []), "metrics": m.get("metrics", []), "limits": m.get("limits", []),
            "impact": m.get("impact", ""), "source": m.get("source", ""),
            "visual_description": m.get("visual_description", ""),
            "status": "verified" if m.get("status") == "verified" else "to_check",
            "image": img,
            "image_credit": m.get("image_credit") if img else None,
            "image_license": m.get("image_license") if img else None,
            "image_page": m.get("image_page") if img else None,
            "image_caption": m.get("image_caption"),
            "image_note": m.get("image_note"),
        }
        for k in ("name_fr", "what_it_does_fr", "impact_fr", "theme_fr",
                  "data_point", "data_point_fr", "memory_note", "memory_note_fr", "text_source"):
            if m.get(k):
                out[k] = m[k]
        milestones.append(out)

    # ------------------------------------------------------------ series (past points + projection)
    series = []
    for t in trends:
        raw = next((s for s in raw_series if s["metric"] == t["metric"] and s.get("entity") == t.get("entity")), None)
        if not raw:
            errors.append(f"series '{t['metric']}' is in trends.json but not in series.json")
            continue
        est = t.get("estimated_years", {})
        points = []
        for p in raw["points"]:
            if p["year"] in t.get("left_out_years", []) or p["value"] <= 0:
                continue
            pt = {"year": p["year"], "value": p["value"], "source": p.get("source", "")}
            if str(p["year"]) in est:
                pt.update(value=est[str(p["year"])]["full_year_estimate"], estimated=True,
                          note=f"full-year estimate from {est[str(p['year'])]['counted']:,} counted up to {est[str(p['year'])]['as_of']}")
            points.append(pt)
        if len(points) < MIN_POINTS:
            errors.append(f"series '{t['metric']}' has {len(points)} points (need {MIN_POINTS}+)")
        if not t.get("curve"):
            errors.append(f"series '{t['metric']}' has no yearly curve: rerun pipeline/trends.py {domain}")
        series.append({
            "domain": domain, "metric": t["metric"],
            "label_en": t["label"], "label_fr": t.get("label_fr") or t["label"],
            "unit": t["unit"], "unit_fr": t.get("unit_fr") or t["unit"],
            "better_when": t.get("better_when", "higher"),
            "points": points,
            "projection": {
                "method": t.get("method", "pipeline/trends.py"),
                "models": {n: m["assumption"] for n, m in t["models"].items()},
                "targets": {y: {"likely": p["likely"], "range": p["range"]} for y, p in t["projections"].items()},
                "curve": t.get("curve", []),
            },
            "chart_image": f"/images/domains/{domain}/charts/{Path(t['chart']).stem}.webp" if t.get("chart") else None,
        })
        if t.get("chart") and (data / t["chart"]).exists():
            copies.append((data / t["chart"], SITE / "public" / "images" / "domains" / domain / "charts" / f"{Path(t['chart']).stem}.webp"))
        if not t.get("label_fr"):
            warnings.append(f"series '{t['metric']}': no French label (add it to LABELS_FR in pipeline/trends.py)")

    # ------------------------------------------------------------ exhibits
    exhibits = []
    if exhibits_in is None:
        warnings.append("no exhibits.json yet: the room shows 5 'coming soon' vitrines")
    else:
        # A story room (teammate imports): future exhibits at any year, told as stories, no forecast numbers
        story = any(e.get("kind") == "story" for e in exhibits_in)
        if not story and [e["id"].split("-", 1)[1] for e in exhibits_in] != SLOTS:
            errors.append(f"exhibits must be the 5 slots in order: {SLOTS}")
        for e in exhibits_in:
            slot = f"{e['year']}-{e['scenario']}"
            eid = f"{domain}_{e['year']}_{e['slug']}" if story else f"{domain}_{e['year']}_{e['scenario']}"
            based = []
            for b in e.get("based_on", []):
                if b in ids:
                    based.append(ids[b])
                else:
                    errors.append(f"{eid}: based_on has unknown milestone '{b}'")
            if len(based) < (1 if story else 2):
                errors.append(f"{eid}: based_on needs {1 if story else 2}+ milestones")
            for lang in ("fr", "en"):
                if not e.get(f"story_{lang}"):
                    warnings.append(f"{eid}: no {lang.upper()} story (site falls back to the other language)")
                elif not story and not 80 <= words(e[f"story_{lang}"]) <= 120:
                    warnings.append(f"{eid}: story_{lang} has {words(e[f'story_{lang}'])} words (need 80-120)")
                alt = e.get(f"alt_text_{lang}", "")
                if alt and len(alt) >= 150:
                    warnings.append(f"{eid}: alt_text_{lang} is {len(alt)} characters (need under 150)")
            # projected numbers must be exactly the trend script's numbers
            for pr in e.get("projected", []):
                t = next((x for x in trends if x["metric"] == pr["metric"]), None)
                if not t:
                    errors.append(f"{eid}: projected metric '{pr['metric']}' not in trends.json")
                    continue
                rng = t["projections"][str(e["year"])]["range"]
                allowed = {t["projections"][str(e["year"])]["likely"], rng[0], rng[1]}
                if pr["value"] not in allowed:
                    errors.append(f"{eid}: projected {pr['metric']} = {pr['value']} doesn't match trends.json; rerun forecast.py --import")
            img = model = None
            pic = next((handoff / f"{slot}{ext}" for ext in (".png", ".jpg", ".jpeg", ".webp") if (handoff / f"{slot}{ext}").exists()), None)
            if story:
                pic = data / e["image_file"] if e.get("image_file") and (data / e["image_file"]).exists() else None
            if pic:
                img = f"/images/domains/{domain}/exhibits/{eid}.webp"
                copies.append((pic, SITE / "public" / img.lstrip("/")))
            else:
                warnings.append(f"{eid}: no picture yet" + ("" if story else f" (put {slot}.png in handoff/{domain}/)"))
            if (handoff / f"{slot}.glb").exists():
                model = f"/models/{eid}.glb"
                copies.append((handoff / f"{slot}.glb", SITE / "public" / model.lstrip("/")))
            prompt = e.get("image_prompt", "")
            if prompt and not prompt.startswith(PREFIX):
                prompt = PREFIX + prompt
            if e.get("status") == "needs_human":
                warnings.append(f"{eid}: flagged for a human check: {'; '.join(e.get('problems', []))}")
            exhibits.append({
                "id": eid, "domain": domain, "year": e["year"], "scenario": e["scenario"],
                "title_fr": e.get("title_fr", ""), "title_en": e.get("title_en", ""),
                "story_fr": e.get("story_fr", ""), "story_en": e.get("story_en", ""),
                "projected": [{**pr, "year": e["year"], "method": "pipeline/trends.py"} for pr in e.get("projected", [])],
                "based_on": based,
                "evolved_from_designs": e.get("evolved_from_designs", ""),
                "breakthroughs_needed": e.get("breakthroughs_needed", []),
                "limits": e.get("limits", []),
                "confidence": e.get("confidence", "low"),
                "alt_text_fr": e.get("alt_text_fr", ""), "alt_text_en": e.get("alt_text_en", ""),
                "scene": e.get("scene", ""),
                "image": img, "model": model,
                "image_prompt": prompt,
                "image_credit": e.get("image_credit") or ("AI-generated image from a prompt written with Claude" if img else None),
                "label": "Memory of the future",
                "kind": "story" if story else "forecast",
                **{k: e[k] for k in ("data_point", "data_point_fr", "memory_note", "memory_note_fr", "inspiration", "music_prompt") if e.get(k)},
            })

    # ------------------------------------------------------------ report and write
    if strict:
        errors, warnings = errors + warnings, []
    print(f"\n[{domain}] {len(milestones)} milestones, {len(series)} series, {len(exhibits)} exhibits, {len(copies)} media files")
    for w in warnings:
        print(f"  warning: {w}")
    for e in errors:
        print(f"  ERROR:   {e}")
    if errors:
        print(f"  -> not published ({len(errors)} error(s))")
        return False
    if check_only:
        print("  -> checks passed (nothing written, --check-only)")
        return True

    out = SITE / "src" / "data" / "domains" / domain
    out.mkdir(parents=True, exist_ok=True)
    for name, obj in (("milestones", milestones), ("series", series), ("exhibits", exhibits)):
        (out / f"{name}.json").write_text(json.dumps(obj, indent=2, ensure_ascii=False), encoding="utf-8")
    media = SITE / "public" / "images" / "domains" / domain
    if media.exists():
        shutil.rmtree(media)  # so removed photos disappear from the site too
    for src, dst in copies:
        if dst.suffix == ".webp":
            to_webp(src, dst)
        else:
            dst.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy(src, dst)
    print(f"  -> published to {out.relative_to(ROOT)} and site/public/")
    return True


def main():
    strict, check_only = "--strict" in sys.argv, "--check-only" in sys.argv
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    if "--all" in sys.argv:
        args = sorted(p.name for p in (ROOT / "data").iterdir() if (p / "milestones.json").exists())
    if not args:
        print(__doc__)
        sys.exit(1)
    ok = [publish(d, strict, check_only) for d in args]
    sys.exit(0 if all(ok) else 1)


if __name__ == "__main__":
    main()
