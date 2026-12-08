"""Designers' ZIP packs for every model on the site.
   python web/build_packs.py [CODE ...] [-j 4] [--render]
Per model: export_pack.py (Blender) -> verify_pack.py -> README + preview ->
web/_local/packs/Moonlight_<Brand>_<CODE>_3d.zip, and a line in packs.tsv.
Mount (pivot) comes from the live catalog category (_cat_main.json)."""
import concurrent.futures as cf
import json
import os
import re
import shutil
import subprocess
import sys
import zipfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WEB = os.path.join(ROOT, "web")
OUT = os.path.join(WEB, "_local", "packs")
STAGE = os.path.join(OUT, "stage")
BL = "C:/Program Files/Blender Foundation/Blender 5.2/blender.exe"
sys.stdout.reconfigure(encoding="utf-8")

README = """{brand} {code} — 3D-модель светильника
Магазин MOONLIGHT, Бишкек · {url}
Модели бесплатные, для ваших проектов и визуализаций.

Размер: {size}. Габарит модели: {dims} мм (Ш × Г × В).
Единицы: метры, реальный размер. Ось Z вверх.
Точка опоры (pivot): {mount_text}. Модель сразу встаёт на место крепления.
Всё собрано под одним объектом Moonlight_{fname}. Двигайте и вращайте его.
Части и материалы подписаны артикулом {fname}_…, поэтому несколько наших
светильников в одной сцене не конфликтуют.
Точки ламп: пустышки {fname}_LIGHT_01… ({n_lights} шт.), туда ставится свет.

ФАЙЛЫ
  {fname}.fbx            3ds Max, Cinema 4D, Maya, Unreal, D5 Render, Twinmotion
  {fname}_materials.ms   скрипт для 3ds Max: готовые PBR-материалы и свет
  {fname}.blend          Blender: материалы и свет уже настроены
  {fname}.glb            glTF: Blender, 3ds Max 2025+, SketchUp Pro Studio, веб и AR
  {fname}.obj / .mtl     универсальный запасной формат
  {fname}.dae            SketchUp (File > Import > COLLADA)
  textures/              текстуры (цвет, шероховатость, нормали)
  preview.jpg            превью

3DS MAX (Corona / V-Ray)
  1. File > Import > {fname}.fbx (единицы: включите Automatic Units Conversion).
  2. Scripting > Run Script > {fname}_materials.ms. Скрипт заменит материалы на
     Physical Material с текстурами и поставит фотометрический свет 2700 K в лампы.
     Physical Material рендерят Corona, V-Ray, Arnold и ART.
  3. Для родных материалов Corona: Corona Converter > Convert scene.
  Свет не нужен? Перед запуском скрипта выполните: mlMakeLights = false

BLENDER
  Откройте {fname}.blend или File > Append > Object > Moonlight_{fname}.
  Также подходит {fname}.glb (File > Import > glTF): материалы PBR, стекло прозрачное.

SKETCHUP
  File > Import > {fname}.dae (папку textures держите рядом с файлом).

ВАЖНО
  Стекло в FBX и OBJ приходит упрощённым. В Max его исправляет скрипт, в Blender берите .blend или .glb.
  Модель сделана по чертежам, фото и размерам производителя. Мелкий крепёж упрощён.
  Вопросы и другие модели: {site}

Lighting fixture 3D model, real size in metres, Z up. FBX/OBJ/GLB/DAE/BLEND inside.
"""
MOUNT_TEXT = {"ceiling": "верх по центру, точка крепления к потолку",
              "wall": "центр задней площадки, плоскость стены",
              "floor": "низ по центру, плоскость пола или стола",
              "recessed": "плоскость потолка (верх фланца), по центру"}


# ceiling plane above z = 0: drums that stand proud of the ceiling (rest_mr16 docstring)
MOUNT_FIX = {"TN30707": "recessed:0.016", "TN30708": "recessed:0.016"}


def mount_of(cats):
    if "Настенные бра" in cats:
        return "wall"
    if cats & {"Торшеры", "Настольные лампы"}:
        return "floor"
    if "Уличное освещение" in cats:
        return "auto"
    if "Софиты" in cats:
        return "recessed"           # flange face on z = 0 (rest_gx53/rest_mr16)
    return "ceiling"


def catalog():
    d = json.load(open(os.path.join(ROOT, "_cat_main.json"), encoding="utf-8"))
    parts = {}

    def walk(ps):
        for p in ps:
            parts[int(p["uid"])] = p["title"]
            walk(p.get("subparts") or [])
    walk(d["parts"])
    return d["products"], parts


