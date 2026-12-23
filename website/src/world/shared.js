// Shared uniforms: one value here changes every surface of the city at once.
import * as THREE from 'three';
export const U={uTime:{value:0},uMap:{value:0},uNight:{value:0},uStudio:{value:0},uWaveC:{value:new THREE.Vector2()},uWaveR:{value:0},uWaveA:{value:0},uSun:{value:new THREE.Vector3(-.837,.095,.547).normalize()},uHaze:{value:new THREE.Color('#d39a78')},uZen:{value:new THREE.Color('#54709b')}};
export const GOLD='#F5B92E',BLUE='#2F7BFF',ORANGE='#F26A12';
export const NOISE=`float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+7.1;a*=.5;}return s;}`;
export const UNI=`uniform float uTime,uMap,uNight,uStudio,uWaveR,uWaveA;uniform vec2 uWaveC;uniform vec3 uHaze,uZen,uSun;`;
/** Adds city behaviour (map look, night, light wave, haze) to a standard material. color/rough/emit are GLSL lines using vW (world position) and vN0. */
export function cityMat(m,{pre='',color='',emit='',vert='',vpre='',flat=true,map='diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.018,.019,.021),uMap);'}={}){
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;varying vec3 vN0;'+UNI+vpre)
      .replace('#include <project_vertex>',`vec4 wp=vec4(transformed,1.);vec3 wn=objectNormal;
#ifdef USE_INSTANCING
 wp=instanceMatrix*wp;wn=mat3(instanceMatrix)*(wn/vec3(dot(instanceMatrix[0].xyz,instanceMatrix[0].xyz),dot(instanceMatrix[1].xyz,instanceMatrix[1].xyz),dot(instanceMatrix[2].xyz,instanceMatrix[2].xyz)));
#endif
 wp=modelMatrix*wp;vN0=normalize(mat3(modelMatrix)*wn);${vert}vW=wp.xyz;${flat?'wp.y*=mix(1.,.30,uMap);':''}vec4 mvPosition=viewMatrix*wp;gl_Position=projectionMatrix*mvPosition;`)
      .replace('#include <worldpos_vertex>','vec4 worldPosition=wp;').replace('#include <shadowmap_vertex>',s.vertexShader.includes('shadowmap_vertex')?'#include <shadowmap_vertex>':'');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;varying vec3 vN0;'+UNI+NOISE+pre)
      .replace('#include <color_fragment>','#include <color_fragment>\nfloat rgh=-1.;vec3 emi=vec3(0.);'+color+map)
      .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nif(rgh>=0.)roughnessFactor=rgh;')
      .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n'+emit+`float wd=distance(vW.xz,uWaveC);float wv=exp(-pow((wd-uWaveR)/(6.+uWaveR*.05),2.))+.35*exp(-pow((wd-uWaveR*.62)/(4.+uWaveR*.03),2.));emi+=vec3(1.,.62,.12)*wv*uWaveA*(1.-smoothstep(500.,1500.,wd));totalEmissiveRadiance+=emi;`)
      .replace('#include <fog_fragment>',`float fd=length(vW-cameraPosition);float fh=exp(-max(vW.y,0.)*.0045);float ff=1.-exp(-fd*mix(.00025,.00012,uMap)*(.35+fh));vec3 vd=normalize(vW-cameraPosition);float sg=pow(max(dot(vd,uSun),0.),6.);vec3 fc=mix(uHaze*(.82+.75*sg),vec3(.012,.015,.026),uNight);fc=mix(fc,vec3(.02,.021,.024),uMap);gl_FragColor.rgb=mix(gl_FragColor.rgb,fc,ff);`);
  };
  m.customProgramCacheKey=()=>color+emit+vert+flat+map+pre;return m}
export const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)},lin=(a,b,x)=>clamp((x-a)/(b-a));
