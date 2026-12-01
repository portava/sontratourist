#!/usr/bin/env python3
"""
Son Tra Tourist redesign: download every photo and build them into the page.

Usage (on any computer with internet and Python 3):
    python3 embed_photos.py sontratourist-redesign.html
Creates: sontratourist-redesign-with-photos.html  (one file, photos inside, works offline)
"""
import base64, json, re, sys, urllib.parse, urllib.request

SRC = sys.argv[1] if len(sys.argv) > 1 and not sys.argv[1].startswith("--") else "sontratourist-redesign.html"
OUT = SRC.replace(".html", "-with-photos.html")
FAKE = "--fake" in sys.argv          # test mode: no internet needed
UA = {"User-Agent": "SonTraTouristSiteBuilder/1.0 (photo embed script)"}

def get(url):
    if FAKE:
        return b"\x89PNG fake", "image/png"
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read(), r.headers.get_content_type()

def data_uri(url):
    body, ctype = get(url)
    if not ctype.startswith("image/"):
        ctype = "image/webp" if url.endswith(".webp") else "image/jpeg"
    return f"data:{ctype};base64," + base64.b64encode(body).decode()

html = open(SRC, encoding="utf-8").read()
embed, failed = {}, []

# 1. Your own photos from sontratourist.com
for name in sorted(set(re.findall(r'sontratourist\.com/assets/([\w.-]+\.(?:webp|jpe?g|png))', html))):
    try: embed[name] = data_uri("https://sontratourist.com/assets/" + name); print("ok   ", name)
    except Exception as e: failed.append((name, e))

# 2. Unsplash photos (one 1200px copy each)
for pid in sorted(set(re.findall(r'photo-(\d{10,}-[0-9a-f]{6,})', html)) | set(re.findall(r'UNSP?\("(\d{10,}-[0-9a-f]{6,})"', html))):
    try: embed[pid] = data_uri(f"https://images.unsplash.com/photo-{pid}?auto=format&fit=crop&w=1200&q=65&fm=jpg"); print("ok   ", pid)
    except Exception as e: failed.append((pid, e))

# 3. Wikipedia landmark photos
wiki = dict(re.findall(r'(\w+):"((?:en|vi)/[^"]+)"', html[html.index("const WIKI = {"):html.index("const wikiCache")]))
for key, path in wiki.items():
    lang, title = path.split("/", 1)
    try:
        meta = json.loads(get(f"https://{lang}.wikipedia.org/api/rest_v1/page/summary/{urllib.parse.quote(title)}")[0]) if not FAKE else {"thumbnail": {"source": "x/320px-y.jpg"}}
        th = (meta.get("thumbnail") or {}).get("source"); orig = (meta.get("originalimage") or {}).get("source")
        for u in [th and re.sub(r'/\d+px-', '/1000px-', th), orig, th]:
            if not u: continue
            try: embed["wiki:" + key] = data_uri(u); print("ok    wiki", key); break
            except Exception: continue
        else: failed.append(("wiki " + key, "no photo in article"))
    except Exception as e: failed.append(("wiki " + key, e))

# --- write the photos into the page ---
def static(m):
    url = m.group(0)
    k = re.search(r'photo-(\d{10,}-[0-9a-f]{6,})', url) or re.search(r'assets/([\w.-]+)$', url.split("?")[0])
    return embed.get(k.group(1), url) if k else url
html = re.sub(r'https://images\.unsplash\.com/photo-[^"\'\s)\\`]+', static, html)
html = re.sub(r'https://sontratourist\.com/assets/[\w.-]+\.(?:webp|jpe?g|png)', static, html)
# photos built by the page's scripts
html = re.sub(r'ORIG\s*\+\s*"([\w.-]+)"', r'(EMBED["\1"]||ORIG+"\1")', html)
html = re.sub(r'\$\{ORIG\}([\w.-]+\.(?:webp|jpe?g|png))', r'${EMBED["\1"]||ORIG+"\1"}', html)
html = html.replace('const UNS = (id, w) => `', 'const UNS = (id, w) => EMBED[id] || `')
html = html.replace('function wikiPhoto(k){\n', 'function wikiPhoto(k){\n  if (EMBED["wiki:" + k]) return Promise.resolve({ big: EMBED["wiki:" + k] });\n', 1)
html = html.replace('<body>', '<body>\n<script>window.EMBED = ' + json.dumps(embed) + ';</script>', 1)
open(OUT, "w", encoding="utf-8").write(html)

print(f"\nSaved {OUT}  ({len(html)//1024} KB, {len(embed)} photos inside)")
for k, e in failed: print("could not download:", k, "-", e)
