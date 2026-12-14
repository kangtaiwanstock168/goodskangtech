#!/usr/bin/env python3
"""把 WKI 照片對應（維基條目/Commons 檔案）批次查成縮圖 URL，寫入 src/wkurls.js。
用法：python3 trip-src/gen-wkurls.py（在 repo 根目錄或 trip-src 皆可）
查不到真實照片（無條目圖、只有 logo/地圖）的鍵不寫入，前端留「真實照片確認中」佔位。"""
import re, glob, os, json, collections, time, urllib.request, urllib.parse

HERE = os.path.dirname(os.path.abspath(__file__))
keys = {}
# 照 template.html 的載入順序解析，後面的覆寫（extra27）才會贏
order = ['data', 'extra', 'cities', 'extra2', 'imgdata'] + [f'extra{i}' for i in range(3, 28)] + ['scenes', 'logic', 'links', 'stick', 'handlers']
files = [os.path.join(HERE, 'src', n + '.js') for n in order]
files += [f for f in sorted(glob.glob(os.path.join(HERE, 'src', '*.js')))
          if f not in files and not f.endswith('wkurls.js')]
for f in files:
    if f.endswith('wkurls.js'):
        continue
    s = open(f, encoding='utf-8').read()
    for k, v in re.findall(r"""['"]([^'"]+\|[^'"]+)['"]\s*:\s*['"]([a-z]:[^'"]+)['"]""", s):
        keys[k] = v
    for k, v in re.findall(r"""WKI\[['"]([^'"]+)['"]\]\s*=\s*['"]([a-z]:[^'"]+)['"]""", s):
        keys[k] = v

langmap = {'j': 'ja', 'z': 'zh', 'e': 'en'}
by = collections.defaultdict(set)
for v in keys.values():
    p, t = v.split(':', 1)
    by[p].add(t.rstrip('*'))

def get(u):
    req = urllib.request.Request(u, headers={'User-Agent': 'goodskang-trip-photo-gen/1.0'})
    return json.load(urllib.request.urlopen(req, timeout=30))

thumb = {}
for p, titles in by.items():
    titles = sorted(titles)
    for i in range(0, len(titles), 40):
        chunk = titles[i:i + 40]
        if p == 'c':
            u = ("https://commons.wikimedia.org/w/api.php?action=query&prop=imageinfo"
                 "&iiprop=url&iiurlwidth=800&format=json&titles=" + urllib.parse.quote('|'.join(chunk)))
            d = get(u)
            for pg in d['query']['pages'].values():
                ii = (pg.get('imageinfo') or [{}])[0]
                thumb[(p, pg['title'])] = ii.get('thumburl', '')
        else:
            u = (f"https://{langmap[p]}.wikipedia.org/w/api.php?action=query&prop=pageimages"
                 "&format=json&pithumbsize=800&redirects=1&titles=" + urllib.parse.quote('|'.join(chunk)))
            d = get(u)
            q = d['query']
            alias = {}
            for n in q.get('normalized', []):
                alias[n['to']] = n['from']
            for r in q.get('redirects', []):
                alias[r['to']] = r['from']
            for pg in q['pages'].values():
                src = (pg.get('thumbnail') or {}).get('source', '')
                thumb[(p, pg['title'])] = src
                if pg['title'] in alias:
                    thumb[(p, alias[pg['title']])] = src
        time.sleep(0.2)

def bad(u):
    u = (u or '').lower()
    return (not u) or '.svg' in u or 'logo' in u or 'location_map' in u or 'locator' in u

out = {}
for k, v in sorted(keys.items()):
    u = thumb.get((v[0], v[2:].rstrip('*')), '')
    if not bad(u):
        out[k] = u.split('?')[0]

path = os.path.join(HERE, 'src', 'wkurls.js')
with open(path, 'w', encoding='utf-8') as fh:
    fh.write('/* 自動產生：python3 trip-src/gen-wkurls.py（WKI -> 維基真實照片縮圖 URL；查不到的不在此表，前端留佔位） */\n')
    fh.write('const WKURL=' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n')
print(f'keys {len(keys)} with-photo {len(out)} blank {len(keys) - len(out)} -> {path} {os.path.getsize(path)} bytes')
print('blank:', [k for k in keys if k not in out])
