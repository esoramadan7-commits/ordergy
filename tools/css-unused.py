#!/usr/bin/env python3
"""Remove CSS rules whose selectors reference a class/id that appears nowhere in the courier JS/HTML sources
(and is not a prefix-built name). usage: css-unused.py [--dry] src/courier-css/*.html"""
import re,sys,glob
dry='--dry' in sys.argv
files=[a for a in sys.argv[1:] if a!='--dry']
W=set();PRE=[]
srcs=glob.glob('src/courier-js/*.html')+glob.glob('apps-script/*.html')+glob.glob('apps-script/*.js')
for f in srcs:
    if f.endswith(('CourierCss.html',)) : continue
    t=open(f,encoding='utf-8',errors='ignore').read()
    if f.endswith('.html'): t=re.sub(r'<style[^>]*>.*?</style>','',t,flags=re.S)
    for w in re.findall(r'[A-Za-z_][\w-]*',t): W.add(w)
for f in glob.glob('src/courier-css/*.html'):
    pass
for w in W:
    if (w.endswith('-') or w.endswith('_')) and len(w)>=3: PRE.append(w)
# words used only inside CSS files themselves do not count as usage
TOK=re.compile(r'[.#]([A-Za-z_][\w-]*)')
def alive(tok):
    if tok in W: return True
    return any(tok.startswith(p) for p in PRE)
def sel_dead(sel):
    sel=re.sub(r'\[[^\]]*\]','',sel)
    sel=re.sub(r':(not|is|where|has)\(([^)]*)\)',lambda m:' '+m.group(2)+' ',sel) if False else sel
    for t in TOK.findall(sel):
        if not alive(t): return True
    return False
def split_sel(s):
    out=[];d=0;cur=''
    for ch in s:
        if ch in '([':d+=1
        if ch in ')]':d-=1
        if ch==',' and d==0: out.append(cur);cur=''
        else: cur+=ch
    out.append(cur);return out
def prune(css):
    out=[];i=0;n=len(css);removed=0
    while i<n:
        b=css.find('{',i)
        if b<0: out.append(css[i:]);break
        head=css[i:b];d=0;k=b
        while k<n:
            if css[k]=='{':d+=1
            elif css[k]=='}':
                d-=1
                if d==0:break
            k+=1
        body=css[b+1:k]
        if head.strip().startswith('@'):
            if re.match(r'\s*@(media|supports)',head):
                nb,r=prune(body);removed+=r;out.append(head+'{'+nb+'}')
            else: out.append(head+'{'+body+'}')
        else:
            sels=split_sel(head);live=[x for x in sels if not sel_dead(x)]
            if not live: removed+=1
            elif len(live)<len(sels): removed+=len(sels)-len(live);out.append(','.join(live)+'{'+body+'}')
            else: out.append(head+'{'+body+'}')
        i=k+1
    return ''.join(out),removed
tot=0;tb=0
for f in files:
    s=open(f,encoding='utf-8').read();n0=len(s);c=[0]
    def sub(m):
        nb,r=prune(m.group(2));c[0]+=r;return m.group(1)+nb+m.group(3)
    s2=re.sub(r'(<style[^>]*>)(.*?)(</style>)',sub,s,flags=re.S)
    tot+=c[0];tb+=n0-len(s2)
    if not dry: open(f,'w',encoding='utf-8').write(s2)
print('removed selectors/rules:',tot,'bytes:',tb,'(dry)' if dry else '')
