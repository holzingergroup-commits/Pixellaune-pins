const {chromium}=require('playwright');
(async()=>{const [,,inp,dir,dur,fps]=process.argv;const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
await p.goto('file://'+inp);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
const n=Math.round(dur*fps);for(let i=0;i<n;i++){await p.evaluate(t=>draw(t),i/fps);await p.screenshot({path:`${dir}/f${String(i).padStart(4,'0')}.png`});}
await b.close();})();
