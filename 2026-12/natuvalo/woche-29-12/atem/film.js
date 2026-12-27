// node film.js <von> <bis> <zielordner>: rendert Einzelbilder (25 fps) der 10-s-Schleife
const {chromium}=require('playwright');const fs=require('fs');const [a,b,o]=[+process.argv[2],+process.argv[3],process.argv[4]];
(async()=>{const br=await chromium.launch();const p=await br.newPage({viewport:{width:1000,height:1500}});await p.goto('file://'+__dirname+'/atem.html');await p.waitForFunction('window.ready');
for(let i=a;i<b;i++){const d=await p.evaluate(t=>{draw(t);return document.getElementById('c').toDataURL('image/jpeg',.95)},i/25);fs.writeFileSync(`${o}/${String(i).padStart(4,'0')}.jpg`,Buffer.from(d.split(',')[1],'base64'))}await br.close()})()
