"""Contact sheets for every model with glass: day (studio, lamps off) + night (dark, lamps on).
python web/glass_sheets.py [-j 4] [codes...]  ->  web/_local/glass_sheets/sheet_NN.jpg (12 models each)"""
import json, os, sys, subprocess, concurrent.futures as cf
from PIL import Image, ImageDraw, ImageFont

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STAGE = os.path.join(R, "web", "_local", "packs", "stage")
OUT = os.path.join(R, "web", "_local", "glass_sheets")
BL = r"C:\Program Files\Blender Foundation\Blender 5.2\blender.exe"
PX, SPP, PER = 360, 64, 12


def glass_codes():
    out = []
    for c in sorted(os.listdir(STAGE)):
        p = os.path.join(STAGE, c, "pack.json")
        if os.path.exists(p) and any(m.get("glass") or m.get("diffuse") for m in json.load(open(p, encoding="utf-8"))["materials"]):
            out.append(c)
    return out


def render(code):
    blend = os.path.join(STAGE, code, code + ".blend")
    res = []
    for tag, args in (("day", ["full", "off"]), ("night", ["full", "on", "dark"])):
        png = os.path.join(OUT, "img", "%s_%s.png" % (code, tag))
        if not os.path.exists(png) or os.path.getmtime(png) < os.path.getmtime(blend):
            subprocess.run([BL, "-b", blend, "-P", os.path.join(R, "glass_render.py"), "--", png, str(PX), str(SPP)] + args,
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        res.append(png if os.path.exists(png) else None)
    return code, res


def main():
    a = sys.argv[1:]
    jobs = int(a[a.index("-j") + 1]) if "-j" in a else 4
    skip = {a.index("-j") + 1} if "-j" in a else set()
    want = [x for i, x in enumerate(a) if not x.startswith("-") and i not in skip]
    codes = want or glass_codes()
    os.makedirs(os.path.join(OUT, "img"), exist_ok=True)
    with cf.ThreadPoolExecutor(jobs) as ex:
        done = dict(ex.map(render, codes))
    font = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 22)
    w, h = PX, int(PX * 1.15)
    cols = 4                                       # 4 models per row, each = day | night
    for n in range(0, len(codes), PER):
        part = codes[n:n + PER]
        rows = (len(part) + cols - 1) // cols
        sheet = Image.new("RGB", (cols * 2 * w, rows * (h + 34)), "white")
        d = ImageDraw.Draw(sheet)
        for i, c in enumerate(part):
            x, y = (i % cols) * 2 * w, (i // cols) * (h + 34)
            d.text((x + 8, y + 6), c, fill="black", font=font)
            for k, png in enumerate(done[c]):
                if png:
                    sheet.paste(Image.open(png).convert("RGB"), (x + k * w, y + 34))
        f = os.path.join(OUT, "sheet_%02d.jpg" % (n // PER + 1))
        sheet.save(f, quality=86)
        print("SHEET", f, " ".join(part), flush=True)
    print("DONE", len(codes))


if __name__ == "__main__":
    main()
