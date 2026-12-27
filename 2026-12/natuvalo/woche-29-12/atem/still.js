const {chromium}=require('playwright');const fs=require('fs');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
p.on('pageerror',e=>console.log(e.message));await p.goto('file://'+__dirname+'/atem.html');await p.waitForFunction('window.ready');
const ts=process.argv.slice(2).map(Number);for(const t of ts){const d=await p.evaluate(t=>{draw(t);return document.getElementById('c').toDataURL('image/jpeg',.92)},t);fs.writeFileSync(`/tmp/n27/s_${t}.jpg`,Buffer.from(d.split(',')[1],'base64'))}await b.close()})()
