"""Upload designers' ZIPs (web/_local/packs) to the GitHub release
`designer-packs` of moonlight-3d and write download fields into models.json.
   python web/publish_packs.py [CODE ...] [--no-upload]
models.json gets per model: code, brand, cat (site group), url (product page),
zip (release URL), zipSize, dims, zips {fmt: [url, size]} (split_packs.py). Commit + push models.json afterwards."""
import json
import os
import subprocess
import sys
import urllib.error
import urllib.parse
import urllib.request

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build_packs as bp  # noqa: E402

REPO = "iloveganter-cpu/moonlight-3d"
TAG = "designer-packs"
# GitHub allows 1000 assets per release: 187 models x 6 zips overflow into the next tag
TAGS = [TAG, "designer-packs-2"]
LIMIT = 1000
API = "https://api.github.com/repos/" + REPO
sys.stdout.reconfigure(encoding="utf-8")

GROUPS = [("Настенные бра", "Бра"), ("Торшеры", "Торшеры"), ("Настольные лампы", "Настольные лампы"),
          ("Софиты", "Встраиваемые"), ("Шинопровод", "Трековые"), ("Уличное освещение", "Уличные"),
          ("Светильники 220V", "Споты"), ("Подвесы", "Подвесы"), ("Люстры", "Люстры")]


def group(cats):
    for key, name in GROUPS:
        if any(c.startswith(key) for c in cats):
            return name
    return "Люстры"


def token():
    out = subprocess.run(["git", "credential", "fill"], input="protocol=https\nhost=github.com\n\n",
                         capture_output=True, text=True).stdout
    return next(l.split("=", 1)[1] for l in out.splitlines() if l.startswith("password="))


def call(method, url, tok, data=None, ctype="application/json"):
    body = json.dumps(data).encode() if isinstance(data, dict) else data
    req = urllib.request.Request(url, data=body, method=method, headers={
        "Authorization": "Bearer " + tok, "Accept": "application/vnd.github+json", "Content-Type": ctype})
    with urllib.request.urlopen(req, timeout=600) as r:
        raw = r.read()
        return json.loads(raw) if raw else None


def release(tok, tag=TAG):
    try:
        return call("GET", API + "/releases/tags/" + tag, tok)
    except urllib.error.HTTPError as e:
        if e.code != 404:
            raise
    return call("POST", API + "/releases", tok, {
        "tag_name": tag, "target_commitish": "main", "name": "3D-модели для дизайнеров",
        "body": "ZIP-пакеты моделей светильников MOONLIGHT (moonlight-kg.store): FBX, BLEND, GLB, OBJ, DAE, "
                "текстуры и скрипт материалов для 3ds Max. Бесплатно для проектов дизайнеров."})


def find_asset(tok, rel, name):
    page = 1
    while True:
        chunk = call("GET", API + "/releases/%d/assets?per_page=100&page=%d" % (rel["id"], page), tok)
        for x in chunk:
            if x["name"] == name:
                return x
        if len(chunk) < 100:
            return None
        page += 1


def mb(n):
    return ("%.1f МБ" % (n / 1e6)).replace(".", ",")


def main():
    a = sys.argv[1:]
    want = {x for x in a if not x.startswith("-")}
    upload = "--no-upload" not in a
    reg = json.load(open(os.path.join(bp.OUT, "packs.json"), encoding="utf-8"))
    rows = {r["code"]: r for r in bp.rows()}
    prods, parts = bp.catalog()
    mpath = os.path.join(bp.WEB, "models.json")
    models = json.load(open(mpath, encoding="utf8"))
    tok = token() if upload else None
    tagmap_p = os.path.join(bp.OUT, "asset_tags.json")      # zip name -> release tag
    tagmap = json.load(open(tagmap_p, encoding="utf-8")) if os.path.exists(tagmap_p) else {}
    rels, assets = {}, {}                                    # assets: name -> (asset, tag)
    if upload:
        for t in TAGS:
            rels[t] = rel = release(tok, t)
            page = 1
            while True:
                chunk = call("GET", API + "/releases/%d/assets?per_page=100&page=%d" % (rel["id"], page), tok)
                assets.update({x["name"]: (x, t) for x in chunk})
                if len(chunk) < 100:
                    break
                page += 1
        tagmap = {n: t for n, (x, t) in assets.items()}
    count = lambda t: sum(1 for x, tt in assets.values() if tt == t)
    done = 0
    for code, info in reg.items():
        if want and code not in want:
            continue
        if info["status"] != "OK":
            print("SKIP (not OK)", code); continue
        r = rows[code]
        zpath = os.path.join(bp.OUT, info["zip"])
        zips = info.get("zips") or {"all": [info["zip"], info["bytes"]]}
        if upload:
            for zname, size in zips.values():
                if zname in assets and assets[zname][0]["size"] == size and "--force" not in a:
                    continue                   # already there (re-runs resume)
                if zname in assets:
                    x, t = assets.pop(zname)
                    call("DELETE", API + "/releases/assets/%d" % x["id"], tok)
                else:
                    t = next(t for t in TAGS if count(t) < LIMIT)
                rel = rels[t]
                up = rel["upload_url"].split("{")[0] + "?name=" + urllib.parse.quote(zname)
                data = open(os.path.join(bp.OUT, zname), "rb").read()
                for attempt in range(5):           # slow uplink: retry timeouts / 5xx
                    try:
                        assets[zname] = (call("POST", up, tok, data, "application/zip"), t)
                        tagmap[zname] = t
                        break
                    except (TimeoutError, OSError, urllib.error.HTTPError) as e:
                        print("  retry", zname, e, flush=True)
                        # a half-finished upload may leave a broken asset: drop it
                        bad = find_asset(tok, rel, zname)
                        if bad:
                            call("DELETE", API + "/releases/assets/%d" % bad["id"], tok)
                else:
                    raise RuntimeError("upload failed: " + zname)
            json.dump(tagmap, open(tagmap_p, "w", encoding="utf-8"), ensure_ascii=False, indent=0)
        p = next((p for p in prods if p.get("url") == r["url"]), None)
        cats = {parts.get(int(u), "?") for u in json.loads(p["partuids"])} if p else set()
        m = models[info["uid"]]
        m.update({"code": code, "brand": r["brand"], "cat": group(cats), "url": r["url"],
                  "zip": "https://github.com/%s/releases/download/%s/%s" % (REPO, tagmap.get(info["zip"], TAG), info["zip"]),
                  "zipSize": mb(info["bytes"]), "dims": info["dims"]})
        if info.get("zips"):
            m["zips"] = {k: ["https://github.com/%s/releases/download/%s/%s" % (REPO, tagmap.get(n, TAG), n), mb(b)]
                         for k, (n, b) in info["zips"].items()}
        done += 1
        print("PUBLISHED" if upload else "LISTED", code, info["zip"], mb(info["bytes"]), m["cat"], flush=True)
        json.dump(models, open(mpath, "w", encoding="utf8"), ensure_ascii=False, indent=2)
    print("DONE", done)


if __name__ == "__main__":
    main()
