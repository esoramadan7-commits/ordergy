# Splits the scene photos into layers (person, hand, fan) so they can move apart. Needs opencv + pillow. Usage: python3 tools-layers.py preview.jpg
import sys,numpy as np,cv2
from PIL import Image
P='public/photos/';UP=80 # extra wall above the heads, so the site's bar never covers a face
rd=lambda n:np.array(Image.open(P+n+'.webp').convert('RGB'))
def cut(im,poly,sure_in,grow=9,it=6,hole=()):
    """polygon around a person -> soft mask with real edges"""
    h,w=im.shape[:2];m=np.full((h,w),cv2.GC_BGD,np.uint8);a=np.zeros((h,w),np.uint8);cv2.fillPoly(a,[np.array(poly,np.int32)],1);k=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(grow*2+1,)*2)
    m[cv2.dilate(a,k)>0]=cv2.GC_PR_BGD;m[a>0]=cv2.GC_PR_FGD;m[cv2.erode(a,k,iterations=2)>0]=cv2.GC_FGD
    for s in sure_in:cv2.fillPoly(m,[np.array(s,np.int32)],cv2.GC_FGD)
    for s in hole:cv2.fillPoly(m,[np.array(s,np.int32)],cv2.GC_BGD)
    b=np.zeros((1,65));f=np.zeros((1,65));cv2.grabCut(im[...,::-1].copy(),m,None,b,f,it,cv2.GC_INIT_WITH_MASK);o=((m==1)|(m==3)).astype(np.uint8)
    n,l,st,_=cv2.connectedComponentsWithStats(o);keep=max(range(1,n),key=lambda i:st[i,4]);o=(l==keep).astype(np.uint8);o=cv2.morphologyEx(o,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8));return cv2.GaussianBlur(o.astype(np.float32),(0,0),1.1)
def save(rgb,a,n,q=84):Image.fromarray(np.dstack([rgb,(np.clip(a,0,1)*255).astype(np.uint8)])).save(P+n+'.webp',quality=q,alpha_quality=90,method=6)
def up(a,f):return cv2.copyMakeBorder(a,UP,0,0,0,f)
def under(im,a,r=26,rad=9):
    """what is behind the layer, only as far as it can be seen"""
    d=(a>.02).astype(np.uint8);d=cv2.dilate(d,np.ones((5,5),np.uint8));sm=cv2.resize(im,None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA);ms=cv2.resize(d,(sm.shape[1],sm.shape[0]),interpolation=cv2.INTER_NEAREST);f=cv2.resize(cv2.inpaint(sm,ms,rad,cv2.INPAINT_TELEA),(im.shape[1],im.shape[0]),interpolation=cv2.INTER_CUBIC);k=cv2.GaussianBlur(d.astype(np.float32),(0,0),1.5)[...,None];return (im*(1-k)+f*k).astype(np.uint8)
