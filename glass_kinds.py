"""List glass kinds per model from stage/*/pack.json -> pick pilot-2 candidates."""
import json, os, collections
STAGE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "_local", "packs", "stage")
by = collections.defaultdict(list)
for code in sorted(os.listdir(STAGE)):
    p = os.path.join(STAGE, code, "pack.json")
    if not os.path.exists(p):
        continue
    for m in json.load(open(p, encoding="utf-8"))["materials"]:
        g = m.get("glass")
        if g:
            key = "%s/%s%s" % (g["kind"], g["shape"], "/thin" if g["thin"] else "")
            by[key].append("%s:%s" % (code, m["name"].replace(code + "_", "")))
for k in sorted(by, key=lambda k: -len(by[k])):
    print("%-22s %3d  %s" % (k, len(by[k]), " ".join(by[k][:6])))