def rows():
    models = json.load(open(os.path.join(WEB, "models.json"), encoding="utf8"))
    builds = {}
    for line in open(os.path.join(WEB, "batch.tsv"), encoding="utf8"):
        if line.strip() and not line.startswith("#"):
            c = line.rstrip("\n").split("\t")
            builds[c[1]] = (c[0], c[4])
    builds.setdefault("783384306294", ("LH53292", "LH53292/build_lh53292.py"))
    prods, parts = catalog()
    out = []
    for uid, m in models.items():
        if uid not in builds:            # e.g. Kranz (~/3d/kranz has its own pipeline)
            continue
        code, build = builds[uid]
        brand = "EGLO" if "eglo" in build.lower() else m["title"].split()[0]
        p = next((p for p in prods if (p.get("sku") or "") == code or re.search(
            r"(?<![0-9A-Za-z])" + re.escape(code) + r"(?![0-9A-Za-z])", p["title"])), None)
        cats = {parts.get(int(u), "?") for u in json.loads(p["partuids"])} if p else set()
        out.append(dict(uid=uid, code=code, build=build, brand=brand, size=m.get("size", ""),
                        url=(p or {}).get("url", "https://moonlight-kg.store"),
                        mount=MOUNT_FIX.get(code, mount_of(cats)),
                        poster=os.path.join(WEB, m["poster"].split("?")[0])))
    return out


def latin(s):
    return re.sub(r"[^A-Za-z0-9_]+", "_", s).strip("_")


def run(r, render):
    fname = latin(r["code"])
    stage = os.path.join(STAGE, fname)
    log = []
    p = subprocess.run([BL, "-b", "--factory-startup", "-P", os.path.join(ROOT, "export_pack.py"), "--",
                        os.path.join(ROOT, r["build"]), r["code"], stage, r["mount"]],
                       capture_output=True, text=True, errors="replace")
    if "PACK_DONE" not in p.stdout:
        return r["code"], "EXPORT_FAIL", (p.stdout[-1200:] + p.stderr[-600:])
    log += [l for l in p.stdout.splitlines() if l.startswith(("PROC_UNBAKED", "MISSING_IMAGE"))]
    args = [BL, "-b", "--factory-startup", "-P", os.path.join(ROOT, "verify_pack.py"), "--", stage, r["code"]]
    if render:
        args.append("--render")
    v = subprocess.run(args, capture_output=True, text=True, errors="replace")
    log += [l for l in v.stdout.splitlines() if l.startswith("VERIFY") and "OK" not in l.split()[3:4]]
    ok = "VERIFY_RESULT %s OK" % r["code"] in v.stdout

    info = json.load(open(os.path.join(stage, "pack.json"), encoding="utf-8"))
    lo, hi = info["bbox"]
    dims = " × ".join(str(round((b - a) * 1000)) for a, b in zip(lo, hi))
    with open(os.path.join(stage, "README.txt"), "w", encoding="utf-8-sig") as f:
        f.write(README.format(brand=r["brand"], code=r["code"], fname=fname, url=r["url"], size=r["size"],
                              dims=dims, mount_text=MOUNT_TEXT[info["mount"]], n_lights=len(info["lights"]),
                              site="https://moonlight-kg.store"))
    from PIL import Image
    im = Image.open(r["poster"]).convert("RGBA")
    bg = Image.new("RGB", im.size, (255, 255, 255)); bg.paste(im, mask=im.split()[3])
    bg.save(os.path.join(stage, "preview.jpg"), quality=88)

    folder = "Moonlight_%s_%s" % (latin(r["brand"]), fname)
    zpath = os.path.join(OUT, folder + "_3d.zip")
    with zipfile.ZipFile(zpath, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for dp, _, files in os.walk(stage):
            for fn in sorted(files):
                if fn == "pack.json":
                    continue
                full = os.path.join(dp, fn)
                z.write(full, os.path.join(folder, os.path.relpath(full, stage)))
    return r["code"], "OK" if ok else "VERIFY_BAD", "\n".join(log), {
        "zip": os.path.basename(zpath), "bytes": os.path.getsize(zpath), "mount": info["mount"],
        "dims": dims, "lights": len(info["lights"]), "tris": info["tris"], "uid": r["uid"], "brand": r["brand"]}


def main():
    a = sys.argv[1:]
    jobs = int(a[a.index("-j") + 1]) if "-j" in a else 4
    render = "--render" in a
    skip_i = {a.index("-j") + 1} if "-j" in a else set()
    want = {x for i, x in enumerate(a) if not x.startswith("-") and i not in skip_i}
    todo = [r for r in rows() if not want or r["code"] in want]
    os.makedirs(OUT, exist_ok=True)
    reg_path = os.path.join(OUT, "packs.json")
    reg = json.load(open(reg_path, encoding="utf-8")) if os.path.exists(reg_path) else {}
    with cf.ThreadPoolExecutor(jobs) as ex:
        for res in ex.map(lambda r: run(r, render), todo):
            code, status, log = res[:3]
            print(status, code, (res[3]["zip"] + " %.1f MB" % (res[3]["bytes"] / 1e6)) if len(res) > 3 else "", flush=True)
            if log:
                print("   ", log.replace("\n", "\n    "), flush=True)
            if len(res) > 3:
                reg[code] = dict(res[3], status=status)
                json.dump(reg, open(reg_path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    bad = [c for c, v in reg.items() if v["status"] != "OK"]
    print("DONE", len(reg), "packs, not OK:", bad)


if __name__ == "__main__":
    main()
