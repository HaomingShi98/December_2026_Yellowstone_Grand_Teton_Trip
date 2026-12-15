#!/usr/bin/env python3
"""Download configured photo references and point trip.js to successful local copies."""
import argparse
from concurrent.futures import ThreadPoolExecutor
import hashlib
import json
from pathlib import Path
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parent
MARKER = "const dayPhotos = "
MAX_BYTES = 12 * 1024 * 1024

def extension(data):
    if data.startswith(b"\xff\xd8\xff"):
        return "jpg"
    if data.startswith(b"\x89PNG\r\n\x1a\n"):
        return "png"
    if data.startswith(b"RIFF") and data[8:12] == b"WEBP":
        return "webp"
    if data[4:12] in (b"ftypavif", b"ftypavis"):
        return "avif"
    if data.startswith((b"GIF87a", b"GIF89a")):
        return "gif"
    return None

def download(card):
    reasons = []
    for url in (card.get("url"), card.get("backup")):
        if not url:
            continue
        if not url.startswith("https://"):
            reasons.append(f"{url[:70]}: not an https:// link")
            continue
        stem = "reference-" + hashlib.sha256(url.encode()).hexdigest()[:16]
        for path in (ROOT / "assets").glob(stem + ".*"):
            if extension(path.read_bytes()) == path.suffix[1:]:
                return card, path.relative_to(ROOT).as_posix()
        try:
            request = Request(url, headers={"User-Agent": "Trip photo downloader/1.0"})
            with urlopen(request, timeout=8) as response:
                data = response.read(MAX_BYTES + 1)
                content_type = response.headers.get("Content-Type", "unknown")
            ext = extension(data)
            if len(data) > MAX_BYTES:
                reasons.append(f"{url[:70]}: larger than 12 MB")
            elif not ext:
                reasons.append(f"{url[:70]}: not a JPG/PNG/WebP/AVIF/GIF image "
                               f"(server sent {content_type})")
            else:
                path = ROOT / "assets" / f"{stem}.{ext}"
                path.write_bytes(data)
                return card, path.relative_to(ROOT).as_posix()
        except (OSError, ValueError) as error:
            reasons.append(f"{url[:70]}: {error}")
    card["_reasons"] = reasons
    return card, None

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--days", nargs="+", type=int, choices=range(1, 12))
    args = parser.parse_args()
    path = ROOT / "trip.js"
    head, data = path.read_text().rsplit(MARKER, 1)
    days = json.loads(data.strip().removesuffix(";"))
    wanted = set(args.days or range(1, len(days) + 1))
    cards = [card for index, day in enumerate(days, 1) if index in wanted
             for card in day if card.get("url") and not (card.get("local") and
             (ROOT / card["local"]).is_file())]
    (ROOT / "assets").mkdir(exist_ok=True)
    saved = 0
    with ThreadPoolExecutor(max_workers=6) as pool:
        for card, local in pool.map(download, cards):
            if local:
                card.pop("_reasons", None)
                card["local"] = local
                saved += 1
            else:
                print(f"Kept remote reference: {card['title']['en']}")
                for reason in card.pop("_reasons", []):
                    print(f"    {reason}")
    if saved:
        path.write_text(head + MARKER + json.dumps(days, ensure_ascii=False, indent=1) + ";\n")
    print(f"Saved {saved}/{len(cards)} selected remote photo cards locally.")

if __name__ == "__main__":
    main()
