import glob,os,shutil,sys
from concurrent.futures import ProcessPoolExecutor
from comp import comp
W='/home/user/ordergy/website/public/new/ob/';N={'scooter-ar':27,'scooter-en':27,'inspect':25,'partial':25,'pin':25,'price-ar':25,'price-en':25,'money':25};ph=len(sys.argv)>1
if __name__=='__main__':
    J=[]
    for k,n in N.items():
        F=sorted((f for f in glob.glob('r/%s/o*.png'%k) if os.path.exists(f.replace('/o','/s'))),key=lambda p:float(os.path.basename(p)[1:-4]));os.makedirs(W+k,exist_ok=True)
        if not F: F=glob.glob('u/%s/o*.png'%{'i':'i','p':'p','s':'s'}[k[0]])
        if len(F)!=n: print('INCOMPLETE',k,len(F)); F=(F*n)[:n] if ph else F
        J+=[(f,W+k+'/%02d.webp'%i) for i,f in enumerate(F)]
    with ProcessPoolExecutor(4) as e: list(e.map(comp,*zip(*J)))
