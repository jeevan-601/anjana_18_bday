"""Amu's birthday site. Run:  pip install -r requirements.txt  &&  python app.py"""
import io
from functools import lru_cache
from pathlib import Path
import numpy as np
from flask import Flask, Response, jsonify, render_template, request
from PIL import Image, ImageChops, ImageDraw, ImageEnhance, ImageFilter, ImageFont, ImageOps
from config import CONFIG

BASE = Path(__file__).parent
app = Flask(__name__)
app.config["MAX_CONTENT_LENGTH"] = 15 * 1024 * 1024   # uploads up to 15 MB
PRESETS = CONFIG["binary"]["presets"]
BG = (26, 8, 18)
FONT_FILE = BASE / "static/fonts/mono.ttf"
_fonts = {}


def font(px):
    px = max(6, int(round(px)))
    if px not in _fonts:
        try:
            _fonts[px] = ImageFont.truetype(str(FONT_FILE), px)
        except OSError:
            _fonts[px] = ImageFont.load_default(px)
    return _fonts[px]


def ink(mode, l, rgb):
    if mode == "color":
        fg = tuple(min(255, int(c * 1.1 + 18)) for c in rgb)
    elif mode == "matrix":
        fg = (40, int(90 + 165 * l), 90)
    else:
        fg = (255, int(55 + 160 * l), int(135 + 110 * l))
    a = 0.5 + 0.5 * l
    return tuple(int(b + (f - b) * a) for b, f in zip(BG, fg))


def binary_art(img, cols=100, mode="pink", out_w=1400):
    img = ImageOps.exif_transpose(img).convert("RGB")
    img.thumbnail((2200, 2200))
    rows = max(1, round(cols * img.height / img.width))
    small = img.resize((cols, rows), Image.LANCZOS)
    small = small.filter(ImageFilter.UnsharpMask(radius=1.2, percent=150, threshold=2))
    g = ImageOps.autocontrast(small.convert("L"), cutoff=2)
    g = Image.blend(g, ImageOps.equalize(g), 0.5)          # lifts dark faces & clothes
    lum = np.asarray(g, dtype=np.float32) / 255.0
    yy, xx = np.mgrid[0:rows, 0:cols]                       # soft vignette: subject pops, edges fade
    dist = np.hypot((xx - cols / 2) / (cols / 2), (yy - rows * 0.45) / (rows / 2))
    lum = np.clip(lum ** 0.7 * np.clip(1.2 - 0.55 * dist ** 2, 0.4, 1.0) * 1.12, 0, 1)
    col = ImageEnhance.Color(ImageEnhance.Contrast(small).enhance(1.15)).enhance(1.35)
    col = np.asarray(col)
    cell = out_w / cols
    out = Image.new("RGB", (out_w, int(rows * cell)), BG)
    d = ImageDraw.Draw(out)
    for y in range(rows):
        for x in range(cols):
            l = float(lum[y, x])
            if l < 0.08:
                continue
            size = cell * (0.75 + 0.5 * l)
            d.text((x * cell + cell / 2, y * cell + cell / 2), "01"[(x * 7 + y * 13) % 2],
                   font=font(round(size / 1.5) * 1.5), fill=ink(mode, l, col[y, x]), anchor="mm")
    out = ImageChops.screen(out, out.filter(ImageFilter.GaussianBlur(cell * 0.45)))   # neon glow
    buf = io.BytesIO()
    out.save(buf, "PNG")
    return buf.getvalue()


@lru_cache(maxsize=48)
def preset_art(i, cols, mode):
    return binary_art(Image.open(BASE / "static" / PRESETS[i]), cols, mode)


@app.get("/")
def home():
    return render_template("index.html", cfg=CONFIG)


@app.post("/api/binary")
def api_binary():
    try:
        cols = max(40, min(160, int(request.form.get("cols", 100))))
        mode = request.form.get("mode", "pink")
        mode = mode if mode in ("pink", "color", "matrix") else "pink"
        f = request.files.get("file")
        if f:
            img = Image.open(f.stream)
            img.load()
            data = binary_art(img, cols, mode)
        else:
            data = preset_art(int(request.form.get("preset", 0)) % len(PRESETS), cols, mode)
    except Exception:
        return jsonify(error="could not read that image"), 400
    return Response(data, mimetype="image/png")


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
