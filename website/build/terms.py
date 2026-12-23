# Reads the real terms from the app and writes content/terms.json (ar + en). Run it again when the terms change in the app.
import re,json,os
R=os.path.join(os.path.dirname(__file__),'..','..');s=open(R+'/apps-script/Index.html',encoding='utf8').read()
tr=dict(l.rstrip('\n').split('\t')[:2] for l in open(R+'/src/i18n/en.tsv',encoding='utf8') if '\t' in l)
tr.update({'- لو لغيت بعد قبول المندوب: غرامة 20 ج.':'- If you cancel after the courier accepts: a 20 EGP fine.','- المعاينة عند الاستلام متاحة.':'- Inspection on delivery is available.','- مسابقات التجار: أسبوعياً (من السبت للخميس) كل تاجر يوصل 50 أوردر متسلّم ياخد 100 ج. وشهرياً 500 أوردر = 1000 ج. للإدارة الحق توقف المسابقات أو تغيرها.':'- Merchant contests: weekly (Saturday to Thursday), every merchant who reaches 50 delivered orders gets 100 EGP. Monthly, 500 orders = 1000 EGP. Management may stop or change the contests.','- الشكاوى من «حسابي».':'- Complaints are sent from “My account”.','- الدعم متاح على واتساب 24 ساعة.':'- Support is available on WhatsApp 24 hours a day.','- بونص: 100 ج لما توصل 15 أوردر في اليوم.':'- Bonus: 100 EGP when you deliver 15 orders in a day.'})
FIX={'رسوم المرتجع على التاجر 60 ج (50 ليك).':'رسوم المرتجع على التاجر 75 ج (60 ليك).','الحد الأقصى 6 أوردرات في الرحلة.':'الحد الأقصى 10 أوردرات في الرحلة (عجلة 5، مشي 3).'}
FE={'60 EGP (50 for you)':'75 EGP (60 for you)','60 EGP (50 yours)':'75 EGP (60 yours)'}
out={};miss=[]
for k,i in(('merchant','tm'),('personal','tp'),('courier','tc')):
    t=re.search(r'id="og662'+i+r'">(.*?)</script>',s,re.S)[1];secs=[]
    for l in t.strip().split('\n')[1:]:
        l=l.strip()
        if not l:continue
        e=tr.get(l)
        if not e:miss.append(l);e=l
        a=l
        for x,y in FIX.items():a=a.replace(x,y)
        if a!=l:e=e.replace('The maximum is 6 orders per trip','The maximum is 10 orders per trip (5 by bicycle, 3 on foot)').replace('60 EGP (50 for you)','75 EGP (60 for you)')
        if not l.startswith('-') and (re.match(r'\S+اً: |أحكام عامة',l)):secs.append({'h':[re.sub(r'^\S+اً: ','',a),re.sub(r'^(\w+|\d+[.)]?)[:.] ','',e).capitalize().replace('ordergy','ORDERGY')],'l':[]})
        else:secs[-1]['l'].append([re.sub(r'^- ','',a).replace(' .','.'),re.sub(r'^- ','',e).replace(' .','.')])
    out[k]=secs
print('missing',len(miss),miss[:5]);json.dump(out,open(R+'/website/content/terms.json','w',encoding='utf8'),ensure_ascii=False,indent=1);print({k:[x['h'] for x in v] for k,v in out.items()}['courier'])
