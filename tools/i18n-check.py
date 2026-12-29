#!/usr/bin/env python3
"""Lists Arabic texts of the app that the English dictionary does not cover yet. python3 tools/i18n-check.py [server]"""
import re,sys,json,subprocess,os,glob
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
AR=re.compile('[\u0621-\u064a]');Q=re.compile(r'"((?:[^"\\\n]|\\.)*)"|\'((?:[^\'\\\n]|\\.)*)\'|`((?:[^`\\]|\\.)*)`')
lits=lambda s:[next(x for x in m.groups() if x is not None) for m in Q.finditer(s)]
out=set()
def add(p):
    # every run of text between quotes / tags, whatever the code around it looks like
    p=re.sub(r'\\u([0-9a-fA-F]{4})',lambda m:chr(int(m[1],16)),p);p=re.sub('[\ud800-\udfff]','',p).replace('\\n','<').replace("\\'","\u2019").replace('\\"','<').replace('&quot;','<')
    p=re.sub(r'/(?:[^/\\\n<>"\' ]|\\.)*[\u0621-\u064a](?:[^/\\\n]|\\.)*/[gimu]*(?=[.,)])',' " ',p)
    for t in re.split(r'["`\'<>\n]|\$\{',p):
        t=re.sub(r'\s+',' ',t).strip()
        if AR.search(t) and not re.search(r'[{}=\\\[\]|]',t) and len(t)<700: out.add(t)
if 'server' in sys.argv:
    # Crm.js talks to the staff in the dashboard only (Arabic)
    fs=[f for f in glob.glob(R+'apps-script/*.js') if not re.search(r'Seed|Benchmark|Diag|Assistant|I18n|/Crm\.js',f)]
    for f in fs:
        add(re.sub(r'(?m)(^|[;}\s])//.*$','',re.sub(r'/\*.*?\*/','',open(f).read(),flags=re.S)))
else:
    for f in ['Index','Register','Merchant','Courier','CourierJs','Assets']:
        s=open(R+'apps-script/'+f+'.html').read()
        s=re.sub(r'<style.*?</style>','',s,flags=re.S);s=re.sub(r'<script id="ogLangEngine">.*?</script>','',s,flags=re.S)
        for m in re.finditer(r'<script[^>]*>(.*?)</script>',s,re.S):
            add(re.sub(r'/\*.*?\*/','',m[1],flags=re.S))
        for p in re.split(r'<!--.*?-->',re.sub(r'<script.*?</script>','',s,flags=re.S),flags=re.S): add(p)
js='''const fs=require('fs');eval(fs.readFileSync('src/index/ogI18nCore.js','utf8')+';global.mk=ogI18nMake_');const tr=mk(fs.readFileSync('apps-script/I18nEn.html','utf8').replace(/<\\/?script[^>]*>/g,''));
const L=JSON.parse(fs.readFileSync(0));let n=0;for(const s of L){if(s.length<2)continue;const r=tr(s);if(/[\\u0621-\\u064a]/.test(r)){n++;console.log(s)}}console.error(L.length+' texts, '+n+' left')'''
r=subprocess.run(['node','-e',js],input=json.dumps(sorted(out)),text=True,cwd=R,stdout=subprocess.PIPE,stderr=subprocess.DEVNULL if 'gate' in sys.argv else None)
if 'gate' not in sys.argv: print(r.stdout,end='')
else:
    # new text without an English line stops the tests and the publish; src/i18n/ignore.txt holds names and admin-only texts
    ok=set(open(R+'src/i18n/ignore.txt').read().split('\n'));new=[l for l in r.stdout.split('\n') if l and l not in ok]
    if r.returncode or new: print('\u274c نصوص جديدة من غير ترجمة إنجليزي (ضيفها في src/i18n/en.tsv وشغّل tools/build-parts-all.sh):');print('\n'.join(new));sys.exit(1)
