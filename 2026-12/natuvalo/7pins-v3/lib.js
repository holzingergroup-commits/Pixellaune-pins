const W=1000,H=1500;
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const ease=x=>{x=clamp(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const eo=x=>{x=clamp(x);return 1-Math.pow(1-x,3)};
const win=(t,a,b)=>clamp((t-a)/(b-a));
// fade in at a over d, optional fade out
const fi=(t,a,d=.6)=>eo(win(t,a,a+d));
function flare(ctx,x,y,r,a,col='255,210,150'){ if(a<=0)return;
  ctx.save();ctx.globalCompositeOperation='lighter';
  let g=ctx.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,`rgba(255,255,245,${.95*a})`);g.addColorStop(.12,`rgba(${col},${.55*a})`);g.addColorStop(.45,`rgba(${col},${.12*a})`);g.addColorStop(1,`rgba(${col},0)`);
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();
  // streaks
  for(const [ang,len,w] of [[0,r*2.2,3],[Math.PI/2,r*1.4,2],[Math.PI/4,r*.9,1.5],[-Math.PI/4,r*.9,1.5]]){
    ctx.save();ctx.translate(x,y);ctx.rotate(ang);
    let lg=ctx.createLinearGradient(-len,0,len,0);lg.addColorStop(0,`rgba(${col},0)`);lg.addColorStop(.5,`rgba(255,255,250,${.8*a})`);lg.addColorStop(1,`rgba(${col},0)`);
    ctx.fillStyle=lg;ctx.fillRect(-len,-w,2*len,2*w);ctx.restore();}
  ctx.restore();}
function sparkle(ctx,x,y,s,a,rot=0,col='255,245,220'){ if(a<=0)return;
  ctx.save();ctx.globalCompositeOperation='lighter';ctx.translate(x,y);ctx.rotate(rot);
  let g=ctx.createRadialGradient(0,0,0,0,0,s*.9);g.addColorStop(0,`rgba(255,255,255,${a})`);g.addColorStop(.3,`rgba(${col},${.35*a})`);g.addColorStop(1,`rgba(${col},0)`);
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,s*.9,0,7);ctx.fill();
  ctx.fillStyle=`rgba(255,255,255,${a})`;
  for(let k=0;k<4;k++){ctx.rotate(Math.PI/2);ctx.beginPath();ctx.moveTo(0,-s*.08);ctx.lineTo(s*(k%2?1:.7),0);ctx.lineTo(0,s*.08);ctx.closePath();ctx.fill();}
  ctx.restore();}
// deterministic random
let _s=7;const rnd=()=>{_s=(_s*16807)%2147483647;return (_s-1)/2147483646};
function setO(id,o,dy=0,extra=''){const e=document.getElementById(id);e.style.opacity=o;e.style.transform=`translateY(${dy}px) ${extra}`;}
