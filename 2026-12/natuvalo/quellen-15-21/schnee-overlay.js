const {chromium}=require('playwright');const fs=require('fs');
(async()=>{
const img='data:image/jpeg;base64,'+fs.readFileSync('out/p42-winterpause-fenster.jpg').toString('base64');
const S=1.0909,OX=-137;
const src=[[235,0,650,88],[685,0,1105,58],[335,125,650,545],[235,125,335,380],[685,105,1105,552]];
const rects=src.map(([a,b,c,d])=>[a*S+OX,b*S,(c-a)*S,(d-b)*S]);
const html=`<html><body style="margin:0"><img src="${img}" style="position:absolute;left:0;top:0;width:1000px;height:1500px"><canvas id=c width=1000 height=1500 style="position:absolute;left:0;top:0"></canvas>
<script>
let s=7;const R=()=>{s=(s*16807)%2147483647;return s/2147483647};
const F=[];for(let i=0;i<230;i++)F.push({x:R()*1000,y:R()*700,r:1.4+R()*2.6,v:28+R()*45,ph:R()*6.28,a:0.55+R()*0.4});
const rects=${JSON.stringify(rects)};
window.draw=t=>{const c=document.getElementById('c').getContext('2d');c.clearRect(0,0,1000,1500);c.save();c.beginPath();rects.forEach(r=>c.rect(...r));c.clip();
for(const f of F){const y=((f.y+f.v*t)%700+700)%700-40;const x=f.x+Math.sin(f.ph+t*0.8)*8+t*6;c.globalAlpha=f.a;c.fillStyle='#fff';c.beginPath();c.arc(((x%1000)+1000)%1000,y,f.r,0,6.283);c.fill();}
c.restore();};
</script></body></html>`;
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
await p.setContent(html);
for(let i=0;i<175;i++){await p.evaluate(t=>draw(t),i/25);await p.screenshot({path:`frames/f${String(i).padStart(3,'0')}.png`});}
await b.close();})();
