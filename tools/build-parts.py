#!/usr/bin/env python3
"""Source-of-truth for the big courier parts lives in src/<part>/NNN-<topic>-<id>.html (small chunks).
  python3 tools/build-parts.py          # concatenate chunks -> apps-script/CourierJs.html, CourierCss.html
  python3 tools/build-parts.py --check  # fail if apps-script/*.html differ from the chunks
  python3 tools/build-parts.py --split  # ONE-TIME: cut the current apps-script file into chunks
Runtime is unchanged: Apps Script still serves the single built file (ogSplitPart reads it by name)."""
import re,sys,os,glob
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));A=R+'/apps-script';S=R+'/src'
PARTS={'CourierJs':'courier-js','CourierCss':'courier-css'}
TOPICS=[('chat','chat|Chat|Seen|og42c|og44'),('home','Home|home|ch7|ch8|Ds26|Hold|hold|Earn|E26|strip|Sk26|Dash|CH26'),('trip','Trip|trip|Route|route|Nav|Cur'),('notif','Notif|notif|Bell|inbox'),('account','Acc|acc|Profile|profile|Photo|photo|Veh|Terms|Complaint|Perm|Gate|Geo|Loc'),]
def topic(blk):
    head=blk[:400]
    m=re.match(r'<(script|style)[^>]*?id="([^"]+)"',head)
    key=m.group(2) if m else ''
    for t,p in TOPICS:
        if key and m and re.search(p,key): return t,key
    if not key:
        f=re.search(r'function\s+([A-Za-z_]\w*)',blk)
        key=f.group(1) if f else ''
    return 'core',key
def blocks(s):
    out=[];i=0
    for m in re.finditer(r'<(script|style)\b[^>]*>.*?</\1>[ \t]*\r?\n?',s,re.S):
        if m.start()>i: out.append(s[i:m.start()])
        out.append(m.group(0));i=m.end()
    if i<len(s):out.append(s[i:])
    return out
def split():
    for part,d in PARTS.items():
        s=open(f'{A}/{part}.html').read();os.makedirs(f'{S}/{d}',exist_ok=True)
        for f in glob.glob(f'{S}/{d}/*.html'):os.remove(f)
        chunks=[];cur=None;curt=None;first=None
        for b in blocks(s):
            t,k=topic(b) if b.lstrip().startswith('<') else (curt or 'core','')
            if cur is not None and (t==curt or not b.lstrip().startswith('<')) and sum(map(len,cur))<60000: cur.append(b)
            else:
                if cur is not None:chunks.append((curt,first,''.join(cur)))
                cur=[b];curt=t;first=k
        chunks.append((curt,first,''.join(cur)))
        for n,(t,k,txt) in enumerate(chunks):
            name=f'{n:03d}-{t}'+(f'-{re.sub(r"[^A-Za-z0-9]","",k)[:24]}' if k else '')+'.html'
            open(f'{S}/{d}/{name}','w').write(txt)
        print(part,len(chunks),'chunks')
def index():
    o=['# خريطة ملفات المصدر (مولَّدة: python3 tools/build-parts.py --index)','','عدّل ملف صغير في `src/` ثم شغّل `python3 tools/build-parts.py` ليتولّد `apps-script/*.html`.','']
    for part,d in PARTS.items():
        o+=[f'## {part} (src/{d}/)','','| ملف | حجم | blocks | ids |','|---|---|---|---|']
        for f in sorted(glob.glob(f'{S}/{d}/*.html')):
            t=open(f).read();ids=re.findall(r'<(?:script|style)[^>]*?id="([^"]+)"',t)
            o.append(f'| {os.path.basename(f)} | {len(t)} | {len(blocks(t))} | {", ".join(ids[:6])}{" …" if len(ids)>6 else ""} |')
        o.append('')
    open(R+'/docs/CHUNKS.md','w').write('\n'.join(o));print('docs/CHUNKS.md')
def build(check):
    bad=0
    for part,d in PARTS.items():
        txt=''.join(open(f).read() for f in sorted(glob.glob(f'{S}/{d}/*.html')))
        cur=open(f'{A}/{part}.html').read()
        if check:
            if txt!=cur: print('OUT OF DATE:',part);bad=1
        else: open(f'{A}/{part}.html','w').write(txt);print('built',part,len(txt))
    sys.exit(bad)
if '--index' in sys.argv: index()
elif '--split' in sys.argv: split()
else: build('--check' in sys.argv)