# ---- the shop: the merchant with his counter in front, shelves and street behind, and the fan
im=rd('shop');man=[(336,205),(330,150),(350,115),(400,95),(460,100),(500,130),(512,180),(505,230),(505,300),(530,345),(590,375),(625,430),(650,500),(700,560),(728,590),(790,625),(850,650),(850,690),(745,690),(600,680),(470,690),(470,730),(305,735),(300,660),(262,600),(250,500),(262,410),(300,370),(370,310),(385,280),(360,235)]
a=cut(im,man,[[(400,150),(470,150),(480,280),(420,300)],[(330,420),(560,420),(580,640),(330,660)]])
cnt=np.zeros(im.shape[:2],np.uint8);cv2.fillPoly(cnt,[np.array(p,np.int32) for p in([(55,765),(150,748),(178,700),(240,697),(240,745),(275,742),(345,728),(475,690),(590,668),(752,690),(755,755),(760,700),(890,643),(945,660),(1015,715),(960,665),(1050,638),(1160,637),(1300,690),(1365,705),(1365,941),(60,941)],)],1);cg=cv2.GaussianBlur(cnt.astype(np.float32),(0,0),1.2);fg=np.maximum(a,cg)
save(up(im,cv2.BORDER_REFLECT_101),up(fg,cv2.BORDER_CONSTANT),'shop-fg');bg=under(im,fg)
c=(1157,74);R=84;y,x=np.mgrid[0:941,0:1672];acc=np.zeros_like(im,np.float64)
for d in np.linspace(-26,26,27):M=cv2.getRotationMatrix2D(c,d,1);acc+=cv2.warpAffine(bg,M,(1672,941),borderMode=cv2.BORDER_REFLECT)
dist=np.hypot(x-c[0],y-c[1]);fa=np.clip((R-dist)/5,0,1);pad=cv2.copyMakeBorder((acc/27).astype(np.uint8),40,0,0,0,cv2.BORDER_REFLECT);fp=cv2.copyMakeBorder(fa.astype(np.float32),40,0,0,0,cv2.BORDER_REFLECT)
cx,cy=c[0],c[1]+40;yy,xx=np.mgrid[-90:90,-90:90];fp=np.clip((R-np.hypot(xx,yy))/5,0,1);save(pad[cy-90:cy+90,cx-90:cx+90],fp,'shop-fan')
Image.fromarray(up(bg,cv2.BORDER_REFLECT_101)).save(P+'shop-bgl.webp',quality=82,method=6)
# ---- the door: the courier's arm is its own layer, then the woman with the parcel, then the flat
im=rd('customer');arm=[(0,725),(60,705),(85,690),(95,672),(130,655),(178,662),(182,676),(150,695),(150,735),(160,760),(215,762),(205,785),(165,812),(130,805),(110,840),(40,890),(0,925)]
b=cut(im,arm,[[(0,740),(80,715),(120,760),(100,830),(0,900)],[(100,690),(135,672),(140,740),(110,730)]],5,5);save(up(im,cv2.BORDER_REFLECT_101),up(b,cv2.BORDER_CONSTANT),'door-arm')
# behind the hand: the door continues down, and the bag gets its corner back
bk=np.clip(b*3,0,1);bk=cv2.GaussianBlur(cv2.dilate(bk,np.ones((9,9),np.uint8)),(0,0),2.2)[...,None];door=im.copy();door[640:941]=im[640-0:941];Y=np.arange(941);src=np.where(Y>640,452+np.abs((Y-640)%120-60),Y);dr=im[src].copy();dr[:,165:]=im[:,165:];dr[735:845,165:260]=im[831:941,165:260]
pc=np.zeros(im.shape[:2],np.float32);cv2.fillPoly(pc,[np.array([(100,672),(112,652),(150,622),(200,598),(262,598),(262,766),(215,764),(172,757),(140,738),(114,702)],np.int32)],1);pc=cv2.GaussianBlur(pc,(0,0),1.6)[...,None];mr=im.copy();xs=np.arange(0,232);mr[:,xs]=im[:,np.clip(464-xs,232,470)]
yy,xx=np.mgrid[0:941,0:1672];sh=np.clip(.66+(xx-100)/150.,.66,1)[...,None];dark=cv2.GaussianBlur(pc[...,0],(0,0),14)[...,None];fill=dr*(1-.45*dark)*(1-pc)+mr*sh*pc;bg=(im*(1-bk)+fill*bk).astype(np.uint8)
wom=[(345,140),(350,80),(390,42),(440,35),(500,60),(530,110),(540,180),(545,240),(580,290),(640,350),(690,440),(722,540),(724,600),(700,690),(672,800),(665,941),(163,941),(175,780),(110,690),(105,660),(170,590),(195,470),(215,370),(270,300),(310,240),(335,190)]
w=cut(bg,wom,[[(400,60),(480,80),(500,250),(560,400),(620,600),(600,900),(250,900),(260,450)],[(140,660),(300,620),(480,650),(440,720),(200,745)]],8);save(up(bg,cv2.BORDER_REFLECT_101),up(w,cv2.BORDER_CONSTANT),'door-fg');Image.fromarray(up(under(bg,w),cv2.BORDER_REFLECT_101)).save(P+'door-bgl.webp',quality=82,method=6)
# ---- the courier, with his motorcycle, in front of the street
im=rd('courier');k=[(455,170),(455,100),(490,55),(560,30),(640,45),(690,110),(690,180),(668,250),(650,320),(625,352),(675,400),(800,460),(850,560),(960,660),(1030,730),(1075,790),(1105,850),(1110,950),(1080,1060),(1020,1105),(960,1135),(870,1135),(810,1110),(770,1110),(778,1215),(765,1250),(745,1402),(0,1402),(0,1130),(40,1125),(25,1010),(0,1000),(0,625),(70,605),(140,610),(165,530),(220,450),(330,415),(385,390),(430,330),(455,340),(452,250),(435,220),(437,175)]
w=cut(im,k,[[(480,80),(660,90),(650,300),(500,320)],[(250,470),(780,470),(960,760),(1060,900),(1000,1080),(760,1090),(740,1390),(330,1390),(130,1200),(150,700)],[(10,640),(130,630),(120,950),(10,950)]],8);save(im,w,'courier-fg');Image.fromarray(under(im,w)).save(P+'courier-bgl.webp',quality=78,method=6)
# preview: layers pulled apart
def comp(bgn,ls):
    o=np.array(Image.open(P+bgn+'.webp').convert('RGB')).astype(np.float32)
    for n,dx,dy in ls:
        l=np.array(Image.open(P+n+'.webp')).astype(np.float32);M=np.float32([[1,0,dx],[0,1,dy]]);l=cv2.warpAffine(l,M,(o.shape[1],o.shape[0]));k=l[...,3:]/255;o=o*(1-k)+l[...,:3]*k
    return o.astype(np.uint8)
Image.fromarray(np.vstack([comp('shop-bgl',[('shop-fg',-22,0)]),comp('door-bgl',[('door-fg',14,0),('door-arm',-120,60)])])).resize((1254,1412)).save(sys.argv[1],quality=88)

Image.fromarray(comp('courier-bgl',[('courier-fg',30,0)])).resize((700,875)).save(sys.argv[1].replace('.jpg','c.jpg'))
