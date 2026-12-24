# Pictures for the cube's later scenes. Usage: tools-cube-scenes.py counter.png outdir
# pickup: the courier in the merchant's shop (another corner of it). door: the customer and the courier's arm, in layers.
import sys,numpy as np,cv2
from PIL import Image
cn,out=sys.argv[1:];N=1200;P='public/photos/';f=lambda i:np.asarray(i).astype(np.float32)/255
sv=lambda a,n,q=86:Image.fromarray((np.clip(a,0,1)*255).astype(np.uint8)).save(out+'/'+n,quality=q,alpha_quality=92,method=6)
s=Image.open(P+'shop-bgl.webp').convert('RGB').crop((668,80,1609,1021)).resize((N,N),Image.LANCZOS);b=cv2.GaussianBlur(f(s),(0,0),2.6)*np.array([1.02,.985,.94],np.float32)*.86;sv(b,'pick-bg.webp')
c=Image.open(P+'courier-fg.webp').convert('RGBA');a=np.asarray(c).copy();al=a[...,3].astype(np.float32)
m=np.ones(al.shape,np.float32);m[585:,:150]=0;m=cv2.GaussianBlur(m,(0,0),2);a[...,3]=(al*m).astype(np.uint8);k=1.17;c=Image.fromarray(a).resize((int(c.width*k),int(c.height*k)),Image.LANCZOS)
X,Y=-55,125;L=np.zeros((N,N,4),np.float32);q=f(c);x0,x1=max(X,0),min(X+c.width,N);y1=min(Y+c.height,N);L[Y:y1,x0:x1]=q[0:y1-Y,x0-X:x1-X]
col=L[...,:3]*np.array([1.02,.985,.93],np.float32)*np.linspace(1.03,.84,N)[:,None,None];A=L[...,3:];C=f(Image.open(cn).convert('RGBA').resize((N,N)));CA=C[...,3:]
o=col*A*(1-CA)+C[...,:3]*CA;oa=A*(1-CA)+CA;sv(np.dstack([np.where(oa>.004,o/np.maximum(oa,.004),0),oa]),'pick-fg.webp',88);t=b*(1-oa)+o;B=f(Image.open(cn.replace('c.png','b.png')).convert('RGBA').resize((N,N)));t=t*(1-B[...,3:])+B[...,:3]*B[...,3:]
sv(cv2.resize(t,(900,900),interpolation=cv2.INTER_AREA),'pick-s.webp',82)
sq=lambda n,mode:Image.open(P+n+'.webp').convert(mode).crop((0,0,1021,1021)).resize((N,N),Image.LANCZOS)
g=cv2.GaussianBlur(f(sq('door-bgl','RGB')),(0,0),1.4)*.92;sv(g,'door-bg.webp');w=f(sq('door-fg','RGBA'));sv(w,'door-fg.webp',88);r=f(sq('door-arm','RGBA'));sv(r,'door-arm.webp',88)
t=g*(1-w[...,3:])+w[...,:3]*w[...,3:];t=t*(1-r[...,3:])+r[...,:3]*r[...,3:];sv(cv2.resize(t,(900,900),interpolation=cv2.INTER_AREA),'door-s.webp',82)
