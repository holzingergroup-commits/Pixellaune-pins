const {chromium}=require('playwright');
(async()=>{const [,,inp,outp,t]=process.argv;const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
await p.goto('file://'+inp);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);await p.evaluate(t=>draw(t),+t);
await p.screenshot({path:outp,omitBackground:true});await b.close();})();
