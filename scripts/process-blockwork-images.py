#!/usr/bin/env python3
"""
Builds the web-ready blockwork photo set (Blockwork Update brief, section 9)
from the shortlisted source folder into public/images/blockwork/.

 - Applies the five approved edits (section 9.7) programmatically:
     A  finished-block-retaining-wall-melbourne-01.jpg          crop photographer's shadow off the bottom
     B  finished-block-retaining-wall-garden-steps-melbourne.jpg lift shadows/exposure on the dusk shot
     C  block-garage-wall-pier-melbourne.jpg                     small exposure lift
     D  blocklayer-cutting-block-angle-grinder-melbourne.jpg     crop the letterbox bars (and the sticker in them)
     E  4ec5ab37-....JPG -> structural-blockwork-steel-starter-bars-melbourne-02.jpg, crop the finger
 - Preserves every base filename exactly.
 - Resizes to 1400px max (homepage hero 900px wide: it renders as a scrimmed
   background and a smaller decode keeps LCP where it was) and compresses to
   the brief's targets: hero <= 200KB, everything else <= 150KB.
 - Ignores every other UUID-named file (rejected, section 9.8).

Requires Pillow and numpy.  Usage: python3 scripts/process-blockwork-images.py
"""
import glob
import io
import os

import numpy as np
from PIL import Image, ImageEnhance, ImageOps

SRC = (
    "/Users/saralidonni/Library/CloudStorage/GoogleDrive-sara@brightpathcreative.com.au/My Drive/"
    "00. Clients/Jamie Craig (JC Brick and Block Layers)/05 Assets & Branding/"
    "New Blockwork photos September 2026"
)
OUT = os.path.join(os.path.dirname(__file__), "..", "public", "images", "blockwork")
HERO = "structural-blockwork-wall-steel-beams-melbourne-01.jpg"
TASK_E_SOURCE = "4ec5ab37-e7dc-447a-993e-4046d4397ebc.JPG"
TASK_E_NAME = "structural-blockwork-steel-starter-bars-melbourne-02.jpg"


def load(name):
    return ImageOps.exif_transpose(Image.open(os.path.join(SRC, name))).convert("RGB")


def gamma(im, g):
    return im.point([round(255 * ((i / 255) ** g)) for i in range(256)] * 3)


def letterbox_bounds(im, threshold=12):
    """Rows whose pixel std is below the threshold are flat colour (the bars)."""
    rows = np.array(im).astype(int).std(axis=(1, 2))
    top = 0
    while rows[top] < threshold:
        top += 1
    bottom = im.height // 2
    while rows[bottom] >= threshold:
        bottom += 1
    return top + 2, bottom - 2


def edits():
    out = {}
    # A: shadow enters the frame at ~y=1050 of 1600
    im = load("finished-block-retaining-wall-melbourne-01.jpg")
    out["finished-block-retaining-wall-melbourne-01.jpg"] = im.crop((0, 0, im.width, 1040))
    # B: dusk shot; gamma lifts shadows/midtones, highlights stay put
    im = gamma(load("finished-block-retaining-wall-garden-steps-melbourne.jpg"), 0.72)
    im = ImageEnhance.Brightness(im).enhance(1.06)
    out["finished-block-retaining-wall-garden-steps-melbourne.jpg"] = ImageEnhance.Contrast(im).enhance(1.04)
    # C
    im = gamma(load("block-garage-wall-pier-melbourne.jpg"), 0.9)
    out["block-garage-wall-pier-melbourne.jpg"] = ImageEnhance.Brightness(im).enhance(1.04)
    # D
    im = load("blocklayer-cutting-block-angle-grinder-melbourne.jpg")
    top, bottom = letterbox_bounds(im)
    out["blocklayer-cutting-block-angle-grinder-melbourne.jpg"] = im.crop((0, top, im.width, bottom))
    # E: finger occupies the top-left ~420px
    im = load(TASK_E_SOURCE)
    out[TASK_E_NAME] = im.crop((0, 420, im.width, im.height))
    return out


def save(im, path, limit_kb):
    """Step quality down, then scale down, until the file fits the target."""
    scale = 1.0
    while True:
        cur = im if scale == 1 else im.resize((round(im.width * scale), round(im.height * scale)), Image.LANCZOS)
        for q in range(82, 57, -3):
            buf = io.BytesIO()
            cur.save(buf, "JPEG", quality=q, optimize=True, progressive=True)
            if buf.tell() <= limit_kb * 1024:
                with open(path, "wb") as f:
                    f.write(buf.getvalue())
                return cur.size, q, buf.tell() // 1024
        scale *= 0.92


def main():
    os.makedirs(OUT, exist_ok=True)
    edited = edits()
    names = [os.path.basename(f) for f in sorted(glob.glob(os.path.join(SRC, "*.jpg")))] + [TASK_E_NAME]
    for name in names:
        im = edited.get(name) or load(name)
        if name == HERO:
            im.thumbnail((900, 1200))
            buf = io.BytesIO()
            im.save(buf, "JPEG", quality=74, optimize=True, progressive=True)
            with open(os.path.join(OUT, name), "wb") as f:
                f.write(buf.getvalue())
            size, q, kb = im.size, 74, buf.tell() // 1024
        else:
            im.thumbnail((1400, 1400))
            size, q, kb = save(im, os.path.join(OUT, name), 150)
        flag = "  *edited" if name in edited else ""
        print(f"{name:62s} {size[0]}x{size[1]} q{q} {kb}KB{flag}")
    print(f"{len(names)} images written to {os.path.normpath(OUT)}")


if __name__ == "__main__":
    main()
