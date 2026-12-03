"""Pull energy data (2006-2026) for the museum pipeline.

Two global yearly numbers, both from Our World in Data grapher CSVs:
  1. Share of the world's electricity made by solar and wind (%)
     source: Ember (2026) and Energy Institute, via OWID chart "electricity-mix"
  2. CO2 emissions from fossil fuels and industry, world total (billion tonnes)
     source: Global Carbon Budget (2026), via OWID chart "annual-co2-emissions-per-country"

Together they tell the room's story: clean electricity grew from under 1% to about a
sixth of the world's power, while the CO2 it is meant to cut has not yet started to fall.

Output (in data/energy/):
  series.json        yearly series, in the agreed input format
  owid_*.csv         untouched copies of the OWID downloads

Uses only the Python standard library. Run from anywhere:
  python pipeline/fetch_energy.py
"""

import csv
import functools
import io
import json
import time
import urllib.request
from pathlib import Path

print = functools.partial(print, flush=True)  # show progress live

YEAR_FROM, YEAR_TO = 2006, 2026
OUT_DIR = Path(__file__).resolve().parent.parent / "data" / "energy"
USER_AGENT = "museum-hackathon-data-script/1.0 (educational, non-commercial)"

# (file name, CSV url, chart page for the source field, column, metric, unit,
#  better_when, scale factor, decimals, note)
OWID = [
    ("owid_solar-and-wind-share-of-electricity.csv",
     "https://ourworldindata.org/grapher/electricity-mix.csv"
     "?frequency=annual&metric=share_of_generation&source=solar_and_wind"
     "&v=1&csvType=full&useColumnShortNames=true",
     "https://ourworldindata.org/grapher/share-of-electricity-production-from-solar-and-wind",
     "solar_and_wind_share_of_electricity__pct",
     "solar and wind share of global electricity", "%", "higher", 1, 2,
     "Ember (2026) and Energy Institute Statistical Review (2026), processed by OWID"),
    ("owid_annual-co2-emissions.csv",
     "https://ourworldindata.org/grapher/annual-co2-emissions-per-country.csv"
     "?v=1&csvType=full&useColumnShortNames=true",
     "https://ourworldindata.org/grapher/annual-co2-emissions-per-country",
     "emissions_total",
     "global CO2 emissions from fossil fuels and industry", "billion tonnes CO2", "lower", 1e-9, 2,
     "Global Carbon Budget (2026), processed by OWID; excludes land-use change"),
]


def fetch(url, retries=3, timeout=60):
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT, "Accept": "text/csv"})
    for attempt in range(1, retries + 1):
        try:
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                return resp.read().decode("utf-8")
        except Exception as exc:
            if attempt == retries:
                raise
            print(f"    retry {attempt} after error: {exc}")
            time.sleep(5 * attempt)


def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    series = []
    for fname, url, page, col, metric, unit, better, scale, decimals, note in OWID:
        print(f"[OWID] {metric}")
        text = fetch(url)
        (OUT_DIR / fname).write_text(text, encoding="utf-8")
        rows = list(csv.DictReader(io.StringIO(text)))
        cols = {c.lower(): c for c in rows[0]}  # column names are lowercase with short names on
        points = []
        for r in rows:
            if r[cols["entity"]] != "World":
                continue
            year = int(r[cols["year"]])
            if not (YEAR_FROM <= year <= YEAR_TO) or r[cols[col]] in ("", None):
                continue
            points.append({"year": year, "value": round(float(r[cols[col]]) * scale, decimals),
                           "source": page, "note": note})
        points.sort(key=lambda p: p["year"])
        print(f"    {len(points)} points, {points[0]['year']}-{points[-1]['year']}, "
              f"last value {points[-1]['value']} {unit}")
        series.append({"domain": "energy", "metric": metric, "entity": "World", "unit": unit,
                       "better_when": better, "points": points})
        time.sleep(2)

    (OUT_DIR / "series.json").write_text(json.dumps(series, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"\nSaved {OUT_DIR / 'series.json'}: {sum(len(s['points']) for s in series)} points "
          f"in {len(series)} series")
    print("No 2026 values yet: Ember and the Global Carbon Budget publish a year's data the year after.")


if __name__ == "__main__":
    main()
