#!/usr/bin/env python3
"""
Sync the "Portfolio_projects" Google Sheet (Highlights: projects and events) into the website. No API key needed.

  python tools/sync_projects.py

What it does
  1. Downloads the sheet's "Projects" tab as CSV (the sheet must be "Anyone with the link: Viewer").
  2. Turns each row into a project for the website, in row order. Rows with Show unticked or no Title are skipped.
  3. Downloads photos given as Google Drive links into images/projects/ (max 1600 px).
  4. Writes js/projects-data.js, which every page loads.

Safety: if the sheet can't be read, or it has no usable projects, nothing is changed and the
script exits with an error, so the live site keeps its current projects.

Cell formats (also explained on the sheet's "How to use" tab)
  Tags     comma-separated:            ESP32, ROS 2, KiCad
  Details  "## Heading" starts a section, "- " starts a bullet, other lines are paragraphs
  Specs    one "Label: Value" per line
  Links    [text](https://...) inside Summary or Details becomes a clickable link
"""
import csv
import io
import json
import os
import re
import sys
import urllib.request

SHEET_ID = "1N9djcSbpkhqqqlpt6HJEPWkl2RB6TJInNFyGGCZSpMw"
SHEET_GID = "0"                       # the "Highlights" tab (projects and events)
GITHUB_USER = "ritushwar"

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_JS = os.path.join(ROOT, "js", "projects-data.js")
IMG_DIR = os.path.join(ROOT, "images", "projects")
UA = {"User-Agent": "Mozilla/5.0 (portfolio-projects-sync)"}

ARTS = {"robot", "rover", "arm", "pcb", "circuit", "chip", "analog", "wave", "spectrum", "packet", "pulse", "wifi"}
ART_BY_CATEGORY = {"robotics": "robot", "electronics": "circuit", "communication": "wave", "vision": "spectrum"}

# column header (lower-case) -> field. Columns can be in any order; extra columns are ignored.
COLUMNS = {
    "show": "show", "type": "type", "id": "id", "title": "title", "year": "year",
    "date": "date", "venue / organiser": "venue", "venue / organizer": "venue", "venue": "venue",
    "organiser": "venue", "organizer": "venue", "category": "category",
    "role": "role", "status": "status", "tags": "tags", "github repo": "repo",
    "photo or video": "image", "drawing": "art", "summary": "summary", "details": "details",
    "specs": "specs", "report link": "report",
}

warnings = []


def fetch(url, timeout=30):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read(), r.headers.get("Content-Type", "")


def slugify(text):
    s = re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")
    return s[:60] or "project"


def drive_id(url):
    m = re.search(r"/d/([\w-]{10,})", url) or re.search(r"[?&]id=([\w-]{10,})", url)
    return m.group(1) if m and "google.com" in url else None


def parse_details(text):
    """'## Heading' / '- bullet' / paragraph lines  ->  [{h, blocks:[{p}|{list}]}]"""
    sections, cur = [], None
    for raw in text.replace("\r\n", "\n").split("\n"):
        line = raw.strip()
        if not line:
            if cur and cur["blocks"] and "p" in cur["blocks"][-1]:
                cur["blocks"].append({"break": True})      # blank line ends a paragraph
            continue
        if line.startswith("#"):
            cur = {"h": line.lstrip("#").strip(), "blocks": []}
            sections.append(cur)
            continue
        if cur is None:
            cur = {"h": "Overview", "blocks": []}
            sections.append(cur)
        bullet = re.match(r"^[-*•]\s+(.*)", line)
        last = cur["blocks"][-1] if cur["blocks"] else None
        if bullet:
            if last and "list" in last:
                last["list"].append(bullet.group(1))
            else:
                cur["blocks"].append({"list": [bullet.group(1)]})
        elif last and "p" in last:
            last["p"] += " " + line                         # same paragraph, wrapped line
        else:
            cur["blocks"].append({"p": line})
    for s in sections:
        s["blocks"] = [b for b in s["blocks"] if "break" not in b]
    return [s for s in sections if s["h"] or s["blocks"]]


def parse_specs(text):
    specs = []
    for line in text.replace("\r\n", "\n").split("\n"):
        if ":" in line:
            k, v = line.split(":", 1)
            if k.strip() and v.strip():
                specs.append([k.strip(), v.strip()])
        elif line.strip():
            warnings.append(f"spec line without 'Label: Value' ignored: {line.strip()!r}")
    return specs


