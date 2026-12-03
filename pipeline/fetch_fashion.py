"""Write the fashion domain's yearly series to data/fashion/series.json.

There is no free API for global fibre data, so the numbers are typed in from Textile
Exchange's own reports (read from the PDFs on 2026-12-03). When a later report revised a
year, the most recent value is used. Each point keeps the report it came from.

Usage:
  python pipeline/fetch_fashion.py
"""

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

MMR_2023 = "https://textileexchange.org/app/uploads/2023/11/Materials-Market-Report-2023.pdf"
PFMR_2022 = "https://textileexchange.org/app/uploads/2022/10/Textile-Exchange_PFMR_2022.pdf"
MMR_2025 = "https://www.textileexchange.org/resources/materials-market-report-2025/"
MMR_2026 = "https://textileexchange.org/knowledge-center/reports/materials-market-report-2026/"

FIBRE = [  # (year, million tonnes, source, note)
    (2005, 72, MMR_2023, "chart label, p.9"),
    (2010, 79, MMR_2023, "chart label, p.9"),
    (2015, 98, MMR_2023, "chart label, p.9"),
    (2016, 99, PFMR_2022, "chart label, p.9"),
    (2017, 102, MMR_2023, "p.9"),
    (2018, 108, MMR_2023, "p.9 (PFMR 2022 said 109)"),
    (2019, 110, MMR_2023, "p.9 (PFMR 2022 said 111)"),
    (2020, 109, MMR_2023, "p.9, COVID-19 dip"),
    (2021, 112, MMR_2023, "p.9 (PFMR 2022 said 113)"),
    (2022, 116, MMR_2023, "p.4 and p.9"),
    (2023, 125, MMR_2025, "MMR 2025 revised it from 124 in MMR 2024"),
    (2024, 132, MMR_2025, "record"),
    (2025, 139, MMR_2026, "record; from press coverage of MMR 2026 (resource-recycling.com, just-style.com)"),
]

RECYCLED = [  # (year, % of global fibre production that is recycled, source, note)
    (2016, 6.9, PFMR_2022, "p.9 chart"),
    (2017, 7.1, MMR_2023, "p.9 chart"),
    (2018, 7.2, MMR_2023, "p.9 chart"),
    (2019, 7.6, MMR_2023, "p.9 chart"),
    (2020, 8.1, MMR_2023, "p.9 chart; PFMR 2022 text: 'increased from 8.1%'"),
    (2021, 8.5, MMR_2023, "p.12 text: 'decreased from 8.5%'"),
    (2022, 7.9, MMR_2023, "p.9 chart"),
    (2024, 7.6, MMR_2025, "2023 not clearly published, left out"),
]
# The 2017-2019 chart labels come out of the PDF unordered; they are assigned in rising
# order, which both reports agree on (PFMR 2022: 7.10, 7.20, 7.55).


def series(metric, unit, rows):
    return {"domain": "fashion", "metric": metric, "entity": "World", "unit": unit,
            "points": [{"year": y, "value": v, "source": s, "note": n} for y, v, s, n in rows]}


def main():
    out = ROOT / "data" / "fashion"
    out.mkdir(parents=True, exist_ok=True)
    data = [
        series("global fibre production per year", "million tonnes", FIBRE),
        series("recycled share of global fibre production", "%", RECYCLED),
    ]
    (out / "series.json").write_text(json.dumps(data, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"Saved {out / 'series.json'}: {sum(len(s['points']) for s in data)} points in {len(data)} series")


if __name__ == "__main__":
    main()
