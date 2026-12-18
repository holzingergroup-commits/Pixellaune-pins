// node flipframes.js <vorne.png> <hinten.png> <ausgabeordner> <startwinkel> <frames>
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [,,front,back,out,from,N]=process.argv;fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
await p.goto('file://'+process.cwd()+'/flip.html');await p.evaluate(([a,c])=>{set('file://'+a,'file://'+c)},[front,back]);
await p.waitForFunction(()=>[...document.images].every(i=>i.complete&&i.naturalWidth>0));
for(let i=0;i<+N;i++){await p.evaluate(([u,f])=>draw(u,f),[i/(+N-1),+from]);await p.screenshot({path:`${out}/f${String(i).padStart(4,'0')}.png`});}
await b.close();})();
