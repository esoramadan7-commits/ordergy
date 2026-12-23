// Shared timing of the journey: scene borders and the phone show. No 3D library here.
export const SC=[0,.11,.25,.37,.55,.66,.775,.905,1];                  // scene borders
export const pchip=(xs,ys)=>{const n=xs.length,d=[],m=[];for(let i=0;i<n-1;i++)d[i]=(ys[i+1]-ys[i])/(xs[i+1]-xs[i]);m[0]=m[n-1]=0;for(let i=1;i<n-1;i++){if(d[i-1]*d[i]<=0)m[i]=0;else{const a=xs[i]-xs[i-1],b=xs[i+1]-xs[i],w1=2*b+a,w2=b+2*a;m[i]=(w1+w2)/(w1/d[i-1]+w2/d[i])}}return x=>{if(x<=xs[0])return ys[0];if(x>=xs[n-1])return ys[n-1];let i=0;while(x>xs[i+1])i++;const h=xs[i+1]-xs[i],t=(x-xs[i])/h,t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*ys[i]+(t3-2*t2+t)*h*m[i]+(-2*t3+3*t2)*ys[i+1]+(t3-t2)*h*m[i+1]}};
// phone in front of the camera: p, x,y,z (z = distance), rotX, rotY, rotZ
const PK=[[.728,0,-.22,.52,-.5,.5,.1],[.744,0,0,.345,0,0,0],[.772,0,0,.345,0,0,0],[.790,0,0,.44,.10,-.55,.04],[.806,0,0,.40,.02,.34,-.02],[.822,0,0,.42,.06,-.36,.03],[.838,0,0,.42,.05,3.6,0],[.854,0,0,.40,.03,6.55,-.03],[.868,0,0,.42,.05,5.93,.03],[.884,0,0,.37,0,6.283,0],[.900,0,0,.37,0,6.283,0],[.914,0,-.02,.72,.5,6.9,.2],[.930,0,-.42,1.6,1.2,8.2,.5]];
export const PC=[...Array(6)].map((_,j)=>pchip(PK.map(k=>k[0]),PK.map(k=>k[j+1])));
export const SCR=[[.728,'m_order'],[.758,'c_wallet'],[.782,'m_home'],[.797,'m_orders'],[.813,'m_notif'],[.829,'c_home'],[.846,'c_avail'],[.861,'c_sum'],[.876,'c_wallet']];
// cards that lift out of the screen: picture, crop, from, to, move x,y,z
export const CARDS=[['m_orders',[.02,.215,.96,.215],.797,.813,-.026,.006,.05],['m_notif',[.02,.28,.96,.10],.813,.829,.024,.004,.055],['c_home',[.02,.565,.96,.235],.829,.846,-.024,-.004,.05],['c_avail',[.02,.455,.96,.20],.846,.861,.026,.004,.055],['c_sum',[.02,.20,.96,.055],.861,.876,-.022,.01,.05]];
