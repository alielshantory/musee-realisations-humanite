"""Fit growth curves to a domain's yearly series and project them to 2030, 2036, 2046.

For each series it fits three models, each a different assumption about the future:
  fast     today's growth rate continues, fading by half every 10 years
  steady   the same amount is added every year, as over the last 10 years
  slowing  growth slows down towards a ceiling (S-curve)

The forecast step uses:
  projected.value = the middle of the three models in each year ("likely")
  projected.range = [lowest, highest] of the three models

Output:
  data/<domain>/trends.json          numbers for the LLM forecast prompt
  data/<domain>/charts/<series>.png  "How we predicted this" chart for the museum

Usage:
  python pipeline/trends.py robotics
"""

import json
import re
import sys
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
from scipy.optimize import curve_fit

ROOT = Path(__file__).resolve().parent.parent
TARGET_YEARS = [2030, 2036, 2046]

# Which series to use per domain:
#   (metric, entity, years to leave out, short label, partial years)
# partial years: {year: "YYYY-MM-DD"} = that year's value only counts up to that date;
# it is scaled up to a full-year estimate before fitting.
SERIES = {
    "robotics": [
        ("industrial robots installed per year", "World", [],
         "Industrial robots installed worldwide per year", {}),
        ("robotics research papers on arXiv per year", "World", [],
         "Robotics research papers per year (arXiv)", {2026: "2026-12-03"}),
    ],
    "fashion": [
        ("global fibre production per year", "World", [],
         "Global fibre production per year (Textile Exchange)", {}),
        ("recycled share of global fibre production", "World", [],
         "Share of fibre that is recycled (Textile Exchange)", {}),
    ],
    "energy": [
        ("solar and wind share of global electricity", "World", [],
         "Share of the world's electricity from solar and wind (Ember)", {}),
        # 2020 left out: the one-off COVID dip makes the 2020-2025 growth look twice as fast
        # as the decade's trend (2.1%/year instead of 0.9%/year) and inflates the "fast" model.
        ("global CO2 emissions from fossil fuels and industry", "World", [2020],
         "World CO2 emissions from fossil fuels and industry (Global Carbon Budget)", {}),
    ],
}


# French labels and units for the website (label_fr, unit_fr). Add one line per new series.
LABELS_FR = {
    "industrial robots installed per year": ("Robots industriels installés chaque année dans le monde", "robots"),
    "robotics research papers on arXiv per year": ("Articles de recherche en robotique par an (arXiv)", "articles"),
    "global fibre production per year": ("Production mondiale de fibres textiles par an", "millions de tonnes"),
    "recycled share of global fibre production": ("Part des fibres recyclées dans la production mondiale", "%"),
    "solar and wind share of global electricity": ("Part de l'électricité mondiale produite par le solaire et l'éolien", "%"),
    "global CO2 emissions from fossil fuels and industry": ("Émissions mondiales de CO2 des énergies fossiles et de l'industrie", "milliards de tonnes de CO2"),
}

# Series where a LOWER number is the better future (the hopeful scenario takes the low end)
BETTER_WHEN_LOWER = {"global fibre production per year",
                     "global CO2 emissions from fossil fuels and industry"}


def full_year_estimate(year, value, as_of):
    from datetime import date
    d = date.fromisoformat(as_of)
    days_counted = (d - date(year, 1, 1)).days + 1
    days_in_year = (date(year + 1, 1, 1) - date(year, 1, 1)).days
    return round(value * days_in_year / days_counted)


def rnd(v):
    """Whole numbers for big values, one decimal for small ones (like percentages)."""
    return round(v) if abs(v) >= 100 else round(v, 1)


def r_squared(y, fit):
    ss_res = float(np.sum((y - fit) ** 2))
    ss_tot = float(np.sum((y - np.mean(y)) ** 2))
    return round(1 - ss_res / ss_tot, 3) if ss_tot else None


def logistic(t, k, r, t0):
    return k / (1 + np.exp(-r * (t - t0)))


HALF_LIFE = 10  # years for the "fast" model's growth rate to halve
RECENT = 10     # years used for the straight-line trend


