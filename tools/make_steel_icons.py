"""
make_steel_icons.py -- the basic actions' line art in one steel-blue glow, the colours of the Dodge and Swap Weapons icons.

Reads the plain white icons from ICONS/ and writes ICONS/Action/<name>_Steel_Icon.webp beside them; the originals are not changed.
tools/gen_action_icons.js then puts the results in the game. To add one: add a line to ICONS_IN, run this, point MAP at the new file.

Run: python tools/make_steel_icons.py      (needs Pillow)
"""
import os
from PIL import Image, ImageChops, ImageFilter

ART = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "ICONS", "Action")
SIZE = 144
LINE = (210, 242, 250)
GLOW = (62, 114, 144)

# name: (the brightness where the drawn line begins, and where it is solid)
ICONS_IN = {
    "Shove_Icon.webp": (70, 150),
    "Dash_Icon.webp": (70, 150),
    "Disengage_Icon.webp": (70, 150),
    "Throw_Icon.webp": (70, 150),
    "Hide_Icon.webp": (70, 150),
    "Help_Unfaded_Icon.webp": (105, 185),   # a framed tile: its brown ground is left out
}


def steel(path, low, high):
    src = Image.open(path).convert("RGBA").resize((SIZE, SIZE), Image.LANCZOS)
    flat = Image.new("RGBA", src.size, (0, 0, 0, 255))
    flat.alpha_composite(src)
    line = flat.convert("L").point(lambda v: max(0, min(255, round((v - low) * 255 / (high - low)))))
    near = line.filter(ImageFilter.GaussianBlur(3)).point(lambda v: min(255, round(v * 1.5)))
    far = line.filter(ImageFilter.GaussianBlur(8)).point(lambda v: min(255, round(v * 1.1)))
    glow = ImageChops.lighter(near, far)
    out = Image.new("RGBA", src.size, GLOW + (0,))
    out.putalpha(glow)
    top = Image.new("RGBA", src.size, LINE + (0,))
    top.putalpha(line)
    out.alpha_composite(top)
    return out


for name, (low, high) in ICONS_IN.items():
    to = name.replace("_Unfaded", "").replace("_Icon", "_Steel_Icon")
    steel(os.path.join(ART, name), low, high).save(os.path.join(ART, to), "WEBP", quality=88, method=6)
    print("wrote ICONS/Action/" + to)