def resolve_image(value, pid, used):
    value = value.strip()
    if not value:
        return ""
    did = drive_id(value)
    if did:
        os.makedirs(IMG_DIR, exist_ok=True)
        existing = [f for f in os.listdir(IMG_DIR) if f.startswith(did + ".")]
        if existing:
            used.add(existing[0])
            return f"images/projects/{existing[0]}"
        try:
            data, ctype = fetch(f"https://drive.google.com/thumbnail?id={did}&sz=w1600")
        except Exception as e:
            warnings.append(f"{pid}: could not download Drive photo ({e}); showing the drawing instead")
            return ""
        if not ctype.startswith("image/"):
            warnings.append(f"{pid}: Drive photo isn't shared publicly (Share > Anyone with the link); showing the drawing instead")
            return ""
        name = did + (".png" if "png" in ctype else ".jpg")
        with open(os.path.join(IMG_DIR, name), "wb") as fh:
            fh.write(data)
        used.add(name)
        print(f"  + downloaded photo for {pid}")
        return f"images/projects/{name}"
    if value.startswith(("http://", "https://")):
        return value
    path = value.lstrip("/")
    if not os.path.exists(os.path.join(ROOT, path)):
        warnings.append(f"{pid}: file {path!r} is not in the website folder")
    return path


def main():
    try:
        raw, ctype = fetch(f"https://docs.google.com/spreadsheets/d/{SHEET_ID}/export?format=csv&gid={SHEET_GID}")
        if "text/csv" not in ctype:
            raise RuntimeError("the sheet is not shared as 'Anyone with the link'")
        rows = list(csv.reader(io.StringIO(raw.decode("utf-8"))))
    except Exception as e:
        print(f"ERROR: could not read the projects sheet ({e}). Nothing changed.")
        return 1

    header = [h.strip().lower() for h in rows[0]] if rows else []
    col = {COLUMNS[h]: i for i, h in enumerate(header) if h in COLUMNS}
    if "title" not in col:
        print("ERROR: the sheet has no 'Title' column. Nothing changed.")
        return 1

    projects, ids, used_images = [], set(), set()
    for n, row in enumerate(rows[1:], start=2):
        get = lambda f: row[col[f]].strip() if f in col and col[f] < len(row) else ""
        title = get("title")
        if not title:
            continue
        if "show" in col and get("show").upper() in ("FALSE", "NO", "0", "N", ""):
            continue
        pid = slugify(get("id") or title)
        if pid in ids:
            warnings.append(f"row {n}: ID {pid!r} is used twice; renamed to {pid}-{n}")
            pid = f"{pid}-{n}"
        ids.add(pid)

        category = get("category") or "Other"
        art = get("art").lower()
        if art not in ARTS:
            if art:
                warnings.append(f"{pid}: unknown drawing {art!r}")
            art = ART_BY_CATEGORY.get(category.lower(), "chip")
        repo = get("repo")
        if repo and not repo.startswith(("http://", "https://")):
            repo = f"https://github.com/{GITHUB_USER}/{repo.strip('/')}"

        kind = "event" if get("type").strip().lower().startswith("event") else "project"
        p = {
            "id": pid,
            "type": kind,
            "title": title,
            "year": get("year"),
            "category": category,
            "art": art,
            "tags": [t.strip() for t in get("tags").split(",") if t.strip()],
            "role": get("role"),
            "status": get("status") or "Completed",
            "summary": get("summary"),
            "sections": parse_details(get("details")),
            "specs": parse_specs(get("specs")),
        }
        image = resolve_image(get("image"), pid, used_images)
        if image:
            p["image"] = image
        if repo:
            p["repo"] = repo
        if get("report"):
            p["report"] = get("report")
        if get("date"):
            p["date"] = get("date")
        if get("venue"):
            p["venue"] = get("venue")
        if not p["summary"]:
            warnings.append(f"{pid}: no Summary")
        projects.append(p)

    if not projects:
        print("ERROR: no projects to show (every row is empty or hidden). Nothing changed.")
        return 1

    # Only delete photos this script downloaded earlier (listed in the old js/projects-data.js).
    previous = set()
    if os.path.exists(OUT_JS):
        previous = set(re.findall(r'"image": "images/projects/([^"]+)"', open(OUT_JS, encoding="utf-8").read()))
    if os.path.isdir(IMG_DIR):
        for f in os.listdir(IMG_DIR):
            if f in used_images:
                continue
            if f in previous:
                os.remove(os.path.join(IMG_DIR, f))
                print(f"  - removed unused photo {f}")
            else:
                print(f"  ! left {f} alone: it was added by hand, not by this script.")

    js = ("/* AUTO-GENERATED by tools/sync_projects.py from the Google Sheet \"Portfolio_projects\".\n"
          "   Do not edit by hand: change the sheet and run the sync again. */\n"
          f"const PROJECTS = {json.dumps(projects, indent=2, ensure_ascii=False)};\n")
    old = open(OUT_JS, encoding="utf-8").read() if os.path.exists(OUT_JS) else ""
    if old != js:
        with open(OUT_JS, "w", encoding="utf-8") as fh:
            fh.write(js)
        print(f"Updated js/projects-data.js with {len(projects)} project(s).")
    else:
        print(f"Projects already up to date ({len(projects)} project(s)).")
    for w in warnings:
        print("  warning:", w)
    return 0


if __name__ == "__main__":
    sys.exit(main())
