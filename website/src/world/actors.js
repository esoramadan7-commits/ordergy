// Courier, rider, merchant and customer: cloth detail, brand stripes, small living movement and a golden dissolve.
import * as THREE from 'three';import {U,NOISE,clamp} from './shared.js';import {drawLogo,wordmark} from './logo.js';import {canvasTex} from './street.js';
export const boxLogo=()=>canvasTex(512,392,(c,w,h)=>{c.fillStyle='#0f1011';c.fillRect(0,0,w,h);drawLogo(c,w/2-125,8,250,'#F5B92E','#0f1011');wordmark(c,w/2,320,84)});
const badge=()=>canvasTex(512,512,(c,w,h)=>{c.clearRect(0,0,w,h);drawLogo(c,76,20,360,'#F5B92E','#141517');wordmark(c,w/2,440,96)});
let bt;
function dress(m,u,kind){const cloth=kind==='jacket'||kind==='pants';
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,u,{uTime:U.uTime,uBadge:{value:bt}});
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 _rest;varying vec3 vR;varying float vH;uniform float uTime,uWind;').replace('#include <begin_vertex>',`#include <begin_vertex>
   vR=_rest;${kind==='jacket'?'float wn_=uWind*smoothstep(.9,1.25,_rest.z)*smoothstep(-.02,.10,_rest.y);transformed+=objectNormal*wn_*(sin(uTime*31.+_rest.z*26.)*.006+sin(uTime*23.+_rest.x*31.)*.005+.012);transformed+=objectNormal*.0025*sin(uTime*1.7)*smoothstep(1.,1.3,_rest.z);':''}`).replace('#include <project_vertex>','#include <project_vertex>\nvH=(modelMatrix*vec4(transformed,1.)).y;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vR;varying float vH;uniform float uTime,uDis;uniform sampler2D uBadge;float gRef;'+NOISE)
   .replace('#include <color_fragment>',`#include <color_fragment>
    float dn=vn(vec2(vH*26.,atan(vR.x,vR.y)*9.))*.35+vn(vec2(vH*70.,vR.x*60.))*.12;float dv=uDis*2.9-.5-vH-dn;if(dv<0.)discard;gRef=0.;
    ${cloth?`float wv=sin(vR.x*2400.)*sin(vR.z*2400.);diffuseColor.rgb*=.93+.07*wv+.16*(fbm(vR.xz*9.+vR.y*5.)-.5);`:''}
    ${kind==='jacket'&&u.brand?`float ax=abs(vR.x);float st=step(.33,ax)*smoothstep(.013,.011,abs(vR.z-1.18-(ax-.33)*-.55));float ch=step(ax,.31)*smoothstep(.0125,.0105,abs(vR.z-1.165));float cu=0.;gRef=max(st,ch);vec3 gc=vec3(.90,.47,.035);diffuseColor.rgb=mix(diffuseColor.rgb,gc,gRef);float yk=step(ax,.45)*step(1.345,vR.z);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.45,yk);float zp=step(ax,.0035)*step(vR.y,0.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.35),zp);
     vec2 bu=vR.y>0.?vec2(vR.x/.27+.5,(vR.z-1.185)/.27):vec2(-(vR.x-.085)/.085+.5,(vR.z-1.255)/.085);bu.x=vR.y>0.?1.-bu.x:1.-bu.x;if(bu.x>0.&&bu.x<1.&&bu.y>0.&&bu.y<1.){vec4 bg=texture2D(uBadge,vR.y>0.?vec2(1.-bu.x,bu.y):bu);diffuseColor.rgb=mix(diffuseColor.rgb,bg.rgb,bg.a);}`:''}
    ${kind==='jacket'&&!u.brand?`float ax=abs(vR.x);float pl=step(vR.y,0.)*step(ax,.018)*step(1.22,vR.z);diffuseColor.rgb*=1.-.22*pl;float bt_=step(vR.y,0.)*smoothstep(.006,.004,length(vec2(vR.x,mod(vR.z,.055)-.0275)))*step(1.24,vR.z);diffuseColor.rgb*=1.-.6*bt_;`:''}
    ${kind==='skin'?`float hz=vR.z,hx=abs(vR.x);float face=step(1.5,hz)*step(vR.y,-.06);diffuseColor.rgb*=.90+.18*fbm(vR.xz*60.);float beard=face*smoothstep(1.625,1.59,hz)*step(1.50,hz)*smoothstep(.0,.02,hx+.02);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.085,.055,.042),beard*(.42+.3*vn(vR.xz*420.)));float brow=face*smoothstep(.0075,.0035,abs(hz-1.6835+pow(max(hx-.032,0.),1.2)*.25))*smoothstep(.011,.016,hx)*smoothstep(.058,.050,hx);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.03,.02,.016),brow*.9);float lip=face*smoothstep(.0085,.004,abs(hz-1.6005))*smoothstep(.027,.021,hx);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.33,.13,.10),lip*.75);`:''}`)
   .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.38,gRef);')
   .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
    float eg=smoothstep(.16,.0,dv)*step(uDis,.999);totalEmissiveRadiance+=vec3(1.,.55,.10)*eg*5.;totalEmissiveRadiance+=vec3(.9,.47,.035)*gRef*.10;${kind==='skin'?'totalEmissiveRadiance+=diffuseColor.rgb*vec3(.10,.035,.02);':''}`)};
 m.customProgramCacheKey=()=>'d'+kind+(u.brand?1:0);return m}
