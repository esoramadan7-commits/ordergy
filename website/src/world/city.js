// Cairo at dusk: real Zamalek footprints (OpenStreetMap), generated banks, Nile, bridges, Cairo Tower, Giza pyramids.
import * as THREE from 'three';import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {U,UNI,NOISE,cityMat,rng,lerp} from './shared.js';
export const HZ=300,SHOPX=1250,DOORX=1620;            // the hero street runs along x at z=HZ
const BX=74,BZ=58,RW=14;                               // block pitch and road width on both banks
const FACADE=`vec3 facade(vec3 w,vec3 n,float seed,out float gl,out float lit,out float rg){
 bool sd=abs(n.x)>abs(n.z);float u=sd?w.z:w.x;float fl=3.1,cw=3.3+floor(seed*3.)*.35;vec2 g=vec2(u/cw+seed*7.,w.y/fl);vec2 id=floor(g),f=fract(g);float r=h21(id+floor(seed*900.));
 vec3 wall=mix(vec3(.58,.50,.41),vec3(.70,.65,.57),fract(seed*5.3));wall=mix(wall,vec3(.50,.31,.23),step(.80,fract(seed*9.1))*.8);wall=mix(wall,vec3(.74,.73,.70),step(.84,fract(seed*17.7)));
 float dirt=fbm(vec2(u*.35,w.y*.10)+seed*20.);wall*=.66+.58*dirt;wall*=.90+.16*vn(vec2(u*3.,w.y*3.));
 wall*=1.-.30*smoothstep(.05,.0,abs(f.y-.02));
 float ww=.24+.09*step(.5,fract(seed*3.3)),wh=.31;vec2 q=abs(f-vec2(.5,.52));float win=step(q.x,ww)*step(q.y,wh);float fr=step(q.x,ww+.035)*step(q.y,wh+.035)-win;
 float col=h21(vec2(id.x,floor(seed*777.)));float bal=step(.60,col)*step(1.,id.y);
 float ground=step(id.y,.5);vec3 shop=mix(vec3(.10,.09,.08),vec3(.30,.20,.10),h21(id+3.));
 vec3 glass=mix(vec3(.035,.045,.06),vec3(.16,.13,.10),r*.5);float shut=step(.70,r);vec3 sh=mix(vec3(.20,.27,.22),vec3(.36,.24,.14),step(.5,fract(seed*11.)));sh*=.75+.25*step(.5,fract(w.y*9.));
 vec3 wc=mix(glass,sh,shut);vec3 c=mix(wall,wc,win);c=mix(c,wall*1.25,fr*.8);
 float rail=smoothstep(90.,140.,distance(w,cameraPosition))*bal*step(f.y,.30)*step(abs(f.x-.5),.46);c=mix(c,wall*(.72+.30*step(.5,fract(u*4.))),rail);c*=1.-bal*.35*step(.30,f.y)*step(f.y,.42);
 c=mix(c,shop,ground*step(q.x,.44)*step(f.y,.86));
 gl=win*(1.-shut)*(1.-rail);lit=gl*step(.56,fract(r*31.7))*(.4+.6*fract(r*7.))+ground*step(q.x,.40)*step(f.y,.7)*step(.35,fract(r*13.))*.9;rg=mix(.93,.18,gl);return c;}`;
const BCOL=`float gl=0.,lit=0.,rg=.9;float lod=1.-smoothstep(700.,2600.,distance(vW,cameraPosition));
 if(vN0.y>.5){diffuseColor.rgb=vec3(.36,.29,.21)*(.6+.6*fbm(vW.xz*.25+vSeed*9.));}
 else{diffuseColor.rgb=facade(vW,vN0,vSeed,gl,lit,rg);diffuseColor.rgb*=mix(.55,1.,smoothstep(0.,14.,vW.y));}rgh=rg;`;
const BEMI=`float ln=lit*(.10+1.25*uNight)*(1.-uMap)*lod;emi+=mix(vec3(1.,.60,.24),vec3(.95,.80,.58),fract(vSeed*41.))*ln*.9;
 float ed=0.;if(uMap>.001){float tp=smoothstep(.02,.0,abs(vTop));ed=vN0.y>.5?0.10:tp*.55+.05*(1.-smoothstep(0.,40.,vW.y));emi+=vec3(.62,.66,.74)*ed*uMap*.20;}`;
