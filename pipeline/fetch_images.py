"""Download a photo for each milestone, with its credit and licence.

Reads a milestones file and, for each entry with a photo link, saves the photo
to data/<domain>/images/<id>.<ext> and writes these fields back into the entry:
  image_file      path of the saved photo, relative to the milestones file
  image_credit    author, as Wikimedia Commons gives it
  image_license   e.g. "CC BY-SA 4.0"
  image_page      the photo's Commons page (link it in the museum as the credit)

Where the photo link comes from (first one found):
  "image_url"  added by you (see below)
  "image"      filled automatically by fetch_robotics.py (from Wikidata)
  "source"     if it is an English Wikipedia article, its main photo is used,
               but only when that photo is on Commons (so free to reuse)
  "image_url"  add it yourself for robots with no photo. Use a Wikimedia Commons
               link (https://commons.wikimedia.org/wiki/File:...): credit and
               licence are then filled in for you. For a press-kit photo, give
               its direct link AND fill image_credit and image_license by hand.

Usage:
  python pipeline/fetch_images.py data/robotics/milestones_raw.json
  python pipeline/fetch_images.py data/robotics/milestones.json --force   (re-download)
"""

import functools
import html
import json
import re
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

print = functools.partial(print, flush=True)

USER_AGENT = "museum-hackathon-data-script/1.0 (educational, non-commercial)"
COMMONS_API = "https://commons.wikimedia.org/w/api.php"
WIDTH = 1024  # download a resized copy: plenty for the web, far lighter than originals


def fetch(url, binary=False, timeout=30, retries=4):
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    for attempt in range(1, retries + 1):
        try:
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                data = resp.read()
                return data if binary else data.decode("utf-8")
        except Exception as exc:
            if attempt == retries:
                raise
            wait = 3 * attempt
            if getattr(exc, "code", None) == 429:  # rate limited: wait as asked, or longer
                retry_after = exc.headers.get("Retry-After", "")
                wait = int(retry_after) if retry_after.isdigit() else 15 * attempt
            time.sleep(wait)


def commons_filename(url):
    """Return 'Foo.jpg' for a Commons FilePath or File: link, else None."""
    m = re.search(r"commons\.wikimedia\.org/wiki/(?:Special:FilePath/|File:)(.+)$", url)
    return urllib.parse.unquote(m.group(1)).replace("_", " ") if m else None


def strip_html(text):
    return html.unescape(re.sub(r"<[^>]+>", "", text or "")).strip()


def commons_info(filename):
    params = {
        "action": "query", "format": "json", "prop": "imageinfo",
        "titles": f"File:{filename}",
        "iiprop": "url|extmetadata|mime", "iiurlwidth": WIDTH,
    }
    data = json.loads(fetch(COMMONS_API + "?" + urllib.parse.urlencode(params)))
    page = next(iter(data["query"]["pages"].values()))
    if "imageinfo" not in page:
        raise ValueError("file not found on Commons")
    info = page["imageinfo"][0]
    meta = info.get("extmetadata", {})
    return {
        "download": info.get("thumburl") or info["url"],
        "mime": info.get("mime", ""),
        "credit": strip_html(meta.get("Artist", {}).get("value")) or "Unknown author",
        "license": strip_html(meta.get("LicenseShortName", {}).get("value")) or "check page",
        "page": info["descriptionurl"],
    }


def wikipedia_lead_image(article_url):
    """Return the Commons file link of a Wikipedia article's main photo, or None."""
    m = re.match(r"https?://en\.wikipedia\.org/wiki/(.+)$", article_url or "")
    if not m:
        return None
    params = {"action": "query", "format": "json", "prop": "pageimages",
              "piprop": "name", "redirects": 1,
              "titles": urllib.parse.unquote(m.group(1)).replace("_", " ")}
    data = json.loads(fetch("https://en.wikipedia.org/w/api.php?" + urllib.parse.urlencode(params)))
    page = next(iter(data["query"]["pages"].values()))
    name = page.get("pageimage")
    # commons_info() rejects files that are not on Commons, which drops non-free images.
    return f"https://commons.wikimedia.org/wiki/File:{name}" if name else None


def extension(url, mime):
    for ext in (".jpg", ".jpeg", ".png", ".webp", ".gif"):
        if url.lower().split("?")[0].endswith(ext):
            return ".jpg" if ext == ".jpeg" else ext
    return {"image/png": ".png", "image/webp": ".webp", "image/gif": ".gif"}.get(mime, ".jpg")


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    force = "--force" in sys.argv
    if len(args) != 1:
        print(__doc__)
        sys.exit(1)

    path = Path(args[0]).resolve()
    milestones = json.loads(path.read_text(encoding="utf-8"))
    img_dir = path.parent / "images"
    img_dir.mkdir(exist_ok=True)

    saved = skipped = failed = 0
    missing = []
    for m in milestones:
        if m.get("image_file") and (path.parent / m["image_file"]).exists() and not force:
            skipped += 1
            continue
        link = m.get("image_url") or m.get("image")
        # Fall back to the main photo of the robot's Wikipedia article, unless an
        # "image_note" says that photo was wrong (a logo, a chart...).
        if not link and not m.get("image_note"):
            try:
                link = wikipedia_lead_image(m.get("source"))
            except Exception:
                link = None
            if link:
                m["image"] = link
        if not link:
            missing.append(f"{m['year']} {m['name']}")
            continue

        print(f"  {m['id']}: ", end="")
        try:
            name = commons_filename(link)
            if name:
                info = commons_info(name)
            else:  # press-kit or other direct link: credit must be given by hand
                if not (m.get("image_credit") and m.get("image_license")):
                    raise ValueError("not a Commons link: fill image_credit and image_license first")
                info = {"download": link, "mime": "", "credit": m["image_credit"],
                        "license": m["image_license"], "page": link}

            file = img_dir / (m["id"] + extension(info["download"], info["mime"]))
            file.write_bytes(fetch(info["download"], binary=True))
            m["image_file"] = file.relative_to(path.parent).as_posix()
            m["image_credit"] = info["credit"]
            m["image_license"] = info["license"]
            m["image_page"] = info["page"]
            saved += 1
            print(f"saved ({info['license']})")
        except Exception as exc:
            failed += 1
            print(f"FAILED: {exc}")
        time.sleep(1.5)  # be polite to Wikimedia (faster gets rate-limited)

    path.write_text(json.dumps(milestones, indent=2, ensure_ascii=False), encoding="utf-8")

    print(f"\nSaved {saved}, already had {skipped}, failed {failed}, no photo link {len(missing)}.")
    print(f"Photos are in {img_dir}")
    if missing:
        print("\nNo photo link yet (add \"image_url\" from commons.wikimedia.org if you keep them):")
        for name in missing:
            print("  -", name)


if __name__ == "__main__":
    main()
