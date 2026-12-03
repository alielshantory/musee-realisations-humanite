"""Bring teammates' work into the shared data format (data/<domain>/), ready for publish_site.py.

Two sources are supported:

  aerospace, cinema   "team-inbox/aerospace-cinema/<topic>-2006-2026.json" (real milestones)
                      and "<topic>-2027-2046.json" (future exhibits written as stories, with
                      AI pictures in public/images/). These become a *story room*: milestones +
                      exhibits of kind "story" at any year, no data series.

  mobility, music     "team-inbox/mobility-music/scripts/sujets.ts" (30 real subjects). Summaries come
                      from Wikipedia (FR and EN, CC BY-SA, linked as the source) and each photo
                      is the article's Commons image, with its licence checked.

Photos: only Commons files go in (credit and licence recorded by fetch_images.py). Teammates'
own photo files have no licence information, so they are copied to data/<domain>/reference_only/
for the record and never shown in the museum.

Usage:
  python pipeline/import_team.py aerospace cinema mobility music
  then: python pipeline/fetch_images.py data/<domain>/milestones.json
        python pipeline/publish_site.py <domain>
"""

import json
import re
import shutil
import subprocess
import sys
import time
import urllib.parse
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from fetch_images import fetch, wikipedia_lead_image  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
TEAM_AC = ROOT / "team-inbox" / "aerospace-cinema"   # as sent by the aerospace & cinema teammate
TEAM_MM = ROOT / "team-inbox" / "mobility-music"     # as sent by the mobility & music teammate

# English Wikipedia article whose Commons photo illustrates each real milestone.
# A caption is added when the photo shows the technique rather than the event itself.
AC_ARTICLES = {
    "aero-2007-democratized-orbital-hardware": ("CubeSat", None),
    "aero-2008-closed-loop-life-support": ("ISS ECLSS", None),
    "aero-2015-reusable-orbital-rockets": ("Falcon 9 flight 20", None),
    "aero-2020-commercial-human-spaceflight": ("Crew Dragon Demo-2", None),
    "aero-2021-ingenuity-mars-flight": ("Ingenuity (helicopter)", None),
    "aero-2022-james-webb-cosmic-vision": ("James Webb Space Telescope", None),
    "aero-2022-humanity-hits-asteroid": ("Double Asteroid Redirection Test", None),
    "aero-2026-artemis-human-lunar-return": ("Artemis II", None),
    "aero-2026-roman-cosmic-cartography": ("Nancy Grace Roman Space Telescope", None),
    "cinema-2009-avatar-virtual-worldbuilding": ("Motion capture", "The technique: performance capture"),
    "cinema-2010-digital-cinema-revolution": ("Red Digital Cinema", None),
    "cinema-2012-spatial-three-dimensional-sound": ("Dolby Atmos", None),
    "cinema-2017-virtual-reality-storytelling": ("Virtual reality headset", "The technique: a VR headset"),
    "cinema-2019-real-time-virtual-production": ("StageCraft", None),
    "cinema-2020-global-digital-post-production": ("DaVinci Resolve", None),
    "cinema-2023-spiderverse-visual-revolution": (None, None),   # film stills are not free
    "cinema-2024-ai-assisted-previsualization": (None, None),
    "cinema-2023-barbenheimer-cultural-phenomenon": ("Barbenheimer", None),
}
COMMONS_LINKS = {  # the teammate's own Commons links, used as they are
    "aero-2007-democratized-orbital-hardware": "https://commons.wikimedia.org/wiki/File:CubeSats_launched_by_ISS_Expedition_33.jpg",
    "cinema-2010-digital-cinema-revolution": "https://commons.wikimedia.org/wiki/File:Red_One_MX.jpg",
    "cinema-2020-global-digital-post-production": "https://commons.wikimedia.org/wiki/File:Da_Vinci_Impresario.jpg",
}
NO_PHOTO_NOTE = "No freely licensed photo found; the teammate's picture is kept as reference only."


def slug_of(old_id):
    return old_id.split("-", 2)[2] if re.match(r"^[a-z]+-\d{4}-", old_id) else old_id


