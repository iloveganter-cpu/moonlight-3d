"""Per-program ZIPs from the staged designer packs (no model rebuild).
   python web/split_packs.py [CODE ...]
Reads web/_local/packs/packs.json + stage/<code>/, writes next to the full ZIP:
  Moonlight_<Brand>_<CODE>_3dsMax.zip   FBX + _materials.ms + textures/
  ..._Blender.zip                       .blend (textures packed inside)
  ..._SketchUp.zip                      DAE + textures/
  ..._GLB.zip                           .glb (textures embedded)
  ..._OBJ.zip                           OBJ + MTL + textures/
Each gets README.txt for that program + preview.jpg. The full ZIP stays as "all".
Sizes go to packs.json[code]["zips"] = {fmt: [zip name, bytes]}; publish_packs.py uploads."""
import json
import os
import sys
import zipfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build_packs as bp  # noqa: E402

sys.stdout.reconfigure(encoding="utf-8")

# fmt: (zip suffix, files (relative, {f} = file code), text sections of the full README to keep)
FORMATS = {
    "max": ("3dsMax", ["{f}.fbx", "{f}_materials.ms", "textures/"], ["3DS MAX"]),
    "blender": ("Blender", ["{f}.blend"], ["BLENDER"]),
    "skp": ("SketchUp", ["{f}.dae", "textures/"], ["SKETCHUP"]),
    "glb": ("GLB", ["{f}.glb"], []),
    "obj": ("OBJ", ["{f}.obj", "{f}.mtl", "textures/"], []),
}
FILE_LINE = {
    "{f}.fbx": "3ds Max, Cinema 4D, Maya, Unreal, D5 Render, Twinmotion",
    "{f}_materials.ms": "скрипт для 3ds Max: готовые PBR-материалы и свет",
    "{f}.blend": "Blender: материалы и свет уже настроены, текстуры внутри файла",
    "{f}.glb": "glTF, один файл с текстурами: Blender, 3ds Max 2025+, D5, SketchUp Pro Studio, веб и AR",
    "{f}.obj": "универсальный формат, открывается почти везде",
    "{f}.mtl": "материалы к OBJ (держите рядом с .obj)",
    "{f}.dae": "SketchUp (File > Import > COLLADA)",
    "textures/": "текстуры (цвет, шероховатость, нормали)",
}
EXTRA = {
    "glb": "GLB\n  Один файл: геометрия, PBR-материалы и текстуры внутри. Стекло прозрачное.\n"
           "  Blender: File > Import > glTF. 3ds Max 2025+: File > Import. D5 Render, Twinmotion: импорт GLB.",
    "obj": "OBJ\n  Импортируйте .obj, файл .mtl и папку textures держите рядом.\n"
           "  Материалы в OBJ простые: для 3ds Max удобнее архив «3ds Max», для Blender — «Blender».",
}
ENG = {"max": "FBX + 3ds Max material script", "blender": "BLEND", "skp": "DAE for SketchUp",
       "glb": "GLB", "obj": "OBJ/MTL"}


def sections(text):
    """Full README -> (header before ФАЙЛЫ, {HEADING: block}, ВАЖНО lines)."""
    head, rest = text.split("\nФАЙЛЫ\n", 1)
    blocks = {}
    for b in rest.split("\n\n")[1:]:
        title = b.split("\n", 1)[0]
        blocks[title.split(" (")[0].strip()] = b
    return head.rstrip(), blocks


def readme(full, fmt, f):
    head, blocks = sections(full)
    files = FORMATS[fmt][1] + ["preview.jpg"]
    lines = ["ФАЙЛЫ"]
    for x in files:
        name = x.format(f=f)
        lines.append("  %-20s %s" % (name, FILE_LINE.get(x, "превью")))
    out = [head, "", "\n".join(lines)]
    for s in FORMATS[fmt][2]:
        out += ["", blocks[s]]
    if fmt in EXTRA:
        out += ["", EXTRA[fmt]]
    imp = [l for l in blocks["ВАЖНО"].split("\n")[1:] if not l.startswith("  Стекло в FBX")
           and not l.startswith("  Light")]
    if fmt in ("max", "obj"):
        imp.insert(0, "  Стекло в FBX и OBJ приходит упрощённым. В Max его исправляет скрипт _materials.ms.")
    imp.append("  Эта модель в других форматах: https://moonlight-kg.store/3d#" + f)
    out += ["", "ВАЖНО", "\n".join(l for l in imp if l.strip() and not l.startswith("Lighting"))]
    out += ["", "Lighting fixture 3D model, real size in metres, Z up. %s inside." % ENG[fmt]]
    return "\n".join(out) + "\n"


def split(code, info):
    stage = os.path.join(bp.STAGE, bp.latin(code))
    f = bp.latin(code)
    folder = info["zip"][:-len("_3d.zip")]
    full = open(os.path.join(stage, "README.txt"), encoding="utf-8-sig").read()
    res = {}
    for fmt, (suffix, files, _) in FORMATS.items():
        zname = "%s_%s.zip" % (folder, suffix)
        zpath = os.path.join(bp.OUT, zname)
        with zipfile.ZipFile(zpath, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as z:
            for x in files:
                p = os.path.join(stage, x.format(f=f))
                if x.endswith("/"):
                    if not os.path.isdir(p):
                        continue
                    for dp, _, fs in os.walk(p):
                        for fn in sorted(fs):
                            full_p = os.path.join(dp, fn)
                            z.write(full_p, os.path.join(folder, os.path.relpath(full_p, stage)))
                else:
                    if not os.path.exists(p):
                        raise FileNotFoundError(p)
                    z.write(p, os.path.join(folder, os.path.basename(p)))
            z.write(os.path.join(stage, "preview.jpg"), os.path.join(folder, "preview.jpg"))
            z.writestr(os.path.join(folder, "README.txt"), "﻿" + readme(full, fmt, f))
        res[fmt] = [zname, os.path.getsize(zpath)]
    res["all"] = [info["zip"], info["bytes"]]
    return res


def main():
    want = set(sys.argv[1:])
    reg_path = os.path.join(bp.OUT, "packs.json")
    reg = json.load(open(reg_path, encoding="utf-8"))
    n = 0
    for code, info in reg.items():
        if (want and code not in want) or info["status"] != "OK":
            continue
        info["zips"] = split(code, info)
        n += 1
        print(code, " ".join("%s %.1f" % (k, v[1] / 1e6) for k, v in info["zips"].items()), flush=True)
        json.dump(reg, open(reg_path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("DONE", n)


if __name__ == "__main__":
    main()
