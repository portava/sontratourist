#!/usr/bin/env python3
"""
Rebuild assets/roads.json: the real driving roads the itinerary maps follow.

Run from the repository root after adding or changing a tour, a transfer or a landmark:
    python3 tools/build_roads.py

It reads the landmarks (LM) and every tour/transfer stop list from assets/site.js,
asks the public OSRM route planner (OpenStreetMap data) for the driving road of each
leg, simplifies the lines, and writes assets/roads.json. Ba Na Hills summit stops are
reached by cable car from the "banacable" station, and joined on foot at the top.
"""
import json, math, re, subprocess, time, urllib.request

SITE, OUT = "assets/site.js", "assets/roads.json"
SUMMIT = {"bana", "golden", "gardens", "french"}   # Ba Na Hills top: cable car only
UA = {"User-Agent": "sontratourist-route-builder/1.0"}

js = open(SITE, encoding="utf-8").read()
data = json.loads(subprocess.check_output(["node", "-e", """
const s = require("fs").readFileSync(process.argv[1], "utf8");
const LM = eval("(" + s.match(/const LM = (\\{[\\s\\S]*?\\n\\});/)[1] + ")");
const stops = [...s.matchAll(/stops:(\\[[^\\]]*\\])/g)].map(m => eval(m[1]));
console.log(JSON.stringify({ LM, stops }));""", SITE]))
LM = data["LM"]
legs = []
for st in data["stops"]:
    for a, b in zip(st, st[1:]):
        if f"{a}>{b}" not in legs: legs.append(f"{a}>{b}")

def ll(k): return [LM[k][1], LM[k][0]]
def rnd(cs): return [[round(x, 5), round(y, 5)] for x, y in cs]
def simplify(pts, tol=6.0):          # Douglas-Peucker, tolerance in metres
    if len(pts) < 3: return pts
    lat0 = math.radians(pts[0][1]); P = [(x * 111320 * math.cos(lat0), y * 110540) for x, y in pts]
    keep = [False] * len(pts); keep[0] = keep[-1] = True; stack = [(0, len(pts) - 1)]
    while stack:
        a, b = stack.pop(); (ax, ay), (bx, by) = P[a], P[b]; dx, dy = bx - ax, by - ay; L = math.hypot(dx, dy) or 1e-9
        best, bi = 0, None
        for i in range(a + 1, b):
            d = abs(dy * P[i][0] - dx * P[i][1] + bx * ay - by * ax) / L
            if d > best: best, bi = d, i
        if bi is not None and best > tol: keep[bi] = True; stack += [(a, bi), (bi, b)]
    return [p for p, k in zip(pts, keep) if k]
cache = {}
def road(a, b):
    if (a, b) not in cache:
        A, B = LM[a], LM[b]
        url = f"https://router.project-osrm.org/route/v1/driving/{A[1]},{A[0]};{B[1]},{B[0]}?overview=full&geometries=geojson"
        j = json.load(urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30))
        cache[(a, b)] = j["routes"][0]["geometry"]["coordinates"]
        print(f"  road {a} > {b}: {j['routes'][0]['distance'] / 1000:.1f} km")
        time.sleep(1.1)                 # be polite to the free public server
    return ["road", rnd([ll(a)] + simplify(cache[(a, b)]) + [ll(b)])]

out = {}
for leg in legs:
    a, b = leg.split(">")
    if a == "banacable" and b in SUMMIT: parts = [["cable", rnd([ll(a), ll(b)])]]
    elif a in SUMMIT and b in SUMMIT: parts = [["walk", rnd([ll(a), ll(b)])]]
    elif b in SUMMIT: parts = [road(a, "banacable"), ["cable", rnd([ll("banacable"), ll(b)])]]
    elif a in SUMMIT: parts = [["cable", rnd([ll(a), ll("banacable")])], road("banacable", b)]
    else: parts = [road(a, b)]
    out[leg] = parts
json.dump(out, open(OUT, "w"), separators=(",", ":"))
print(f"Saved {OUT}: {len(out)} legs")
