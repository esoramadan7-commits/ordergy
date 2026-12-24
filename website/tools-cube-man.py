# Cuts the merchant alone (no shop, no counter) for the cube scene. Usage: python3 tools-cube-man.py out.png
import sys,numpy as np,cv2
from PIL import Image
im=np.array(Image.open('public/photos/shop.webp').convert('RGB'));h,w=im.shape[:2]
poly=[(336,205),(330,150),(350,115),(400,95),(460,100),(500,130),(512,180),(505,230),(505,300),(530,345),(590,375),(625,430),(650,500),(700,650-15),(728,650),(790,680),(850,705),(856,745),(840,762),(760,765),(735,742),(690,738),(640,722),(600,700),(606,770),(470,775),(300,830),(300,660),(262,660),(250,500),(262,410),(300,370),(370,310),(385,280),(360,235)]
poly=[(336,205),(330,150),(350,115),(400,95),(460,100),(500,130),(512,180),(505,230),(505,300),(530,345),(590,375),(625,430),(650,500),(700,560),(728,590),(790,625),(850,650),(850,690),(745,690),(700,665),(600,655),(605,680),(470,690),(470,730),(305,735),(300,660),(262,600),(250,500),(262,410),(300,370),(370,310),(385,280),(360,235)]
m=np.full((h,w),cv2.GC_BGD,np.uint8);a=np.zeros((h,w),np.uint8);cv2.fillPoly(a,[np.array(poly,np.int32)],1);k=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(15,15))
m[cv2.dilate(a,k)>0]=cv2.GC_PR_BGD;m[a>0]=cv2.GC_PR_FGD;m[cv2.erode(a,k,iterations=2)>0]=cv2.GC_FGD
for s in [[(400,150),(470,150),(480,280),(420,300)],[(330,420),(560,420),(580,640),(330,660)]]:cv2.fillPoly(m,[np.array(s,np.int32)],cv2.GC_FGD)
hsv=cv2.cvtColor(im,cv2.COLOR_RGB2HSV);r,g,b=[im[...,i].astype(int) for i in range(3)];cool=(b>r+2);yy,xx=np.mgrid[0:h,0:w];m[cool&(xx>600)&(yy>540)]=cv2.GC_BGD;m[cool&(xx>560)&(yy>640)]=cv2.GC_BGD
bg=np.zeros((1,65));fg=np.zeros((1,65));cv2.grabCut(im[...,::-1].copy(),m,None,bg,fg,7,cv2.GC_INIT_WITH_MASK);o=((m==1)|(m==3)).astype(np.uint8)
n,l,st,_=cv2.connectedComponentsWithStats(o);o=(l==max(range(1,n),key=lambda i:st[i,4])).astype(np.uint8);o=cv2.morphologyEx(o,cv2.MORPH_OPEN,np.ones((3,3),np.uint8));al=np.clip(cv2.GaussianBlur(o.astype(np.float32),(0,0),1.5)*1.7-.6,0,1)
# colour of the edge comes from inside the person, so no jeans-blue rim is left
core=cv2.erode(o,np.ones((5,5),np.uint8));rgb=cv2.inpaint(im,((core==0)&(cv2.dilate(o,np.ones((9,9),np.uint8))>0)).astype(np.uint8),5,cv2.INPAINT_TELEA);t=cv2.GaussianBlur(core.astype(np.float32),(0,0),1.2)[...,None];rgb=(im*t+rgb*(1-t)).astype(np.uint8)
Image.fromarray(np.dstack([rgb,(al*255).astype(np.uint8)])).crop((230,70,870,790)).save(sys.argv[1])
