# Puts the merchant in a his own shop (shelves and clothes, the background Esraa chose). Usage: tools-cube-shop.py man.png shop.jpg counter.png boxes.png outdir
# Background: public/photos/shop-bgl.webp (the shop without the person). Counter and parcels are 3D renders.
import sys,numpy as np,cv2
from PIL import Image
man,sh,cn,bx,out=sys.argv[1:];N=1200;f=lambda i:np.asarray(i).astype(np.float32)/255
s=Image.open(sh).convert('RGB');W,H=s.size;s=s.crop((40,80,40+H-80,H)).resize((N,N),Image.LANCZOS);b=f(s);b=cv2.GaussianBlur(b,(0,0),1.6)
g=b.mean(2,keepdims=True);b=b*np.array([1.02,.985,.94],np.float32)*.9
Image.fromarray((np.clip(b,0,1)*255).astype(np.uint8)).save(out+'/shop-bg.webp',quality=86,method=6)
m=Image.open(man);k=1.32;m=m.resize((int(m.width*k),int(m.height*k)),Image.LANCZOS);X,Y=215,112
L=np.zeros((N,N,4),np.float32);a=f(m);x0,y0=max(X,0),max(Y,0);x1,y1=min(X+m.width,N),min(Y+m.height,N);L[y0:y1,x0:x1]=a[y0-Y:y1-Y,x0-X:x1-X]
c=L[...,:3]*np.array([1.02,.985,.93],np.float32);sh_=np.linspace(1.04,.8,N)[:,None,None];xx=np.arange(N)[None,:,None];c=np.clip(c*sh_*(1.03-.14*np.clip((xx-300)/600,0,1)),0,1);A=L[...,3:]
rim=np.clip(A-cv2.GaussianBlur(np.roll(A,(9,-7),(0,1)),(0,0),5)[...,None],0,1);c=np.clip(c+rim*np.array([1.,.86,.66],np.float32)*.3,0,1)
C=f(Image.open(cn).convert('RGBA').resize((N,N)));CA=C[...,3:];edge=int(np.argmax(CA[:,N//2,0]>.5));print('counter from',edge)
hand=np.zeros((N,N),np.float32);hx=X+int(455*k);hand[edge-20:,hx:]=1;hand=cv2.GaussianBlur(hand,(0,0),4)[...,None]*A
sd=np.zeros((N,N),np.float32);ha=hand[...,0];sd=cv2.GaussianBlur(np.roll(ha,(7,5),(0,1)),(0,0),8)*.75;cc=C[...,:3]*(1-sd[...,None])
o=c*A*(1-CA)+cc*CA;oa=A*(1-CA)+CA;o=o*(1-hand)+c*hand;oa=np.maximum(oa,hand)
rgb=np.where(oa>.004,o/np.maximum(oa,.004),0);save=lambda r,al,n:Image.fromarray((np.clip(np.dstack([r,al]),0,1)*255).astype(np.uint8),'RGBA').save(out+'/'+n,quality=88,alpha_quality=92,method=6)
save(rgb,oa,'shop-fg.webp');B=f(Image.open(bx).convert('RGBA').resize((N,N)));save(B[...,:3],B[...,3:],'shop-box.webp')
t=b*(1-oa)+o;t=t*(1-B[...,3:])+B[...,:3]*B[...,3:];Image.fromarray((np.clip(t,0,1)*255).astype(np.uint8)).save(sys.argv[1].replace('man.png','comp.jpg'),quality=92)
