#!/usr/bin/env python3
"""阿康的旅遊 App 組檔腳本：把 template.html 裡的 %%名稱%% 換成 src/ 對應的 JS 片段，輸出單一檔案。
用法（在 repo 根目錄）：python3 trip-src/build.py            → 輸出 trip-src/dist/index.html（不會動到正式站）
                       python3 trip-src/build.py --staging  → 輸出 trip-staging/index.html（push 到 main 後會跑測試閘門，全過才上線）
"""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
PARTS = [('DATA','data'),('EXTRA','extra'),('SCENES','scenes'),('LOGIC','logic'),('LINKS','links'),('CITIES','cities'),('EXTRA2','extra2'),('STICK','stick'),('HANDLERS','handlers'),('IMGDATA','imgdata'),('WKURLS','wkurls'),('EXTRA3','extra3'),('EXTRA4','extra4'),('EXTRA5','extra5'),('EXTRA6','extra6'),('EXTRA7','extra7'),('EXTRA8','extra8'),('EXTRA9','extra9'),('EXTRA10','extra10'),('EXTRA11','extra11'),('EXTRA12','extra12'),('EXTRA13','extra13'),('EXTRA14','extra14'),('EXTRA15','extra15'),('EXTRA16','extra16'),('EXTRA17','extra17'),('EXTRA18','extra18'),('EXTRA19','extra19'),('EXTRA20','extra20'),('EXTRA21','extra21'),('EXTRA22','extra22'),('EXTRA23','extra23'),('EXTRA24','extra24'),('EXTRA25','extra25'),('EXTRA26','extra26'),('EXTRA27','extra27')]
t = open(os.path.join(HERE, 'template.html'), encoding='utf-8').read()
for key, name in PARTS:
    mark = '%%' + key + '%%'
    if mark not in t: sys.exit(f'範本裡找不到 {mark}')
    t = t.replace(mark, open(os.path.join(HERE, 'src', name + '.js'), encoding='utf-8').read())
if '%%' in t and any(('%%'+k+'%%') in t for k,_ in PARTS): sys.exit('還有沒換掉的片段標記')
out = os.path.join(HERE, '..', 'trip-staging', 'index.html') if '--staging' in sys.argv else os.path.join(HERE, 'dist', 'index.html')
os.makedirs(os.path.dirname(out), exist_ok=True)
open(out, 'w', encoding='utf-8').write(t)
print(os.path.relpath(out, os.path.join(HERE, '..')), len(t.encode('utf-8')), 'bytes')
