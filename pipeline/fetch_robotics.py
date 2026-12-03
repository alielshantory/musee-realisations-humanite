"""Pull robotics data (2006-2026) for the museum pipeline.

Sources:
  1. Our World in Data (IFR figures via Stanford AI Index): yearly robot numbers
  2. arXiv API: robotics research papers (cs.RO) per year
  3. Wikidata SPARQL: robots created 2006-2026, as raw milestone candidates

Output (in data/robotics/):
  series.json            yearly series, in the agreed input format
  milestones_raw.json    milestone candidates, all with status "to_check"
  owid_*.csv             untouched copies of the OWID downloads

Uses only the Python standard library. Run from anywhere:
  python pipeline/fetch_robotics.py
"""

import csv
import functools
import io
import json
import time
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

print = functools.partial(print, flush=True)  # show progress live

YEAR_FROM, YEAR_TO = 2006, 2026
OUT_DIR = Path(__file__).resolve().parent.parent / "data" / "robotics"
USER_AGENT = "museum-hackathon-data-script/1.0 (educational, non-commercial)"

# OWID charts to download: (chart slug, metric name, unit, entities to keep or None for all)
OWID_CHARTS = [
    ("annual-industrial-robots-installed",
     "industrial robots installed per year", "robots",
     ["World", "China", "Japan", "United States", "South Korea", "Germany", "France"]),
    ("annual-professional-service-robots-installed-by-area",
     "professional service robots installed per year", "robots", None),
    ("industrial-robots-in-operation-per-1000-employees",
     "industrial robots in operation per 1,000 employees", "robots per 1,000 employees",
     ["World", "China", "Japan", "United States", "South Korea", "Germany", "France"]),
]

# Figures checked by hand, added only if OWID does not already have that year.
MANUAL_POINTS = {
    ("industrial robots installed per year", "World"): [
        {"year": 2024, "value": 542076,
         "source": "https://ifr.org/img/worldrobotics/Executive_Summary_WR_2025_Industrial_Robots.pdf"},
    ],
}


def fetch(url, accept="*/*", retries=3, timeout=30):
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT, "Accept": accept})
    for attempt in range(1, retries + 1):
        try:
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                return resp.read().decode("utf-8")
        except Exception as exc:
            if attempt == retries:
                raise
            print(f"    retry {attempt} after error: {exc}")
            time.sleep(5 * attempt)


# ---------------------------------------------------------------- 1. OWID

def pull_owid():
    series = []
    for slug, metric, unit, keep in OWID_CHARTS:
        url = (f"https://ourworldindata.org/grapher/{slug}.csv"
               "?v=1&csvType=full&useColumnShortNames=true")
        print(f"[OWID] {slug}")
        try:
            text = fetch(url, accept="text/csv")
        except Exception as exc:
            print(f"    FAILED: {exc}")
            continue
        (OUT_DIR / f"owid_{slug}.csv").write_text(text, encoding="utf-8")

        rows = list(csv.DictReader(io.StringIO(text)))
        if not rows:
            print("    empty file")
            continue
        # Column names vary in case ("Entity" or "entity") with short names on.
        cols = {c.lower(): c for c in rows[0]}
        entity_col, year_col = cols["entity"], cols["year"]
        value_cols = [c for c in rows[0] if c.lower() not in ("entity", "code", "year")]
        value_col = value_cols[0]  # these charts have a single indicator

        by_entity = {}
        for r in rows:
            try:
                year, value = int(r[year_col]), float(r[value_col])
            except (ValueError, TypeError):
                continue
            if not (YEAR_FROM <= year <= YEAR_TO):
                continue
            if value.is_integer():
                value = int(value)
            by_entity.setdefault(r[entity_col], []).append({"year": year, "value": value})

        chart_url = f"https://ourworldindata.org/grapher/{slug}"
        for entity, points in sorted(by_entity.items()):
            if keep and entity not in keep:
                continue
            for p in points:
                p["source"] = chart_url
            have = {p["year"] for p in points}
            for mp in MANUAL_POINTS.get((metric, entity), []):
                if mp["year"] not in have:
                    points.append(dict(mp))
            points.sort(key=lambda p: p["year"])
            series.append({
                "domain": "robotics",
                "metric": metric,
                "entity": entity,
                "unit": unit,
                "better_when": "higher",
                "points": points,
            })
        print(f"    {len(by_entity)} entities, years "
              f"{min(p['year'] for v in by_entity.values() for p in v)}-"
              f"{max(p['year'] for v in by_entity.values() for p in v)}"
              if by_entity else "    no points in range")
    return series


# ---------------------------------------------------------------- 2. arXiv

