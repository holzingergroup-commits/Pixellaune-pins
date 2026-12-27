const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const n of process.argv.slice(2)){await p.goto('file://'+process.cwd()+'/back_'+n+'.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(200);await p.evaluate(()=>draw(99));await p.screenshot({path:'/tmp/v3/back_'+n+'.png'});}
await b.close();})();
