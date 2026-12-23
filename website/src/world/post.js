// One light post chain: bloom, depth of field, directional blur, grain, vignette, tone mapping. UI screens skip tone mapping (alpha 0).
import * as THREE from 'three';
const V='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
export function makePost(R,Q){const q=new THREE.Mesh(new THREE.PlaneGeometry(2,2)),sc=new THREE.Scene(),cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);q.frustumCulled=false;sc.add(q);let w=1,h=1,main,mip=[];
 const mk=(f,u)=>new THREE.ShaderMaterial({uniforms:u,vertexShader:V,fragmentShader:'varying vec2 v;'+f,depthTest:false,depthWrite:false});
 const dn=mk(`uniform sampler2D t;uniform vec2 px;uniform float first;void main(){vec3 c=texture2D(t,v).rgb*4.;c+=texture2D(t,v+px*vec2(-1,-1)).rgb+texture2D(t,v+px*vec2(1,-1)).rgb+texture2D(t,v+px*vec2(-1,1)).rgb+texture2D(t,v+px*vec2(1,1)).rgb;c/=8.;if(first>.5){float l=max(c.r,max(c.g,c.b));c*=smoothstep(.95,2.1,l)*texture2D(t,v).a;c=min(c,vec3(9.));}gl_FragColor=vec4(c,1.);}`,{t:{value:null},px:{value:new THREE.Vector2()},first:{value:0}});
 const up=mk(`uniform sampler2D t;uniform vec2 px;void main(){vec3 c=vec3(0.);c+=texture2D(t,v+px*vec2(-2,0)).rgb+texture2D(t,v+px*vec2(2,0)).rgb+texture2D(t,v+px*vec2(0,2)).rgb+texture2D(t,v+px*vec2(0,-2)).rgb;c+=2.*(texture2D(t,v+px*vec2(-1,1)).rgb+texture2D(t,v+px*vec2(1,1)).rgb+texture2D(t,v+px*vec2(1,-1)).rgb+texture2D(t,v+px*vec2(-1,-1)).rgb);gl_FragColor=vec4(c/12.*.85,1.);}`,{t:{value:null},px:{value:new THREE.Vector2()}});up.blending=THREE.AdditiveBlending;up.transparent=true;
 const U={t:{value:null},b:{value:null},d:{value:null},near:{value:.05},far:{value:20000},foc:{value:10},dof:{value:0},vel:{value:new THREE.Vector2()},rad:{value:0},asp:{value:1},time:{value:0},exp:{value:1},bl:{value:.55},vig:{value:1},fade:{value:0},sat:{value:1.0},gr:{value:.022}};
 const fin=mk(`uniform sampler2D t,b,d;uniform float near,far,foc,dof,rad,asp,time,exp,bl,vig,fade,sat,gr;uniform vec2 vel;
  float dep(vec2 u){float z=texture2D(d,u).x;return near*far/(far-z*(far-near));}
  float coc(float z){return clamp(abs(z-foc)/z-.035,0.,1.)*dof;}
  vec3 aces(vec3 x){x*=.62;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
  float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
  void main(){vec4 s=texture2D(t,v);vec3 c=s.rgb;float a=clamp(s.a,0.,1.);
   #ifdef DOF
   if(dof>.001){float z=dep(v),r=coc(z);vec3 ac=c;float w=1.;for(int i=1;i<22;i++){float f=float(i),an=f*2.39996+h(v)*1.2,ra=sqrt(f/22.)*.017;vec2 o=vec2(cos(an)/asp,sin(an))*ra;vec2 u=v+o*max(r,.35*dof);float z2=dep(u);float c2=coc(z2);float k=smoothstep(ra/.017-.25,ra/.017+.05,z2<z?c2:min(c2,r));ac+=texture2D(t,u).rgb*k;w+=k;}c=ac/w;}
   #endif
   #ifdef MB
   vec2 mv=vel+(v-.5)*rad;if(dot(mv,mv)>1e-7){vec3 m=c;for(int i=1;i<6;i++){m+=texture2D(t,v-mv*(float(i)/6.+h(v+time)*.12)).rgb;}c=mix(c,m/6.,a);}
   #endif
   c+=texture2D(b,v).rgb*bl*a;c*=exp;vec3 g=aces(c);float l=dot(g,vec3(.3,.59,.11));g=mix(vec3(l),g,sat);g=mix(c/exp,g,a);
   vec2 q=(v-.5)*vec2(min(asp,1.4),1.);g*=1.-vig*smoothstep(.32,1.05,length(q))*.55;g=pow(max(g,0.),vec3(1./2.2));g+=(h(v*vec2(1.,1.7)+fract(time))-.5)*gr*a;g*=1.-fade;gl_FragColor=vec4(g,1.);}`,U);fin.defines={};if(Q.dof)fin.defines.DOF=1;if(Q.mb)fin.defines.MB=1;
 const draw=(m,t)=>{q.material=m;R.setRenderTarget(t);R.render(sc,cam)};
 return{U,get target(){return main},setQ(k,on){on?fin.defines[k]=1:delete fin.defines[k];fin.needsUpdate=true},
  size(W,H){w=W;h=H;main&&main.dispose();mip.forEach(m=>m.dispose());main=new THREE.WebGLRenderTarget(w,h,{type:THREE.HalfFloatType,samples:Q.msaa,depthTexture:new THREE.DepthTexture(w,h,THREE.UnsignedIntType)});mip=[];let a=w,b=h;for(let i=0;i<5;i++){a=Math.max(2,a>>1);b=Math.max(2,b>>1);mip.push(new THREE.WebGLRenderTarget(a,b,{type:THREE.HalfFloatType,depthBuffer:false}))}U.asp.value=w/h},
  render(){R.autoClear=true;let s=main;for(let i=0;i<mip.length;i++){dn.uniforms.t.value=s.texture;dn.uniforms.px.value.set(1/s.width,1/s.height);dn.uniforms.first.value=i?0:1;draw(dn,mip[i]);s=mip[i]}R.autoClear=false;for(let i=mip.length-1;i>0;i--){up.uniforms.t.value=mip[i].texture;up.uniforms.px.value.set(1/mip[i].width,1/mip[i].height);draw(up,mip[i-1])}U.t.value=main.texture;U.d.value=main.depthTexture;U.b.value=mip[0].texture;R.autoClear=true;draw(fin,null)}}}