export function buildingMaterial(inst){return cityMat(new THREE.MeshStandardMaterial({roughness:.9}),{map:'diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.060,.070,.090),vec3(.125,.135,.155),fract(vSeed*13.7))*(vN0.y>.5?1.:.55),uMap);',pre:'varying float vSeed;varying float vTop;'+FACADE,vpre:(inst?'attribute float aSeed;':'attribute float aSeed;attribute float aTop;')+'varying float vSeed;varying float vTop;',vert:inst?'vSeed=aSeed;vTop=1.-(position.y);':'vSeed=aSeed;vTop=1.-aTop;',color:BCOL,emit:BEMI})}
// a garden square on some blocks, never on the hero street; the ground shader uses the same rule
const isPark=(bx,bz)=>(((bx*5+bz*3)%11)+11)%11===4&&bz!==0&&bz!==-1;
const isRoad=(x,z,ox)=>{const a=((x-ox)%BX+BX)%BX,b=((z-HZ)%BZ+BZ)%BZ;return a<RW/2||a>BX-RW/2||b<RW/2||b>BZ-RW/2};
export function makeCity(data,Q){
  const G=new THREE.Group(),R=rng(7),m4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler();
  // ---- generated banks
  const list=[],roofs=[],parks=[];
  const bank=(x0,x1,z0,z1,ox,far)=>{for(let bx=Math.ceil((x0-ox)/BX);ox+bx*BX+BX<=x1;bx++)for(let bz=Math.ceil((z0-HZ)/BZ);HZ+bz*BZ+BZ<=z1;bz++){
    const X=ox+bx*BX+RW/2,Z=HZ+bz*BZ+RW/2,W=BX-RW,D=BZ-RW,hood=.6+.9*R();const n=far?2:3,rows=2;
    if(isPark(bx,bz)&&ox>0&&!far){for(let i=0;i<26;i++){const s=2.6+R()*2.6;parks.push([X+3+R()*(W-6),s*.75,Z+3+R()*(D-6),s,s*(.8+R()*.4),s,0,R()*6])}continue}if(R()<.035&&!(Math.abs(Z-HZ)<BZ))continue;                                      // a small square now and then
    for(let i=0;i<n;i++)for(let j=0;j<rows;j++){const w=W/n-.6*R(),d=D/rows-(.5+R()*2.5)*(j?1:1),cx=X+W/n*(i+.5),cz=Z+D/rows*(j+.5);
      let h=(10+R()*22)*hood;if(R()<.05)h*=1.9;h=Math.round(h/3.1)*3.1+.9;const hero=bz===-1&&j===1||bz===0&&j===0;
      if(hero){h=Math.min(h,28);if(ox>0&&bz===-1&&j===1&&(Math.abs(cx-SHOPX)<W/n/2+3||Math.abs(cx-DOORX)<W/n/2+3)){list.push([cx,cz,w,d,h,R(),1]);continue}}
      const front=hero?(j===1?Z+D-d/2:Z+d/2):cz;list.push([cx,front,W/n-(hero?.05:.6*R()),d,h,R(),0]);if(!far)roofs.push([cx,front,w,d,h])}}};
  bank(930,2300,-900,1300,1250-BX/2,false);bank(2300,Q.far?4300:3200,-1100,1500,1250-BX/2,true);bank(-2500,-930,-1100,1500,-930,true);bank(-420,360,700,1500,-420,false);bank(-420,340,-1300,-330,-420,false);
  const shop=list.filter(b=>b[6]);const lst=list.filter(b=>!b[6]);
  const box=new THREE.BoxGeometry(1,1,1);box.translate(0,.5,0);const im=new THREE.InstancedMesh(box,buildingMaterial(true),lst.length),sd=new Float32Array(lst.length);
  lst.forEach((b,i)=>{m4.makeScale(b[2],b[4],b[3]);m4.setPosition(b[0],0,b[1]);im.setMatrixAt(i,m4);sd[i]=b[5]});box.setAttribute('aSeed',new THREE.InstancedBufferAttribute(sd,1));im.castShadow=im.receiveShadow=true;im.frustumCulled=false;G.add(im);
  // ---- real island buildings
  const gs=[];for(const b of data){const p=[];for(let i=1;i<b.length;i+=2)p.push(new THREE.Vector2(b[i],-b[i+1]));const a=Math.abs(THREE.ShapeUtils.area(p));const h=b[0]&&b[0]<150?b[0]:Math.round((a>2500?14+R()*10:12+R()*30)/3.1)*3.1+.9;
    const g=new THREE.ExtrudeGeometry(new THREE.Shape(p),{depth:h,bevelEnabled:false});g.rotateX(-Math.PI/2);g.deleteAttribute('uv');const n=g.attributes.position.count,s=new Float32Array(n).fill(R()),t=new Float32Array(n);for(let i=0;i<n;i++)t[i]=g.attributes.position.getY(i)/h;g.setAttribute('aSeed',new THREE.BufferAttribute(s,1));g.setAttribute('aTop',new THREE.BufferAttribute(t,1));gs.push(g)}
  const isl=new THREE.Mesh(mergeGeometries(gs),buildingMaterial(false));isl.castShadow=isl.receiveShadow=true;G.add(isl);
  // ---- roofs: rooms, water tanks, satellite dishes
  const near=roofs.filter(b=>Math.abs(b[1]-HZ)<(Q.hi?420:200)&&b[0]>900);const inst=(g,mat,arr,sh)=>{const o=new THREE.InstancedMesh(g,mat,arr.length);arr.forEach((a,i)=>{e.set(a[6]||0,a[7]||0,0,'YXZ');q.setFromEuler(e);m4.compose(new THREE.Vector3(a[0],a[1],a[2]),q,new THREE.Vector3(a[3],a[4],a[5]));o.setMatrixAt(i,m4)});o.castShadow=!!sh;o.frustumCulled=false;G.add(o);return o};
  const rooms=[],tanks=[],dish=[];for(const[x,z,w,d,h]of near){rooms.push([x+(R()-.5)*w*.4,h,z+(R()-.5)*d*.3,4,2.8,3.6]);for(let i=0;i<2;i++)tanks.push([x+(R()-.5)*w*.7,h+.7,z+(R()-.5)*d*.7,.75,1.5,.75]);for(let i=0;i<3;i++)dish.push([x+(R()-.5)*w*.8,h+1.1,z+(R()-.5)*d*.8,.6,.6,.6,-.7,-1.2+R()*.4])}
  const cg=new THREE.BoxGeometry(1,1,1).translate(0,.5,0);inst(cg,cityMat(new THREE.MeshStandardMaterial({color:'#9b8468',roughness:.95})),rooms,1);inst(new THREE.CylinderGeometry(1,1,1,12),cityMat(new THREE.MeshStandardMaterial({color:'#6f7f8c',roughness:.6})),tanks,1);
  const dg=new THREE.SphereGeometry(1,14,6,0,6.283,0,.75);dg.translate(0,-.8,0);inst(dg,cityMat(new THREE.MeshStandardMaterial({color:'#c9c4ba',roughness:.5,side:2})),dish,0);
  // ---- ground with roads
  const gm=cityMat(new THREE.MeshStandardMaterial({roughness:.95}),{flat:false,pre:`float road(vec2 p,out vec2 ln,out float walk){float e=step(900.,p.x);float ox=e>.5?${(1250-BX/2).toFixed(1)}:-930.;if(p.x>-600.&&p.x<900.)ox=-420.;vec2 a=mod(vec2(p.x-ox,p.y-${HZ}.)+vec2(${BX/2}.,${BZ/2}.),vec2(${BX}.,${BZ}.))-vec2(${BX/2}.,${BZ/2}.);ln=a;vec2 d=abs(a);float r=max(step(d.x,4.6),step(d.y,4.6));walk=max(step(d.x,7.),step(d.y,7.))-r;return r;}`,
    color:`vec2 ln;float wk;vec2 P=vW.xz;float r=road(P,ln,wk);float bank=max(step(905.,P.x),step(P.x,-905.));float island=step(-650.,P.x)*step(P.x,560.);float real=island*step(-330.,P.y)*step(P.y,690.);float use=max(bank,island*(1.-real));r*=use;wk*=use;
     float n=fbm(P*.08),n2=vn(P*1.7);vec3 dirt=vec3(.42,.32,.21)*(.65+.6*n);vec3 grass=mix(vec3(.12,.15,.06),vec3(.20,.20,.09),n);vec3 c=mix(dirt,grass,real*smoothstep(.40,.58,fbm(P*.012+3.)));
     vec3 asp=vec3(.095,.088,.082)*(.75+.4*n+.18*n2);c=mix(c,asp,r);c=mix(c,vec3(.37,.32,.26)*(.8+.3*n2),wk);
     float dash=step(abs(ln.y),.09)*step(.5,fract(P.x/7.))*step(7.,abs(ln.x))+step(abs(ln.x),.09)*step(.5,fract(P.y/7.))*step(7.,abs(ln.y));c=mix(c,vec3(.62,.58,.5),clamp(dash,0.,1.)*r*.55);
     float cor=max(smoothstep(3.,0.,abs(P.x-912.)-7.),smoothstep(3.,0.,abs(P.x+912.)-7.));c=mix(c,asp,cor);vec2 bk=floor(vec2((P.x-1213.)/74.,(P.y-300.)/58.));float pk=step(900.,P.x)*step(P.x,2300.)*step(abs(mod(bk.x*5.+bk.y*3.,11.)-4.),.1)*(1.-step(abs(bk.y+.5),.6))*(1.-r)*(1.-wk);c=mix(c,grass*1.5,pk);diffuseColor.rgb=c;rgh=mix(.95,.72,r);`,
    map:`vec3 mc=mix(vec3(.030,.035,.044),vec3(.150,.160,.180),max(r,cor));float av=max(step(abs(mod(P.y-300.+116.,232.)-116.),4.6),step(abs(mod(P.x-1213.+148.,296.)-148.),4.6))*use;mc=mix(mc,vec3(.27,.23,.15),max(av*r,cor*.9));mc=mix(mc,vec3(.030,.095,.055)*(.8+.5*n2),max(pk,real*.7*(1.-r)));mc=mix(mc,vec3(.36,.36,.36),dash*r*.35);diffuseColor.rgb=mix(diffuseColor.rgb,mc,uMap);`,
    emit:`float hd=max(r,cor)*uNight;emi+=vec3(1.,.55,.18)*hd*.085*(.5+vn(P*.05+uTime*.2));emi+=mix(vec3(.05,.055,.065),vec3(.10,.08,.04),av)*max(r,cor)*uMap*.9;`});
  const slab=(x0,x1,z0,z1)=>{const g=new THREE.PlaneGeometry(x1-x0,z1-z0);g.rotateX(-Math.PI/2);g.translate((x0+x1)/2,0,(z0+z1)/2);const m=new THREE.Mesh(g,gm);m.receiveShadow=true;G.add(m)};
  slab(900,9000,-6000,6000);slab(-3000,-900,-6000,6000);
  const is=new THREE.Shape();[[-560,-1500],[-640,-700],[-645,200],[-560,900],[-330,1650],[120,1700],[430,1100],[545,500],[560,-300],[470,-1000],[250,-1600]].forEach((p,i)=>i?is.lineTo(p[0],-p[1]):is.moveTo(p[0],-p[1]));const ig=new THREE.ShapeGeometry(is);ig.rotateX(-Math.PI/2);const ii=new THREE.Mesh(ig,gm);ii.receiveShadow=true;G.add(ii);
  // desert plateau beyond the west bank
  const dm=cityMat(new THREE.MeshStandardMaterial({roughness:1}),{flat:false,color:'float n=fbm(vW.xz*.004);diffuseColor.rgb=mix(vec3(.55,.38,.22),vec3(.72,.52,.32),n)*(.8+.4*vn(vW.xz*.05));'});
  const dgx=new THREE.PlaneGeometry(9000,12000,90,90);dgx.rotateX(-Math.PI/2);const dp=dgx.attributes.position;for(let i=0;i<dp.count;i++){const x=dp.getX(i),z=dp.getZ(i);dp.setY(i,Math.max(0,(-x+3800)*.0)+ (x<4400?28*Math.sin(x*.0021+z*.0013)+16*Math.sin(z*.004+x*.001)+20:0))}dgx.computeVertexNormals();const des=new THREE.Mesh(dgx,dm);des.position.x=-7450;G.add(des);
  // ---- pyramids: stepped courses like the real ones
  const pm=cityMat(new THREE.MeshStandardMaterial({roughness:1}),{flat:false,color:'float c=fract(vW.y/3.2);float b=h21(floor(vec2((vW.x+vW.z)/5.+floor(vW.y/3.2)*.5,vW.y/3.2)));diffuseColor.rgb=vec3(.66,.47,.28)*(.72+.42*b)*(.72+.28*smoothstep(0.,.35,c))*(.8+.4*fbm(vW.xy*.02));',map:'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.03),uMap);'});
  const pyr=(x,z,s,h)=>{const N=Q.hi?70:36,g=[];for(let i=0;i<N;i++){const a=s*(1-i/N),b=new THREE.BoxGeometry(a,h/N+.05,a);b.translate(0,h*(i+.5)/N,0);g.push(b)}const m=new THREE.Mesh(mergeGeometries(g),pm);m.position.set(x,8,z);G.add(m)};
  pyr(-3650,1050,640,400);pyr(-4250,1750,600,390);pyr(-4650,2420,300,185);pyr(-4480,2720,95,55);
  // ---- Cairo Tower (187 m): lotus lattice shaft
  const tw=new THREE.Group(),tm=cityMat(new THREE.MeshStandardMaterial({color:'#c9b28f',roughness:.7}),{flat:false,emit:'float tb=smoothstep(1.,0.,abs(fract(vW.y/16.)-.5)*3.);emi+=mix(vec3(1.,.55,.15),vec3(.6,.35,1.),.0)*uNight*(.16+.25*tb);'});
  const rad=y=>y<150?lerp(8.2,5.6,y/150):lerp(5.6,8.4,Math.min(1,(y-150)/14));const tg=[];const H=150,K=12;
  for(let s=-1;s<=1;s+=2)for(let k=0;k<K;k++){const pt=[];for(let i=0;i<=40;i++){const y=H*i/40,a=k/K*6.2832+s*y*.030;pt.push(new THREE.Vector3(Math.cos(a)*rad(y),y,Math.sin(a)*rad(y)))}tg.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pt),Q.hi?60:30,.42,4))}
  tg.push(new THREE.CylinderGeometry(4,5.6,150,20).translate(0,75,0),new THREE.LatheGeometry([[5.6,148],[9.5,158],[9.8,160],[9.8,164],[8.6,165],[8.6,169],[9.4,170],[9.4,172],[5,173],[4.4,178],[2,180],[1.2,187],[.5,188],[.35,204],[0,205]].map(p=>new THREE.Vector2(...p)),28),new THREE.CylinderGeometry(15,17,7,24).translate(0,3.5,0));
  const tmg=mergeGeometries(tg.map(g=>g.index?g.toNonIndexed():g));tw.add(new THREE.Mesh(tmg,tm));tw.children[0].castShadow=true;tw.position.set(12,0,-22);G.add(tw);
  // ---- Nile
  const wm=new THREE.ShaderMaterial({uniforms:{...U},vertexShader:'varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',fragmentShader:UNI+NOISE+`varying vec3 vW;
   float wv(vec2 p){return fbm(p*.045+vec2(uTime*.05,uTime*.03))*.65+fbm(p*.16-vec2(uTime*.11,uTime*.04))*.35;}
   void main(){vec3 V=normalize(cameraPosition-vW);float d=length(cameraPosition-vW);float e=1.+d*.002;float a=wv(vW.xz),b=wv(vW.xz+vec2(e,0.)),c=wv(vW.xz+vec2(0.,e));float k=1.9/(1.+d*.0011);vec3 n=normalize(vec3((a-b)*k,1.,(a-c)*k));vec3 r=reflect(-V,n);
   float el=clamp(r.y,0.,1.);float sg=max(dot(r,uSun),0.);vec3 sky=mix(uHaze*1.15,uZen*.75,pow(el,.55))+vec3(1.,.62,.25)*(pow(sg,18.)*.55+pow(sg,240.)*7.);vec3 nsky=mix(vec3(.030,.035,.06),vec3(.008,.011,.022),el);
   float F=.04+.96*pow(1.-max(dot(n,V),0.),5.);vec3 deep=mix(vec3(.050,.060,.050),vec3(.004,.007,.012),uNight);vec3 col=mix(deep,mix(sky,nsky,uNight),clamp(F*1.05+.10,0.,1.));
   float bk=min(min(abs(vW.x-560.),abs(vW.x-900.)),min(abs(vW.x+640.),abs(vW.x+900.)));float st=pow(vn(vec2(vW.z*.10,vW.x*.012+uTime*.1)),4.)*exp(-bk*.012);col+=vec3(1.,.55,.18)*st*uNight*.8*(.4+a);
   col=mix(col,vec3(.016,.060,.105)+vec3(.01,.03,.05)*a,uMap);float ff=1.-exp(-d*mix(.00013,.00010,uMap));float s2=pow(max(dot(-V,uSun),0.),6.);vec3 fc=mix(uHaze*(.82+.75*s2),vec3(.012,.015,.026),uNight);fc=mix(fc,vec3(.02,.021,.024),uMap);gl_FragColor=vec4(mix(col,fc,ff),1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
   }`});
  const wg=new THREE.PlaneGeometry(1900,12000);wg.rotateX(-Math.PI/2);const wat=new THREE.Mesh(wg,wm);wat.position.y=-2.2;G.add(wat);
  // ---- bridges
  const bm=cityMat(new THREE.MeshStandardMaterial({color:'#8d7d69',roughness:.9}),{flat:false,emit:'emi+=vec3(1.,.6,.22)*uNight*step(9.2,vW.y)*.5;'});const bg=[];const bridge=(z,x0,x1,w)=>{const L=x1-x0;const b=(sx,sy,sz,x,y,zz)=>bg.push(new THREE.BoxGeometry(sx,sy,sz).translate(x,y,zz));b(L,1.6,w,(x0+x1)/2,7.4,z);b(L,.9,.4,(x0+x1)/2,8.8,z-w/2);b(L,.9,.4,(x0+x1)/2,8.8,z+w/2);for(let x=x0+30;x<x1;x+=42)b(4,9,w*.8,x,2.4,z);for(let x=x0+10;x<x1;x+=22)for(const s of[-1,1])b(.25,6,.25,x,12,z+s*w/2)};
  bridge(430,520,960,22);bridge(-420,480,960,30);bridge(-420,-960,-590,30);bridge(560,-960,-560,20);G.add(new THREE.Mesh(mergeGeometries(bg),bm));
  // ---- trees: gardens on the island, palms on the corniche
  const tr=[],pa=[];const blocked=data.map(b=>{let a=1e9,c=-1e9,d=1e9,f=-1e9;for(let i=1;i<b.length;i+=2){a=Math.min(a,b[i]);c=Math.max(c,b[i]);d=Math.min(d,b[i+1]);f=Math.max(f,b[i+1])}return[a-3,c+3,d-3,f+3]});
  for(let i=0;i<(Q.hi?2600:900);i++){const x=-600+R()*1130,z=-320+R()*1000;if(Math.hypot(x-12,z+22)<26||blocked.some(b=>x>b[0]&&x<b[1]&&z>b[2]&&z<b[3]))continue;const s=3+R()*3.6;tr.push([x,s*.75,z,s,s*(.8+R()*.5),s,0,R()*6])}
  tr.push(...parks);for(let z=-900;z<1200;z+=17)for(const x of[902,-902,553])pa.push([x+(R()-.5)*2,0,z+R()*5,1,.85+R()*.4,1,0,R()*6]);
  const bl=new THREE.IcosahedronGeometry(1,2);{const p=bl.attributes.position,v=new THREE.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const k=1+.26*Math.sin(v.x*7+v.y*5)*Math.sin(v.z*8+v.y*3);p.setXYZ(i,v.x*k,v.y*k*.8,v.z*k)}bl.computeVertexNormals()}
  const lm=cityMat(new THREE.MeshStandardMaterial({roughness:1}),{color:'float n=vn(vW.xz*1.3+vW.y*1.7);float n3=vn(vW.xz*5.+vW.y*6.);diffuseColor.rgb=mix(vec3(.055,.075,.028),vec3(.20,.21,.075),n*.75+n3*.35)*(.45+.75*smoothstep(0.,7.,vW.y));'});const trees=inst(bl,lm,tr,1);trees.receiveShadow=true;
  const pg=[new THREE.CylinderGeometry(.18,.3,9,7).translate(0,4.5,0)];for(let k=0;k<13;k++){const a=k/13*6.283,up=k%2?.5:.1;const c=new THREE.PlaneGeometry(.75,4.2,2,6);c.rotateX(-Math.PI/2);c.translate(0,0,2.1);const p=c.attributes.position;for(let i=0;i<p.count;i++){const z=p.getZ(i),x=p.getX(i);p.setY(i,up*z-.17*z*z-Math.abs(x)*.5);p.setX(i,x*(1.1-z/4.6))}c.rotateY(a);c.translate(0,9,0);pg.push(c)}
  const pgm=mergeGeometries(pg.map(g=>g.index?g.toNonIndexed():g));pgm.computeVertexNormals();inst(pgm,cityMat(new THREE.MeshStandardMaterial({roughness:.9,side:2}),{color:'diffuseColor.rgb=mix(vec3(.30,.20,.12),vec3(.11,.14,.045),step(8.4,vW.y));'}),pa,1);
  // ---- feluccas
  const fg=[];const hull=new THREE.SphereGeometry(1,16,8,0,6.283,1.57,1.57);hull.scale(5.4,1.1,1.5);fg.push(hull.toNonIndexed());const sl=new THREE.BufferGeometry();sl.setAttribute('position',new THREE.Float32BufferAttribute([-3.6,1.2,0, 3.6,2.4,.5, 1.2,15,.1],3));sl.setAttribute('uv',new THREE.Float32BufferAttribute([0,0,0,0,0,0],2));sl.computeVertexNormals();fg.push(sl);
  const boats=inst(mergeGeometries(fg),cityMat(new THREE.MeshStandardMaterial({roughness:.8,side:2}),{flat:false,color:'diffuseColor.rgb=mix(vec3(.16,.10,.06),vec3(.86,.78,.64),step(-.6,vW.y));',map:''}),[[700,-1.7,60,1,1,1,0,.4],[760,-1.7,210,1,1,1,0,1],[660,-1.7,-180,1.1,1.1,1.1,0,.2],[800,-1.7,-60,.9,.9,.9,0,.7],[-760,-1.7,120,1,1,1,0,.5],[720,-1.7,420,1,1,1,0,1.2]],0);
  // ---- moving cars: small bodies with lights, driven along the avenues
  const N=Q.hi?340:130,cars=[];for(let i=0;i<N;i++){const t=R();let o;if(t<.30)o={ax:1,c:912+(R()<.5?-3.5:3.5),a:-900,b:1300};else if(t<.40)o={ax:0,c:(R()<.5?430:-420)+(R()<.5?-4:4),a:520,b:960,y:8.3};else if(t<.62)o={ax:1,c:1250-BX/2+BX*Math.floor(R()*14)+(R()<.5?-2:2),a:-800,b:1200};else{const k=Math.floor(R()*28)-14;o={ax:0,c:HZ+BZ*(k===0?1:k)+(R()<.5?-2:2),a:930,b:2250}}o.dir=(o.ax?o.c-(o.c>912?912:o.c-1)>0:1)?(i%2?1:-1):-1;o.v=(7+R()*7)*o.dir;o.s=R()*(o.b-o.a);cars.push(o)}
  const cgm=mergeGeometries([new THREE.BoxGeometry(4.2,.75,1.75).translate(0,.72,0),new THREE.BoxGeometry(2.2,.6,1.5).translate(-.15,1.35,0)]);const cc=new Float32Array(N*3);const pal=['#d9d6cf','#8d9096','#1b1d21','#b9b4a9','#7d1e16','#2b3b52'];cars.forEach((o,i)=>new THREE.Color(pal[i%6]).toArray(cc,i*3));cgm.setAttribute('aC',new THREE.InstancedBufferAttribute(cc,3));
  const carM=new THREE.InstancedMesh(cgm,cityMat(new THREE.MeshStandardMaterial({roughness:.35,metalness:.3}),{flat:false,vpre:'attribute vec3 aC;varying vec3 vC;varying vec3 vL;',vert:'vC=aC;vL=position;',pre:'varying vec3 vC;varying vec3 vL;',color:'diffuseColor.rgb=mix(vC*.8,vec3(.03),step(1.12,vL.y)*step(vL.y,1.55));',emit:'float hl=step(2.07,vL.x)*step(.45,abs(vL.z));float tl=step(vL.x,-2.07)*step(.45,abs(vL.z));emi+=(vec3(1.,.86,.62)*hl*5.+vec3(1.,.06,.02)*tl*3.)*(.5+uNight+uMap);'}),N);carM.frustumCulled=false;G.add(carM);
  const lg=new THREE.BufferGeometry(),lp=new Float32Array(N*3);lg.setAttribute('position',new THREE.BufferAttribute(lp,3));const lc=new Float32Array(N);cars.forEach((o,i)=>lc[i]=i%2);lg.setAttribute('aK',new THREE.BufferAttribute(lc,1));
  const lpm=new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,vertexShader:UNI+'attribute float aK;varying float k;void main(){k=aK;vec4 m=viewMatrix*vec4(position,1.);gl_PointSize=clamp(900./-m.z,1.5,9.);gl_Position=projectionMatrix*m;}',fragmentShader:UNI+'varying float k;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,0.,d);gl_FragColor=vec4(mix(vec3(1.,.75,.4),vec3(1.,.16,.06),k),a*a*(.45+.9*uNight)*(1.-uMap));}'});const lpt=new THREE.Points(lg,lpm);lpt.frustumCulled=false;G.add(lpt);
  const tick=t=>{cars.forEach((o,i)=>{const L=o.b-o.a,p=o.a+(((o.s+o.v*t)%L)+L)%L;const x=o.ax?o.c:p,z=o.ax?p:o.c;e.set(0,o.ax?(o.v>0?-Math.PI/2:Math.PI/2):(o.v>0?0:Math.PI),0);q.setFromEuler(e);m4.compose(new THREE.Vector3(x,o.y||0,z),q,new THREE.Vector3(1,1,1));carM.setMatrixAt(i,m4);lp[i*3]=x;lp[i*3+1]=(o.y||0)+1;lp[i*3+2]=z});carM.instanceMatrix.needsUpdate=true;lg.attributes.position.needsUpdate=true};
  // ---- sky
  const sky=new THREE.Mesh(new THREE.SphereGeometry(11000,32,20),new THREE.ShaderMaterial({uniforms:U,side:1,depthWrite:false,vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}',fragmentShader:UNI+NOISE+`varying vec3 d;void main(){vec3 n=normalize(d);float h=max(n.y,0.);float s=max(dot(n,uSun),0.);vec3 day=mix(uHaze*1.02,uZen,pow(h,.46)*1.12);day+=vec3(1.,.62,.32)*(pow(s,5.)*.20+pow(s,40.)*.42)+vec3(1.,.86,.6)*(smoothstep(.99935,.9996,s)*9.+pow(s,900.)*2.);
   vec2 cp=n.xz/(n.y+.16);float c=fbm(cp*1.25+vec2(uTime*.006,0.));float c2=fbm(cp*3.1-vec2(uTime*.01,3.));float cl=smoothstep(.50,.86,c*.72+c2*.34)*smoothstep(.02,.20,n.y);vec3 cc=mix(vec3(.72,.70,.72),vec3(1.22,.95,.70),pow(s,2.)*.9+.12);day=mix(day,cc,cl*.72);
   vec3 ni=mix(vec3(.034,.036,.062),vec3(.006,.009,.022),pow(h,.5));vec2 g=n.xz/(n.y+.35)*150.;float st=step(.992,h21(floor(g)))*smoothstep(.45,.05,length(fract(g)-.5))*smoothstep(.1,.4,n.y);ni+=st*(.5+.5*sin(uTime*2.+h21(floor(g))*60.))*.8;ni+=vec3(.20,.10,.035)*exp(-h*9.)*.5;
   vec3 col=mix(day,ni,uNight);col=mix(col,vec3(.013,.014,.016)+vec3(.02,.021,.024)*exp(-h*5.),uMap);gl_FragColor=vec4(col,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`}));sky.frustumCulled=false;sky.renderOrder=-5;
  return {group:G,sky,tick,shopLots:shop,isRoad}}
