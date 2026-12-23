// The original mark (same vector the app uses).
export const LOGO=['M18 34 C9 33 3 27 1 16 C9 17 15 21 19 28 Z','M18 40 C12 40 8 37 5 31 C10 32 14 34 18 37 Z','M46 34 C55 33 61 27 63 16 C55 17 49 21 45 28 Z','M46 40 C52 40 56 37 59 31 C54 32 50 34 46 37 Z','M32 24 L46 31 V46 L32 53 L18 46 V31 Z'];
export const SEAMS='M18 31 L32 38 L46 31 M32 38 V53',DASH='M52 44 H60 M50 50 H58';
/** draws the mark centred in a box of size s at x,y; seam = colour of the box edges (background) */
export function drawLogo(c,x,y,s,col,seam,shadow){c.save();c.translate(x,y);c.scale(s/72,s/72);c.translate(4,4);if(shadow){c.fillStyle=shadow;c.beginPath();c.ellipse(30,60,12,2.5,0,0,7);c.fill()}
 c.save();c.translate(32,38);c.rotate(-14*Math.PI/180);c.translate(-32,-38);c.fillStyle=col;for(const p of LOGO)c.fill(new Path2D(p));c.strokeStyle=seam;c.lineWidth=2.5;c.lineJoin='round';c.stroke(new Path2D(SEAMS));c.restore();c.strokeStyle=col;c.lineWidth=2.5;c.lineCap='round';c.stroke(new Path2D(DASH));c.restore()}
export function wordmark(c,x,y,size,a='#fff',b='#F5B92E',align='center'){c.save();c.direction='ltr';c.font=`900 ${size}px Cairo`;c.textBaseline='middle';const w1=c.measureText('ORDER').width,w=w1+c.measureText('GY').width;c.textAlign='left';const X=align==='center'?x-w/2:x;c.fillStyle=a;c.fillText('ORDER',X,y);c.fillStyle=b;c.fillText('GY',X+w1,y);c.restore();return w}
