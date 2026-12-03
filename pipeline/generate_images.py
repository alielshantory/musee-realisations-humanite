"""Draw each future exhibit with Gemini, from the image prompt Claude wrote.

Input:   data/<domain>/exhibits.json   (from forecast.py: image_prompt, based_on)
         data/<domain>/milestones.json (photos of the past robots each exhibit evolved from)
Output:  data/<domain>/images/future/<exhibit id>.png
         exhibits.json gets image_file, image_model, image_credit

The photos of the past milestones in `based_on` go to Gemini as design references, so the
future machines look like descendants of the real ones. Reference photos are never shown
in the museum; only the generated image is.

Usage:
  pip install google-genai pillow
  $env:GEMINI_API_KEY = "..."            (from https://aistudio.google.com/apikey)
  python pipeline/generate_images.py robotics [--model NAME] [--only ID] [--force] [--no-refs]
"""

import json
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_MODEL = "gemini-2.5-flash-image"  # or a newer/pro image model listed in AI Studio
MAX_REFS = 3
REF_NOTE = ("The attached photos show real machines from the past that this future design "
            "evolved from. Use them only for design lineage (proportions, materials, joints). "
            "Create a new, original design: do not copy them, and show no logos, text or faces.")


def arg(name, default=None):
    return sys.argv[sys.argv.index(name) + 1] if name in sys.argv else default


def refs_for(exhibit, milestones, data_dir):
    by_id = {m["id"]: m for m in milestones}
    paths = []
    for mid in exhibit["based_on"]:
        m = by_id.get(mid, {})
        for p in [m.get("image_file")] + (m.get("reference_images") or []):
            if p and (data_dir / p).exists():
                paths.append(data_dir / p)
                break  # one photo per milestone
    return paths[:MAX_REFS]


def main():
    args = [a for i, a in enumerate(sys.argv[1:], 1)
            if not a.startswith("--") and sys.argv[i - 1] not in ("--model", "--only")]
    if len(args) != 1:
        print(__doc__)
        sys.exit(1)
    from google import genai
    from google.genai import types
    from PIL import Image

    domain, model = args[0], arg("--model", DEFAULT_MODEL)
    data_dir = ROOT / "data" / domain
    exhibits_path = data_dir / "exhibits.json"
    exhibits = json.loads(exhibits_path.read_text(encoding="utf-8"))
    milestones = json.loads((data_dir / "milestones.json").read_text(encoding="utf-8"))
    out_dir = data_dir / "images" / "future"
    out_dir.mkdir(parents=True, exist_ok=True)
    client = genai.Client()  # reads GEMINI_API_KEY

    for e in exhibits:
        if arg("--only") and e["id"] != arg("--only"):
            continue
        out = out_dir / f"{e['id']}.png"
        if out.exists() and "--force" not in sys.argv:
            print(f"  {e['id']}: exists, skipped (--force to redo)")
            continue
        refs = [] if "--no-refs" in sys.argv else refs_for(e, milestones, data_dir)
        contents = [e["image_prompt"]] + ([REF_NOTE] + [Image.open(p) for p in refs] if refs else [])
        print(f"  {e['id']}: {len(refs)} reference photo(s) ...", end=" ", flush=True)

        image = None
        for attempt in range(3):
            try:
                resp = client.models.generate_content(
                    model=model, contents=contents,
                    config=types.GenerateContentConfig(
                        response_modalities=["IMAGE"],
                        image_config=types.ImageConfig(aspect_ratio="4:3")))
                parts = resp.candidates[0].content.parts if resp.candidates else []
                image = next((p.inline_data.data for p in parts if p.inline_data), None)
                if image:
                    break
                print("no image returned, retrying ...", end=" ", flush=True)
            except Exception as exc:  # rate limits, safety blocks, network
                print(f"error ({exc.__class__.__name__}: {str(exc)[:120]}), retrying ...", end=" ", flush=True)
                time.sleep(10 * (attempt + 1))
        if not image:
            print("FAILED")
            continue
        out.write_bytes(image)
        e["image_file"] = f"images/future/{out.name}"
        e["image_model"] = model
        e["image_credit"] = f"AI-generated with {model} from a prompt written with Claude"
        print(f"saved {out.name}")
        exhibits_path.write_text(json.dumps(exhibits, indent=2, ensure_ascii=False), encoding="utf-8")
        time.sleep(2)


if __name__ == "__main__":
    main()
