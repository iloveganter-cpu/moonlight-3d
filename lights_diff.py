"""Compare lamp points before/after a pack rebuild.
python lights_diff.py  ->  codes whose LIGHT_NN count or positions changed (>15 mm)."""
import json, os, sys

WEB = os.path.dirname(os.path.abspath(__file__))
BEFORE = os.path.join(WEB, "_local", "lights_before")
STAGE = os.path.join(WEB, "_local", "packs", "stage")


def pts(path):
    return [l["pos"] for l in json.load(open(path, encoding="utf-8"))["lights"]]


def near(a, b):
    return sum((x - y) ** 2 for x, y in zip(a, b)) ** 0.5 < 0.015


changed = []
for f in sorted(os.listdir(BEFORE)):
    code = f[:-5]
    new_p = os.path.join(STAGE, code, "pack.json")
    if not os.path.exists(new_p):
        continue
    a, b = pts(os.path.join(BEFORE, f)), pts(new_p)
    same = len(a) == len(b) and all(any(near(p, q) for q in b) for p in a)
    if not same:
        changed.append(code)
        za = sorted({round(p[2], 3) for p in a}); zb = sorted({round(p[2], 3) for p in b})
        print("%-12s %2d -> %2d lamps   z before %s   after %s" % (code, len(a), len(b), za[:6], zb[:6]))
print("CHANGED", len(changed), " ".join(changed))
