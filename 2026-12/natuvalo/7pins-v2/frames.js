const {chromium}=require('playwright');
(async()=>{const [,,inp,outd,dur,fps]=process.argv;const fs=require('fs');fs.mkdirSync(outd,{recursive:true});
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
await p.goto('file://'+inp);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
const n=Math.round(dur*fps);for(let i=0;i<n;i++){await p.evaluate(t=>draw(t),i/fps);
await p.screenshot({path:`${outd}/o${String(i).padStart(4,'0')}.png`,omitBackground:true});}
await b.close();console.log('frames',n);})();