const KIND=n=>/^jacket/.test(n)?'jacket':/^pants/.test(n)?'pants':/^skin/.test(n)?'skin':'x';
export function actor(gltf,o={}){bt=bt||badge();const root=gltf.scene,u={uDis:{value:1},uWind:{value:0}};Object.defineProperty(u,'brand',{value:!!o.brand,enumerable:false});
 root.traverse(x=>{if(!x.isMesh)return;x.castShadow=x.receiveShadow=true;x.frustumCulled=false;if(!x.geometry.attributes._rest){const p=x.geometry.attributes.position,a=new Float32Array(p.count*3);for(let i=0;i<p.count;i++)a.set([p.getX(i),-p.getZ(i),p.getY(i)],i*3);x.geometry.setAttribute('_rest',new THREE.BufferAttribute(a,3))}
  const k=KIND(x.material.name||x.name);let m=x.material.clone();if(o.tint&&o.tint[k])m.color.set(o.tint[k]);if(k==='skin'){m=new THREE.MeshPhysicalMaterial({color:m.color,roughness:.52,sheen:.35,sheenColor:new THREE.Color('#ff8a5c'),sheenRoughness:.5})}if(k==='jacket'||k==='pants'){m=new THREE.MeshPhysicalMaterial({color:m.color,roughness:.88,sheen:.5,sheenColor:new THREE.Color(m.color).lerp(new THREE.Color('#fff'),.35),sheenRoughness:.6,side:2})}x.material=dress(m,u,k)});
 const g=new THREE.Group();g.add(root);const B={};root.traverse(x=>{if(x.isBone)B[x.name]={b:x,q:x.quaternion.clone()}});const e=new THREE.Euler(),q=new THREE.Quaternion();
 /** turns a bone from its base pose, small angles */
 const turn=(n,x,y,z)=>{const k=B[n];if(!k)return;e.set(x,y,z);k.b.quaternion.copy(k.q).multiply(q.setFromEuler(e))};
 return{g,u,B,turn,show(v){u.uDis.value=clamp(v);g.visible=v>.002},idle(t,a=1){turn('spine',Math.sin(t*.9)*.008*a,0,Math.sin(t*.6)*.007*a);turn('head',Math.sin(t*.7)*.022*a,Math.sin(t*.43)*.05*a,0)}}}
export function bike(gltf){const r=gltf.scene,g=new THREE.Group();g.add(r);const tex=boxLogo();const N={};r.traverse(o=>{N[o.name]=o;if(o.isMesh){o.castShadow=o.receiveShadow=true;o.frustumCulled=false;const n=o.material.name;if(n==='boxlogo'){o.material=new THREE.MeshStandardMaterial({map:tex,roughness:.42});tex.flipY=false}if(n==='headlight'){o.material=o.material.clone();N.hl=o.material;o.material.emissiveIntensity=2.5}if(n==='taillight'){o.material=o.material.clone();N.tl=o.material}}});
 // the quads are authored bottom-up: flip the texture once for glTF UVs
 const beam=new THREE.SpotLight('#ffdca8',0,34,.42,.7,1.4);beam.position.set(.62,.9,0);beam.target.position.set(12,0,0);g.add(beam,beam.target);
 return{g,N,beam,roll(d){for(const n of['wheelF','wheelR'])if(N[n])N[n].rotation.z=-d/.305},steer(a){if(N.fork)N.fork.rotation.y=a*.0}}}