def fit_models(years, values):
    t = np.array(years, dtype=float)
    y = np.array(values, dtype=float)
    models = {}

    # Fast: today's growth rate (last 5 years) continues, but fades by half every
    # HALF_LIFE years. Pure exponential growth for 20 years gives absurd numbers.
    g0 = (growth_pct(years, values, 5) or 0) / 100
    t_last, y_last = t[-1], y[-1]

    def fast_f(x):
        x = np.atleast_1d(np.asarray(x, dtype=float))
        out = []
        for xi in x:
            v = y_last
            for k in range(int(xi - t_last)):
                v *= 1 + g0 * 0.5 ** (k / HALF_LIFE)
            out.append(v)
        return np.array(out) if len(out) > 1 else out[0]

    models["fast"] = {
        "assumption": f"today's growth ({g0 * 100:.1f}%/year) continues, fading by half every {HALF_LIFE} years",
        "start_growth_pct": round(g0 * 100, 1),
        "f": fast_f,
    }

    # Steady: from the last real value, add the same amount every year: the average
    # yearly increase of a straight line fitted on the last RECENT years
    tr, yr = t[-RECENT:], y[-RECENT:]
    slope, icpt = np.polyfit(tr, yr, 1)
    lin_f = lambda x: y_last + slope * (np.asarray(x, dtype=float) - t_last)
    models["steady"] = {
        "assumption": f"from today's level, the same amount is added every year, "
                      f"as on average over the last {len(tr)} years",
        "added_per_year": round(float(slope), 1),
        "r2": r_squared(yr, icpt + slope * tr), "f": lin_f,
    }

    # Logistic (S-curve): ceiling between the highest value seen and 50x it
    k_max = 50 * y.max()
    try:
        (k, r, t0), _ = curve_fit(
            logistic, t, y,
            p0=[2 * y.max(), 0.3, t[-1]],
            bounds=([y.max(), 0.001, t[0] - 50], [k_max, 3.0, t[-1] + 80]),
            maxfev=20000)
        ceiling_found = k < 0.95 * k_max
        assumption = "growth slows down towards a ceiling (S-curve)"
        if not ceiling_found:
            # The data shows no ceiling yet, so the fit is just another exponential.
            # Assume instead that growth starts slowing now: today is the middle of
            # the S-curve, and the level settles at twice today's value.
            k, t0, r = 2 * y_last, t_last, 2 * np.log1p(max(g0, 0.01))
            assumption = ("no ceiling visible in the data yet: assumes growth starts slowing now "
                          "and levels off at twice today's level")
        log_f = lambda x, k=k, r=r, t0=t0: logistic(np.asarray(x, dtype=float), k, r, t0)
        models["slowing"] = {
            "assumption": assumption,
            "ceiling": rnd(float(k)),
            "ceiling_found_in_data": bool(ceiling_found),
            "r2": r_squared(y, log_f(t)) if ceiling_found else None, "f": log_f,
        }
    except (RuntimeError, ValueError) as exc:
        print(f"    logistic fit failed: {exc}")
    return models


def growth_pct(years, values, span):
    """Average yearly growth over the last `span` years (uses real years, so gaps are fine)."""
    earlier = [(y, v) for y, v in zip(years, values) if y <= years[-1] - span]
    if not earlier or earlier[-1][1] <= 0:
        return None
    y0, v0 = earlier[-1]
    return round(((values[-1] / v0) ** (1 / (years[-1] - y0)) - 1) * 100, 1)


def chart(path, label, unit, years, values, models, likely, estimated_years=()):
    fig, ax = plt.subplots(figsize=(8, 4.5), dpi=150)
    future = np.arange(years[-1], TARGET_YEARS[-1] + 1)
    lows = np.min([m["f"](future) for m in models.values()], axis=0)
    highs = np.max([m["f"](future) for m in models.values()], axis=0)
    ax.fill_between(future, lows, highs, color="#4c78a8", alpha=0.15, label="range of models")
    styles = {"fast": ":", "steady": "--", "slowing": "-."}
    for name, m in models.items():
        ax.plot(future, m["f"](future), styles[name], color="#4c78a8", lw=1.1, label=name)
    middle = np.median([m["f"](future) for m in models.values()], axis=0)
    ax.plot(future, middle, "-", color="#1f4e79", lw=2.4, label="likely (middle of the three)")
    ax.plot(years, values, "o-", color="#222222", lw=1.8, ms=4, label="real data")
    for yr in estimated_years:
        v = values[years.index(yr)]
        ax.plot([yr], [v], "o", ms=6, mfc="white", mec="#222222", label=f"{yr} (full-year estimate)")
    ax.axvline(years[-1] + 0.5, color="#999999", lw=0.8)
    ax.text(years[-1] + 0.8, ax.get_ylim()[1] * 0.95, "projection", color="#666666", fontsize=8, va="top")
    ax.set_title(label, fontsize=11, loc="left")
    ax.set_ylabel(unit)
    ax.spines[["top", "right"]].set_visible(False)
    ax.legend(frameon=False, fontsize=8, loc="upper left")
    ax.yaxis.set_major_formatter(matplotlib.ticker.FuncFormatter(lambda v, _: f"{v:,.0f}"))
    fig.tight_layout()
    fig.savefig(path)
    plt.close(fig)


