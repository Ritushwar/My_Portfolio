#!/usr/bin/env python3
"""
Sync the public Google Drive folder "Portfolio_gallery" into the website. No API key needed.

  python tools/sync_drive_gallery.py            # uses the folder ID below
  python tools/sync_drive_gallery.py <folderId>

What it does
  1. Reads the folder's public listing (the folder must be "Anyone with the link: Viewer").
  2. Downloads every image as an optimised JPEG of at most 1600 px into images/gallery/drive/.
  3. Writes js/drive-gallery.js, which the home page uses to build the gallery.
  4. Deletes local copies of photos that were removed from the folder.

Safety: if Drive can't be reached or the listing looks broken, nothing is changed and the
script exits with an error, so the live site never loses its photos.

File names become captions:  "robocon-finals-2026.jpg"  ->  "Robocon finals 2026"
An optional tile size goes at the end of the name:  "techfest-team__big.jpg"   (big | wide | tall)
"""
import html
import json
import os
import re
import struct
import sys
import urllib.request
from datetime import datetime, timezone

FOLDER_ID = "1881GpqpMkeXA9o5RTxXUI3d_kPIRBZn_"

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT, "images", "gallery", "drive")
OUT_JS = os.path.join(ROOT, "js", "drive-gallery.js")
UA = {"User-Agent": "Mozilla/5.0 (portfolio-gallery-sync)"}
MAX_W = 1600


def fetch(url, timeout=30):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read(), r.headers.get("Content-Type", "")


def list_folder(folder_id):
    """Return [(file_id, name)] for the images in the public folder, in Drive's order."""
    page, _ = fetch(f"https://drive.google.com/embeddedfolderview?id={folder_id}#list")
    page = page.decode("utf-8", "ignore")
    if "flip-entries" not in page:
        raise RuntimeError("Folder listing not found: is the folder shared as 'Anyone with the link'?")
    files = []
    pattern = re.compile(
        r'id="entry-([\w-]+)".*?<a href="https://drive\.google\.com/(file/d|drive/folders)/[\w-]+'
        r'.*?type/([\w.+-]+/[\w.+-]+).*?<div class="flip-entry-title">(.*?)</div>', re.S)
    for fid, kind, mime, name in pattern.findall(page):
        if kind == "file/d" and mime.startswith("image/"):
            files.append((fid, html.unescape(name).strip()))
    return files


def image_size(data):
    """(width, height) for JPEG or PNG bytes, else (0, 0)."""
    if data[:8] == b"\x89PNG\r\n\x1a\n":
        return struct.unpack(">II", data[16:24])
    if data[:2] == b"\xff\xd8":
        i = 2
        while i < len(data) - 9:
            if data[i] != 0xFF:
                i += 1
                continue
            marker = data[i + 1]
            if marker in (0xC0, 0xC1, 0xC2, 0xC3, 0xC5, 0xC6, 0xC7, 0xC9, 0xCA, 0xCB, 0xCD, 0xCE, 0xCF):
                h, w = struct.unpack(">HH", data[i + 5:i + 9])
                return w, h
            seg_len = struct.unpack(">H", data[i + 2:i + 4])[0]
            i += 2 + seg_len
    return 0, 0


def main():
    folder_id = sys.argv[1] if len(sys.argv) > 1 else FOLDER_ID
    try:
        files = list_folder(folder_id)
    except Exception as e:  # network or markup problem: leave the site untouched
        print(f"ERROR: could not read the Drive folder ({e}). Nothing changed.")
        return 1

    os.makedirs(OUT_DIR, exist_ok=True)
    photos, keep = [], set()
    for fid, name in files:
        data = None
        existing = [f for f in os.listdir(OUT_DIR) if f.startswith(fid + ".")]
        if existing:
            path = os.path.join(OUT_DIR, existing[0])
            with open(path, "rb") as fh:
                data = fh.read()
            fname = existing[0]
        else:
            try:
                data, ctype = fetch(f"https://drive.google.com/thumbnail?id={fid}&sz=w{MAX_W}")
            except Exception as e:
                print(f"  ! skipped {name}: {e}")
                continue
            if not ctype.startswith("image/"):
                print(f"  ! skipped {name}: Drive returned {ctype or 'no image'} (is the file shared?)")
                continue
            ext = ".png" if "png" in ctype else ".jpg"
            fname = fid + ext
            with open(os.path.join(OUT_DIR, fname), "wb") as fh:
                fh.write(data)
            print(f"  + downloaded {name}")
        w, h = image_size(data)
        keep.add(fname)
        photos.append({"id": fid, "name": name, "src": f"images/gallery/drive/{fname}", "w": w, "h": h})

    if files and not photos:
        print("ERROR: the folder lists files but none could be downloaded. Nothing changed.")
        return 1

    # Only delete photos this script downloaded on an earlier run (listed in the old
    # js/drive-gallery.js). Files someone put in the folder by hand are never touched.
    previous = set()
    if os.path.exists(OUT_JS):
        previous = set(re.findall(r'"src": "images/gallery/drive/([^"]+)"', open(OUT_JS, encoding="utf-8").read()))
    for f in os.listdir(OUT_DIR):
        if f in keep:
            continue
        if f in previous:
            os.remove(os.path.join(OUT_DIR, f))
            print(f"  - removed {f} (no longer in the Drive folder)")
        else:
            print(f"  ! left {f} alone: it was added by hand, not by this script. "
                  "Upload it to the Drive folder instead, or move it to images/gallery/ and list it in GALLERY.")

    payload = {
        "folderId": folder_id,
        "syncedAt": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "photos": photos,
    }
    js = ("/* AUTO-GENERATED by tools/sync_drive_gallery.py. Do not edit by hand; "
          "add or remove photos in the Google Drive folder and run the script again. */\n"
          f"const DRIVE_SYNC = {json.dumps(payload, indent=2, ensure_ascii=False)};\n")
    old = open(OUT_JS, encoding="utf-8").read() if os.path.exists(OUT_JS) else ""
    # don't rewrite the file just because the timestamp changed
    strip = lambda s: re.sub(r'"syncedAt": "[^"]*"', "", s)
    if strip(old) != strip(js):
        with open(OUT_JS, "w", encoding="utf-8") as fh:
            fh.write(js)
        print(f"Updated js/drive-gallery.js with {len(photos)} photo(s).")
    else:
        print(f"Gallery already up to date ({len(photos)} photo(s)).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
