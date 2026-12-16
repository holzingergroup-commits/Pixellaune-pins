const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [,,n,dur,fps]=process.argv;const out='/tmp/n3/bf_'+n;fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out);
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
await p.goto('file:///tmp/n3/back_'+n+'.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
const N=Math.round(dur*fps);for(let i=0;i<N;i++){await p.evaluate(t=>draw(t),i/fps);await p.screenshot({path:`${out}/b${String(i).padStart(4,'0')}.png`});}
await b.close();})();