def main():
    if len(sys.argv) != 2 or sys.argv[1] not in SERIES:
        print(__doc__)
        sys.exit(1)
    domain = sys.argv[1]
    data_dir = ROOT / "data" / domain
    (data_dir / "charts").mkdir(exist_ok=True)
    all_series = json.loads((data_dir / "series.json").read_text(encoding="utf-8"))

    results = []
    for metric, entity, skip, label, partial in SERIES[domain]:
        s = next((x for x in all_series if x["metric"] == metric and x["entity"] == entity), None)
        if not s:
            print(f"  missing series: {metric} / {entity}")
            continue
        pts = [p for p in s["points"] if p["year"] not in skip and p["value"] > 0]
        years = [p["year"] for p in pts]
        values = [p["value"] for p in pts]
        estimated = {}
        for i, yr in enumerate(years):
            if yr in partial:
                est = full_year_estimate(yr, values[i], partial[yr])
                estimated[str(yr)] = {"counted": values[i], "as_of": partial[yr], "full_year_estimate": est}
                print(f"    {yr}: {values[i]:,} counted up to {partial[yr]} -> full-year estimate {est:,}")
                values[i] = est
        print(f"[{label}] {years[0]}-{years[-1]}, {len(pts)} points")

        models = fit_models(years, values)
        # "Likely" = the middle of the three models in each year: no single assumption wins.
        projections = {}
        for yr in TARGET_YEARS:
            by_model = {name: rnd(float(m["f"](yr))) for name, m in models.items()}
            mid = sorted(by_model, key=by_model.get)[len(by_model) // 2]
            projections[str(yr)] = {
                "likely": by_model[mid],
                "likely_model": mid,
                "range": [min(by_model.values()), max(by_model.values())],
                "by_model": by_model,
            }
        likely = {yr: projections[yr]["likely_model"] for yr in projections}

        # Yearly curve for the website chart: middle, lowest and highest model each year
        curve = []
        for yr in range(years[-1] + 1, TARGET_YEARS[-1] + 1):
            vals = sorted(float(m["f"](yr)) for m in models.values())
            curve.append({"year": yr, "likely": rnd(vals[len(vals) // 2]),
                          "low": rnd(vals[0]), "high": rnd(vals[-1])})

        slug = re.sub(r"[^a-z0-9]+", "-", metric.lower()).strip("-")
        chart(data_dir / "charts" / f"{slug}.png", label, s["unit"], years, values, models, likely,
              [int(y) for y in estimated])

        results.append({
            "domain": domain,
            "metric": metric,
            "entity": entity,
            "unit": s["unit"],
            "label": label,
            "better_when": "lower" if metric in BETTER_WHEN_LOWER else "higher",
            "label_fr": LABELS_FR.get(metric, (None, None))[0],
            "unit_fr": LABELS_FR.get(metric, (None, None))[1],
            "data_years": [years[0], years[-1]],
            "last_value": values[-1],
            "growth_pct_per_year": {
                "whole_period": growth_pct(years, values, years[-1] - years[0]),
                "last_5_years": growth_pct(years, values, 5),
            },
            "likely_model": likely,
            "models": {n: {k: v for k, v in m.items() if k != "f"} for n, m in models.items()},
            "projections": projections,
            "curve": curve,
            "method": "pipeline/trends.py: median of 3 models (fast, steady, slowing)",
            "chart": f"charts/{slug}.png",
            "source": pts[-1]["source"],
            "left_out_years": skip,
            "estimated_years": estimated,
        })
        for yr in TARGET_YEARS:
            p = projections[str(yr)]
            print(f"    {yr}: likely {p['likely']:,} ({p['likely_model']})  (range {p['range'][0]:,} – {p['range'][1]:,})")
        print("    fit quality (R², 1 = perfect): "
              + ", ".join(f"{n} {m['r2']}" for n, m in models.items() if m.get("r2") is not None))

    (data_dir / "trends.json").write_text(json.dumps(results, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"\nSaved {data_dir / 'trends.json'} and charts in {data_dir / 'charts'}")


if __name__ == "__main__":
    main()