def pull_arxiv():
    print("[arXiv] robotics papers (cs.RO) per year, ~3 s per year")
    ns = {"os": "http://a9.com/-/spec/opensearch/1.1/"}
    points = []
    last_year = min(YEAR_TO, time.localtime().tm_year)
    for year in range(YEAR_FROM, last_year + 1):
        query = f"cat:cs.RO AND submittedDate:[{year}01010000 TO {year}12312359]"
        # Needs https, and max_results must be at least 1 (0 returns an error).
        url = ("https://export.arxiv.org/api/query?search_query="
               + urllib.parse.quote(query) + "&max_results=1")
        try:
            root = ET.fromstring(fetch(url, accept="application/atom+xml"))
            total = int(root.find("os:totalResults", ns).text)
            points.append({"year": year, "value": total,
                           "source": "https://arxiv.org/list/cs.RO"})
            print(f"    {year}: {total}")
        except Exception as exc:
            print(f"    {year}: FAILED ({exc})")
        time.sleep(3)  # arXiv asks for one request every 3 seconds
    note = None
    if last_year == time.localtime().tm_year:
        note = f"{last_year} is incomplete (pulled {time.strftime('%Y-%m-%d')})"
    return {
        "domain": "robotics",
        "metric": "robotics research papers on arXiv per year",
        "entity": "World",
        "unit": "papers",
        "better_when": "higher",
        "note": note,
        "points": points,
    }


# ---------------------------------------------------------------- 3. Wikidata

WIKIDATA_QUERY = f"""
SELECT ?robot ?robotLabel ?robotDescription ?date ?makerLabel ?countryLabel ?image ?article WHERE {{
  ?robot wdt:P31/wdt:P279* wd:Q11012;
         wdt:P571 ?date.
  FILTER(YEAR(?date) >= {YEAR_FROM} && YEAR(?date) <= {YEAR_TO})
  OPTIONAL {{ ?robot wdt:P176 ?maker. }}
  OPTIONAL {{ ?robot wdt:P495 ?country. }}
  OPTIONAL {{ ?robot wdt:P18 ?image. }}
  OPTIONAL {{ ?article schema:about ?robot;
                       schema:isPartOf <https://en.wikipedia.org/>. }}
  SERVICE wikibase:label {{ bd:serviceParam wikibase:language "en,fr". }}
}}
LIMIT 5000
"""


def pull_wikidata():
    print("[Wikidata] robots created 2006-2026 (can take up to a minute)")
    url = "https://query.wikidata.org/sparql?format=json&query=" + urllib.parse.quote(WIKIDATA_QUERY)
    try:
        data = json.loads(fetch(url, accept="application/sparql-results+json", timeout=120))
    except Exception as exc:
        print(f"    FAILED: {exc}")
        return []

    def val(b, key):
        return b[key]["value"] if key in b else None

    merged = {}
    for b in data["results"]["bindings"]:
        qid = val(b, "robot").rsplit("/", 1)[-1]
        name = val(b, "robotLabel")
        if name == qid:  # no English or French label: skip
            continue
        m = merged.setdefault(qid, {
            "id": f"rob-{val(b, 'date')[:4]}-{qid.lower()}",
            "domain": "robotics",
            "year": int(val(b, "date")[:4]),
            "name": name,
            "maker": [],
            "country": [],
            "what_it_does": val(b, "robotDescription") or "",
            "key_tech": [],
            "metrics": [],
            "limits": [],
            "impact": "",
            "source": val(b, "article") or f"https://www.wikidata.org/wiki/{qid}",
            "image": val(b, "image"),
            "wikidata_id": qid,
            "status": "to_check",
        })
        for key, field in (("makerLabel", "maker"), ("countryLabel", "country")):
            v = val(b, key)
            if v and v not in m[field]:
                m[field].append(v)
        if val(b, "article") and "wikipedia.org" in val(b, "article"):
            m["source"] = val(b, "article")

    milestones = sorted(merged.values(), key=lambda m: (m["year"], m["name"]))
    for m in milestones:
        m["maker"] = ", ".join(m["maker"])
        m["country"] = ", ".join(m["country"])
    with_article = sum(1 for m in milestones if "wikipedia.org" in m["source"])
    print(f"    {len(milestones)} robots ({with_article} with an English Wikipedia article)")
    return milestones


# ---------------------------------------------------------------- main

def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    series = pull_owid()
    series.append(pull_arxiv())
    (OUT_DIR / "series.json").write_text(
        json.dumps(series, indent=2, ensure_ascii=False), encoding="utf-8")

    milestones = pull_wikidata()
    (OUT_DIR / "milestones_raw.json").write_text(
        json.dumps(milestones, indent=2, ensure_ascii=False), encoding="utf-8")

    print("\nDone.")
    print(f"  {OUT_DIR / 'series.json'}: {len(series)} series")
    print(f"  {OUT_DIR / 'milestones_raw.json'}: {len(milestones)} candidates")
    print("Next: pick 15-20 milestones, fill key_tech / metrics / limits / impact,"
          " check each source, and set status to 'verified'.")


if __name__ == "__main__":
    main()