def import_story_room(topic, domain):
    past = json.loads((TEAM_AC / f"{topic}-2006-2026.json").read_text(encoding="utf-8"))
    future = json.loads((TEAM_AC / f"{topic}-2027-2046.json").read_text(encoding="utf-8"))
    out = ROOT / "data" / domain
    (out / "reference_only").mkdir(parents=True, exist_ok=True)
    (out / "exhibit_images").mkdir(exist_ok=True)
    pics = {p.stem: p for p in (TEAM_AC / "public" / "images").iterdir()}

    milestones = []
    for m in past:
        article, caption = AC_ARTICLES.get(m["id"], (None, None))
        link = COMMONS_LINKS.get(m["id"])
        if not link and article:
            try:
                link = wikipedia_lead_image("https://en.wikipedia.org/wiki/" + urllib.parse.quote(article.replace(" ", "_")))
            except Exception as exc:
                print(f"  {m['id']}: lead image lookup failed ({exc})")
            time.sleep(0.5)
        if m["id"] in pics:  # the teammate's own picture: no licence info, so reference only
            shutil.copy(pics[m["id"]], out / "reference_only" / pics[m["id"]].name)
        milestones.append({
            "id": m["id"], "domain": domain, "year": m["year"],
            "name": m["title"], "maker": "", "theme": m.get("topic", ""),
            "what_it_does": m["summary"], "key_tech": [], "metrics": [], "limits": [],
            "impact": m["impact"], "source": m.get("link") or (f"https://en.wikipedia.org/wiki/{article.replace(' ', '_')}" if article else ""),
            "data_point": m.get("dataPoint", ""), "memory_note": m.get("memoryNote", ""),
            "visual_description": "", "status": "to_check",
            **({"image_url": link} if link else {"image_note": NO_PHOTO_NOTE}),
            **({"image_caption": caption} if caption and link else {}),
        })

    exhibits = []
    for e in future:
        pic = pics.get(e["id"])
        if pic:  # AI pictures the teammate generated for the future exhibits
            shutil.copy(pic, out / "exhibit_images" / pic.name)
        exhibits.append({
            "id": e["id"], "kind": "story", "domain": domain, "year": e["year"], "scenario": "likely",
            "slug": slug_of(e["id"]),
            "title_en": e["title"], "title_fr": "",
            "story_en": e["summary"], "story_fr": "",
            "data_point": e.get("dataPoint", ""), "memory_note": e.get("memoryNote", ""),
            "inspiration": e.get("sciFiInspiration", ""),
            "based_on": e.get("inspiredBy", []),
            "limits": [e["impact"]] if e.get("impact") else [],
            "breakthroughs_needed": [], "projected": [], "confidence": "low",
            "image_file": f"exhibit_images/{pic.name}" if pic else None,
            "image_credit": "AI-generated image (team prompt: milestone-image-generator-prompt.md)" if pic else None,
            "alt_text_en": f"Imagined scene from {e['year']}: {e['title']}", "alt_text_fr": "",
        })

    (out / "milestones.json").write_text(json.dumps(milestones, indent=2, ensure_ascii=False), encoding="utf-8")
    (out / "exhibits.json").write_text(json.dumps(exhibits, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"[{domain}] {len(milestones)} milestones ({sum('image_url' in m for m in milestones)} with a Commons photo link), {len(exhibits)} story exhibits")


# ----------------------------------------------------------------- mobility and music

def load_sujets():
    src = (TEAM_MM / "scripts" / "sujets.ts").read_text(encoding="utf-8")
    body = src[src.index("export const SUJETS"):]
    body = body[body.index("["): body.rindex("];") + 1]
    js = f"process.stdout.write(JSON.stringify({body}))"
    return json.loads(subprocess.run(["node", "-e", js], capture_output=True, text=True, encoding="utf-8", check=True).stdout)


def wiki_summary(lang, title):
    url = f"https://{lang}.wikipedia.org/api/rest_v1/page/summary/{urllib.parse.quote(title.replace(' ', '_'), safe='')}"
    try:
        d = json.loads(fetch(url, retries=2))
    except Exception:
        return None
    return None if d.get("type") == "disambiguation" else d


def en_title(fr_title):
    q = {"action": "query", "format": "json", "prop": "langlinks", "lllang": "en", "titles": fr_title, "redirects": 1}
    d = json.loads(fetch("https://fr.wikipedia.org/w/api.php?" + urllib.parse.urlencode(q)))
    page = next(iter(d["query"]["pages"].values()))
    links = page.get("langlinks") or []
    return links[0]["*"] if links else None


def first_sentences(text, n=3):
    parts = re.split(r"(?<=[.!?])\s+", (text or "").strip())
    return " ".join(parts[:n])


def commons_link_from_summary(s):
    src = (s or {}).get("originalimage", {}).get("source") or (s or {}).get("thumbnail", {}).get("source")
    src = src.split("?")[0] if src else src  # drop the tracking query string
    if not src or "/commons/" not in src:
        return None  # not on Commons: not free to reuse
    name = urllib.parse.unquote(src.split("/")[-1])
    if "/thumb/" in src:  # .../thumb/a/ab/File.jpg/640px-File.jpg
        name = urllib.parse.unquote(src.split("/")[-2])
    return "https://commons.wikimedia.org/wiki/File:" + urllib.parse.quote(name.replace(" ", "_"))


def import_wiki_room(aile, domain):
    out = ROOT / "data" / domain
    (out / "reference_only").mkdir(parents=True, exist_ok=True)
    pics = {p.stem: p for p in (TEAM_MM / "public" / "images" / "musee").iterdir()}
    milestones = []
    # Titles that moved since the teammate's list was written
    fixes = {"autolib": ["Autolib' (Paris)"], "supercharger": ["en:Tesla Supercharger"]}
    for s in [x for x in load_sujets() if x["aile"] == aile]:
        s["wiki"] = fixes.get(s["id"], []) + s["wiki"]
        fr = None
        for t in s["wiki"]:
            lang, title = ("en", t[3:]) if t.startswith("en:") else ("fr", t)
            got = wiki_summary(lang, title)
            if got and (not s.get("exige") or s["exige"].lower() in got.get("title", "").lower()):
                fr = (lang, got)
                break
            time.sleep(0.3)
        lang, summ = fr if fr else ("fr", None)
        en = summ if lang == "en" else None
        if summ and lang == "fr":
            t_en = en_title(summ["title"])
            en = wiki_summary("en", t_en) if t_en else None
        if s["id"] in pics:
            shutil.copy(pics[s["id"]], out / "reference_only" / pics[s["id"]].name)
        link = commons_link_from_summary(summ)
        fr_text = s.get("resume") or (first_sentences(summ.get("extract")) if summ and lang == "fr" else "")
        page = (summ or {}).get("content_urls", {}).get("desktop", {}).get("page", "")
        milestones.append({
            "id": f"{domain[:3]}-{s['annee']}-{s['id']}", "domain": domain, "year": s["annee"],
            "name": (en or {}).get("title") or s["titre"], "name_fr": s["titre"],
            "maker": "", "theme": "",
            "what_it_does": first_sentences((en or {}).get("extract")) if en else "",
            "what_it_does_fr": fr_text,
            "key_tech": [], "metrics": [], "limits": [], "impact": "",
            "source": page, "text_source": "Wikipedia (CC BY-SA 4.0)",
            "visual_description": "", "status": "to_check",
            **({"image_url": link} if link else {"image_note": NO_PHOTO_NOTE}),
        })
        print(f"  {s['id']}: {'FR' if fr_text else '--'} {'EN' if en else '--'} {'photo' if link else 'no photo'}")
        time.sleep(0.5)
    (out / "milestones.json").write_text(json.dumps(milestones, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"[{domain}] {len(milestones)} milestones ({sum('image_url' in m for m in milestones)} with a Commons photo link)")


TEAM_DATA = ROOT / "team-inbox" / "musee-donnees"           # musee-donnees.zip: inventions.json (50 inventions)
TEAM_MOB_PICS = ROOT / "team-inbox" / "mobility-future-images"  # mobilite_exposition_images.zip: AI pictures


def import_inventions(aile, domain):
    """The 20 future inventions (2027-2046) from the teammate's inventions.json, as story exhibits."""
    inv = json.loads((TEAM_DATA / "donnees" / "inventions.json").read_text(encoding="utf-8"))
    out = ROOT / "data" / domain
    (out / "exhibit_images").mkdir(parents=True, exist_ok=True)
    ms_ids = [m["id"] for m in json.loads((out / "milestones.json").read_text(encoding="utf-8"))]
    pics = {p.stem: p for p in TEAM_MOB_PICS.glob("*.png")} if TEAM_MOB_PICS.exists() else {}
    exhibits = []
    for i in [x for x in inv if not x["reel"] and x["aile"] == aile]:
        pic = pics.get(i["id"])
        if pic:
            shutil.copy(pic, out / "exhibit_images" / pic.name)
        based = [m for m in ms_ids if m.endswith("-" + (i.get("inspire_par") or "~"))]
        exhibits.append({
            "id": i["id"], "kind": "story", "domain": domain, "year": i["annee"], "scenario": "likely",
            "slug": i["id"],
            "title_fr": i["titre"], "title_en": "",
            "story_fr": i["resume"], "story_en": "",
            "based_on": based, "limits": [], "breakthroughs_needed": [], "projected": [], "confidence": "low",
            "music_prompt": i.get("prompt_musique", ""),
            "image_prompt": i.get("prompt_image", ""),
            "image_file": f"exhibit_images/{pic.name}" if pic else None,
            "image_credit": "Image générée par IA (prompt de l'équipe)" if pic else None,
            "alt_text_fr": f"Objet imaginé de {i['annee']} : {i['titre']}", "alt_text_en": "",
        })
    (out / "exhibits.json").write_text(json.dumps(exhibits, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"[{domain}] {len(exhibits)} future inventions ({sum(bool(e['image_file']) for e in exhibits)} with a picture)")


SOURCES = {
    "aerospace": lambda: import_story_room("aerospace", "aerospace"),
    "cinema": lambda: import_story_room("cinema", "cinema"),
    "mobility": lambda: import_wiki_room("mobilite", "mobility"),
    "music": lambda: import_wiki_room("musique", "music"),
    "mobility-future": lambda: import_inventions("mobilite", "mobility"),
    "music-future": lambda: import_inventions("musique", "music"),
}

if __name__ == "__main__":
    todo = [a for a in sys.argv[1:] if a in SOURCES]
    if not todo:
        print(__doc__)
        sys.exit(1)
    for d in todo:
        SOURCES[d]()
