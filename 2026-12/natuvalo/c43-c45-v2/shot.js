const {chromium}=require('playwright');
(async()=>{const [,,inp,outp,scale]=process.argv;const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500},deviceScaleFactor:1});
await p.goto('file://'+inp);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
await p.screenshot({path:outp,type:outp.endsWith('jpg')?'jpeg':'png',quality:outp.endsWith('jpg')?92:undefined});await b.close();})();
