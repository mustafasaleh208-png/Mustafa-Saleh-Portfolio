#!/usr/bin/env python3
"""Shrink phone/camera photos for the web.

Usage:
    pip install pillow
    python tools/resize_photos.py INPUT_FOLDER OUTPUT_FOLDER

Every .jpg/.jpeg/.png in INPUT_FOLDER is resized to at most 1800 px on its long
side, rotated correctly, and saved to OUTPUT_FOLDER as a lowercase .jpg with
spaces turned into hyphens. Originals are never modified.
(iPhone .HEIC files: export them as JPEG first, or install pillow-heif.)
"""
import sys
from pathlib import Path

from PIL import Image, ImageOps

MAX_SIDE = 1800
QUALITY = 82


def main() -> None:
    if len(sys.argv) != 3:
        print(__doc__)
        sys.exit(1)

    src, dst = Path(sys.argv[1]), Path(sys.argv[2])
    dst.mkdir(parents=True, exist_ok=True)

    count = 0
    for f in sorted(src.iterdir()):
        if f.suffix.lower() not in {".jpg", ".jpeg", ".png"}:
            continue
        im = ImageOps.exif_transpose(Image.open(f)).convert("RGB")
        im.thumbnail((MAX_SIDE, MAX_SIDE))
        name = f.stem.lower().replace(" ", "-") + ".jpg"
        im.save(dst / name, "JPEG", quality=QUALITY, optimize=True)
        print(f"{f.name} -> {dst / name}")
        count += 1

    print(f"Done: {count} photo(s).")


if __name__ == "__main__":
    main()
