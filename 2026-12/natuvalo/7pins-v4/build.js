// Rückseiten (Anleitung) für NAT2-Pins: erzeugt back_<id>.html mit draw(tb)
const fs = require('fs');
const sun = JSON.parse(fs.readFileSync('../c43-c45-v2/sun.json'));

function page(c) {
  const steps = '<div id="steps" style="top:'+c.stepTop+'px">'+c.steps.map((s, i) => `<div class="st" data-t="${(c.t0??0.25) + i * (c.dt??0.45)}"><b>${i + 1}</b><span>${s}</span></div>`).join('')+(c.note?`<div class="st nt" data-t="${(c.t0??0.25)+c.steps.length*(c.dt??0.45)}"><span>${c.note}</span></div>`:'')+'</div>';
  return `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="fonts.css"><style>
html,body{margin:0;width:1000px;height:1500px;overflow:hidden}
body{background:${c.bg};color:${c.ink};font-family:Inter}
#grain{position:absolute;inset:0}
#k{position:absolute;left:80px;top:78px;font:600 24px 'Josefin Sans';letter-spacing:7px;color:${c.acc}}
#h{position:absolute;left:78px;top:118px;width:860px;font:${c.titleFont};color:${c.ink}}
svg{position:absolute;left:0;top:0}
#steps{position:absolute;left:80px;width:850px;display:flex;flex-direction:column;gap:${c.gap||22}px}
.st{display:flex;align-items:flex-start;gap:26px}
.st b{flex:0 0 ${c.nb||62}px;height:${c.nb||62}px;border-radius:50%;background:${c.acc};color:${c.numInk};font:800 ${Math.round((c.nb||62)*0.55)}px/${c.nb||62}px Inter;text-align:center}
.nt span{color:${c.acc}!important;font-style:italic;padding-left:${(c.nb||62)+26}px}
.st span{font:600 ${c.fs||36}px/1.18 Inter;color:${c.ink};padding-top:${c.pt||6}px}
#src{position:absolute;left:80px;bottom:62px;width:840px;font:400 21px/1.3 Inter;color:${c.mute}}
#foot{position:absolute;left:80px;bottom:24px;font:600 18px 'Josefin Sans';letter-spacing:6px;color:${c.mute}}
#zg{position:absolute;right:40px;bottom:20px;font:600 22px Inter;color:${c.mute}}
text{font-family:Inter}
</style></head><body>
<canvas id="grain" width="1000" height="1500"></canvas>
<div id="k">${c.kick}</div><div id="h">${c.title}</div>
<svg width="1000" height="1500" viewBox="0 0 1000 1500">${c.svg}</svg>
${steps}
<div id="src">${c.src || ''}</div>
<div id="foot">NATUVALO · ANLEITUNG</div><div id="zg">${c.zg||'Zeichnung, keine KI'}</div>
<script>
// leichte Papierstruktur (deterministisch)
(()=>{const g=document.getElementById('grain').getContext('2d');let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;
const gr=g.createRadialGradient(500,600,100,500,700,1100);gr.addColorStop(0,'${c.glow}');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,1000,1500);
for(let i=0;i<26000;i++){g.fillStyle='rgba(${c.grain},'+(r()*0.05)+')';g.fillRect(r()*1000,r()*1500,1.4,1.4);}})();
const cl=x=>Math.max(0,Math.min(1,x)), eo=x=>1-Math.pow(1-cl(x),3);
const fades=[...document.querySelectorAll('[data-t]')];
const draws=[...document.querySelectorAll('.draw')];
draws.forEach(e=>{const L=e.getTotalLength();e.style.strokeDasharray=L;e.dataset.L=L;});
function draw(tb){
 fades.forEach(e=>{const p=eo((tb-parseFloat(e.dataset.t))/0.45);e.style.opacity=p;if(e.classList.contains('st'))e.style.transform='translateY('+(14*(1-p))+'px)';});
 draws.forEach(e=>{const a=parseFloat(e.dataset.d0),b=parseFloat(e.dataset.d1);const p=eo((tb-a)/(b-a));e.style.strokeDashoffset=e.dataset.L*(1-p);});
}
draw(99);
</script></body></html>`;
}
const F = (t, d = 0) => ` data-t="${t}"`;
const D = (a, b) => ` class="draw" data-d0="${a}" data-d1="${b}"`;

// ---------- SONNE ----------
function sonneSvg() {
  const x0 = 110, x1 = 930, n = sun.length; // nur bis 31.1.
  const days = sun.filter(r => r[0] <= '2027-01-31');
  const X = i => x0 + (x1 - x0) * i / (days.length - 1);
  const panel = (top, h, lo, hi, idx, col, label, mark) => {
    const Y = m => top + h - (m - lo) / (hi - lo) * h;
    const pts = days.map((r, i) => `${X(i).toFixed(1)},${Y(r[idx]).toFixed(1)}`).join(' ');
    let s = `<rect x="${x0 - 20}" y="${top - 20}" width="${x1 - x0 + 40}" height="${h + 40}" rx="18" fill="rgba(255,255,255,.05)"/>`;
    s += `<text x="${x0}" y="${top - 34}" font-size="30" font-weight="600" fill="${col}">${label}</text>`;
    s += `<polyline points="${pts}" fill="none" stroke="${col}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"${D(0.3, 1.6)}/>`;
    const mi = days.findIndex(r => r[0] === mark[0]);
    const mx = X(mi), my = Y(days[mi][idx]);
    s += `<g${F(1.4)}><circle cx="${mx}" cy="${my}" r="15" fill="${col}"/><text x="${mx + mark[2]}" y="${my + mark[3]}" font-size="34" font-weight="800" fill="#fff" text-anchor="${mark[4]}">${mark[1]}</text></g>`;
    return s;
  };
  let s = '';
  s += panel(390, 200, 475, 512, 1, '#ffd27a', 'Morgens: Sonnenaufgang (höher = später)', ['2026-12-31', '31.12. · 8:27 Uhr', 24, 50, 'start']);
  s += panel(720, 200, 965, 1040, 2, '#ff8f5a', 'Abends: Sonnenuntergang (höher = später)', ['2026-12-12', '12.12. · 16:14', -20, -30, 'end']);
  // Linie kürzester Tag
  const i21 = days.findIndex(r => r[0] === '2026-12-21');
  s += `<g${F(1.0)}><line x1="${X(i21)}" y1="370" x2="${X(i21)}" y2="940" stroke="#fff" stroke-width="3" stroke-dasharray="10 10" opacity=".8"/>
  <text x="${X(i21)}" y="990" font-size="30" font-weight="800" fill="#fff" text-anchor="middle">21.12. kürzester Tag</text></g>`;
  // Achsen-Monate
  const idx = d => days.findIndex(r => r[0] === d);
  [['2026-12-01', '1. Dez'], ['2027-01-01', '1. Jan'], ['2027-01-31', '31. Jan']].forEach(([d, l]) => {
    s += `<text x="${X(idx(d))}" y="${390 + 200 + 46}" font-size="24" fill="rgba(255,255,255,.6)" text-anchor="middle">${l}</text>`;
    s += `<text x="${X(idx(d))}" y="${720 + 200 + 46}" font-size="24" fill="rgba(255,255,255,.6)" text-anchor="middle">${l}</text>`;
  });
  s += `<text x="${X(idx('2027-01-31'))}" y="${720 + 200 - 230}" font-size="28" font-weight="700" fill="#ff8f5a" text-anchor="end"${F(1.6)}>31.1. · 17:10</text>`;
  return s;
}

// ---------- STERN ----------
function sternSvg() {
  let s = '';
  const icon = (cx, n, lab) => {
    let g = `<g${F(0.15 + n * 0.25)}>`;
    const y = 300;
    if (n === 0) { g += `<rect x="${cx - 80}" y="${y}" width="160" height="160" fill="rgba(255,240,210,.18)" stroke="#ffe2a8" stroke-width="4"/><line x1="${cx - 80}" y1="${y + 80}" x2="${cx + 80}" y2="${y + 80}" stroke="#ffe2a8" stroke-width="3" stroke-dasharray="9 7"/><circle cx="${cx}" cy="${y + 80}" r="9" fill="#ff6b6b"/><path d="M${cx + 95} ${y + 20} q30 60 0 120" fill="none" stroke="#ffe2a8" stroke-width="4" marker-end="url(#ar)"/>`; }
    if (n === 1) { g += `<rect x="${cx - 80}" y="${y + 40}" width="160" height="80" fill="rgba(255,240,210,.18)" stroke="#ffe2a8" stroke-width="4"/><line x1="${cx}" y1="${y + 40}" x2="${cx}" y2="${y + 120}" stroke="#ffe2a8" stroke-width="3" stroke-dasharray="9 7"/><circle cx="${cx}" cy="${y + 40}" r="9" fill="#ff6b6b"/><path d="M${cx + 60} ${y + 140} q-60 35 -120 0" fill="none" stroke="#ffe2a8" stroke-width="4" marker-end="url(#ar)"/>`; }
    if (n === 2) { g += `<rect x="${cx - 40}" y="${y + 40}" width="80" height="80" fill="rgba(255,240,210,.18)" stroke="#ffe2a8" stroke-width="4"/><line x1="${cx + 40}" y1="${y + 40}" x2="${cx - 40}" y2="${y + 120}" stroke="#ffe2a8" stroke-width="3" stroke-dasharray="9 7"/><circle cx="${cx + 40}" cy="${y + 40}" r="9" fill="#ff6b6b"/><path d="M${cx - 55} ${y + 30} q-10 -30 30 -30" fill="none" stroke="#ffe2a8" stroke-width="4" marker-end="url(#ar)"/>`; }
    g += `<text x="${cx}" y="${y + 205}" font-size="30" font-weight="700" fill="#fff" text-anchor="middle">${lab}</text></g>`;
    return g;
  };
  s += `<defs><marker id="ar" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#ffe2a8"/></marker></defs>`;
  s += icon(190, 0, '1 · halbieren') + icon(500, 1, '2 · noch mal halbieren') + icon(810, 2, '3 · diagonal falten');
  s += `<text x="500" y="555" font-size="27" fill="rgba(255,255,255,.75)" text-anchor="middle"${F(0.7)}>Roter Punkt = Blattmitte. Sie bleibt immer an der geschlossenen Ecke.</text>`;
  // Keil: X=700+x*520, Y=600-y*520
  const X = x => 690 + x * 500, Y = y => 610 - y * 500;
  const t = Math.tan(Math.PI / 8);
  const O = [X(0), Y(0)], C = [X(0), Y(-1)], L = [X(-1), Y(-1)], P1 = [X(0), Y(-0.5)], T = [X(-t), Y(-1)], P2 = [X(-0.5 / Math.SQRT2), Y(-0.5 / Math.SQRT2)];
  const p = a => a.map(v => v.toFixed(1)).join(',');
  s += `<g${F(0.8)}>`;
  s += `<polygon points="${p(P1)} ${p(C)} ${p(T)}" fill="rgba(255,255,255,.06)" stroke="rgba(255,255,255,.25)" stroke-width="2"/>`;
  s += `<polygon points="${p(P2)} ${p(T)} ${p(L)}" fill="rgba(255,255,255,.06)" stroke="rgba(255,255,255,.25)" stroke-width="2"/>`;
  s += `<polygon points="${p(O)} ${p(P1)} ${p(T)} ${p(P2)}" fill="rgba(255,214,140,.85)" stroke="#ffe2a8" stroke-width="4"/>`;
  s += `<text x="${(C[0] + T[0]) / 2 + 30}" y="${C[1] - 40}" font-size="26" fill="rgba(255,255,255,.55)" text-anchor="middle">weg</text>`;
  s += `<text x="${(L[0] + T[0]) / 2 - 40}" y="${L[1] - 40}" font-size="26" fill="rgba(255,255,255,.55)" text-anchor="middle">weg</text>`;
  s += `<circle cx="${O[0]}" cy="${O[1]}" r="12" fill="#ff6b6b"/>`;
  s += `<text x="${O[0] + 22}" y="${O[1] + 8}" font-size="28" font-weight="700" fill="#fff">Blattmitte</text>`;
  // Maße
  s += `<line x1="${O[0] + 22}" y1="${O[1] + 30}" x2="${P1[0] + 22}" y2="${P1[1]}" stroke="#fff" stroke-width="2"/><line x1="${P1[0] + 8}" y1="${P1[1]}" x2="${P1[0] + 36}" y2="${P1[1]}" stroke="#fff" stroke-width="3"/>`;
  s += `<text x="${O[0] + 34}" y="${(O[1] + P1[1]) / 2 + 14}" font-size="38" font-weight="800" fill="#fff">5 cm</text>`;
  s += `<text x="${(O[0] + P2[0]) / 2 - 30}" y="${(O[1] + P2[1]) / 2 - 16}" font-size="38" font-weight="800" fill="#fff" text-anchor="end">5 cm</text>`;
  s += `<line x1="${C[0]}" y1="${C[1] + 26}" x2="${T[0]}" y2="${T[1] + 26}" stroke="#fff" stroke-width="2"/><line x1="${T[0]}" y1="${T[1] + 12}" x2="${T[0]}" y2="${T[1] + 40}" stroke="#fff" stroke-width="3"/><line x1="${C[0]}" y1="${C[1] + 12}" x2="${C[0]}" y2="${C[1] + 40}" stroke="#fff" stroke-width="3"/>`;
  s += `<text x="${(C[0] + T[0]) / 2}" y="${C[1] + 72}" font-size="38" font-weight="800" fill="#fff" text-anchor="middle">4,1 cm</text>`;
  s += `<text x="${C[0] + 20}" y="${(O[1] + C[1]) / 2 + 150}" font-size="22" fill="rgba(255,255,255,.65)" transform="rotate(90 ${C[0] + 20} ${(O[1] + C[1]) / 2 + 150})">Faltkante</text>`;
  s += `</g>`;
  // Schnitte
  s += `<path d="M${p(P1)} L${p(T)}" stroke="#ff5a5a" stroke-width="9" stroke-linecap="round" fill="none"${D(1.0, 1.6)}/>`;
  s += `<path d="M${p(T)} L${p(P2)}" stroke="#ff5a5a" stroke-width="9" stroke-linecap="round" fill="none"${D(1.7, 2.3)}/>`;
  s += `<text x="${(P1[0] + T[0]) / 2 + 18}" y="${(P1[1] + T[1]) / 2 + 8}" font-size="34" font-weight="800" fill="#ff7a7a"${F(1.4)}>Schnitt 1</text>`;
  s += `<text x="${(P2[0] + T[0]) / 2 - 22}" y="${(P2[1] + T[1]) / 2 + 8}" font-size="34" font-weight="800" fill="#ff7a7a" text-anchor="end"${F(2.1)}>Schnitt 2</text>`;
  // Ergebnis
  const cx = 860, cy = 1010, R = 82, r = R * 0.5 / Math.hypot(t, 1);
  let st = [];
  for (let k = 0; k < 16; k++) { const a = -Math.PI / 2 + k * Math.PI / 8; const rr = k % 2 ? r : R; st.push((cx + rr * Math.cos(a)).toFixed(1) + ',' + (cy + rr * Math.sin(a)).toFixed(1)); }
  s += `<g${F(2.4)}><polygon points="${st.join(' ')}" fill="#fff4dc" stroke="#ffd27a" stroke-width="3"/><text x="${cx}" y="${cy - 104}" font-size="28" font-weight="700" fill="#fff" text-anchor="middle">auffalten</text><text x="${cx}" y="${cy + 126}" font-size="28" font-weight="700" fill="#fff" text-anchor="middle">8 Zacken</text></g>`;
  return s;
}

// ---------- BAUM ----------
function baumSvg() {
  let s = '';
  // Ständer im Schnitt
  s += `<g${F(0.1)}>`;
  s += `<path d="M230 560 L770 560 L710 960 L290 960 Z" fill="#2a3b33" stroke="#9fb5a6" stroke-width="5"/>`;
  s += `<path d="M262 600 L738 600 L686 930 L314 930 Z" fill="#14211b"/>`;
  s += `<rect x="300" y="752" width="0" height="0"/>`;
  s += `<path d="M286 740 L714 740 L686 930 L314 930 Z" fill="rgba(110,170,230,.55)"/>`; // Wasser
  s += `<rect x="438" y="270" width="124" height="610" fill="#6b4a30"/><rect x="438" y="270" width="124" height="610" fill="url(#bark)"/>`;
  s += `<ellipse cx="500" cy="880" rx="62" ry="14" fill="#f0d3a2" stroke="#b8925e" stroke-width="2"/>`;
  s += `<rect x="330" y="640" width="108" height="16" rx="6" fill="#c9cfd0"/><rect x="562" y="640" width="108" height="16" rx="6" fill="#c9cfd0"/>`;
  s += `<path d="M286 740 L714 740 L686 930 L314 930 Z" fill="rgba(110,170,230,.30)"/>`;
  s += `<defs><pattern id="bark" width="24" height="40" patternUnits="userSpaceOnUse"><path d="M4 0 q6 20 0 40 M16 0 q-5 20 2 40" stroke="rgba(0,0,0,.25)" stroke-width="3" fill="none"/></pattern></defs>`;
  s += `</g>`;
  // Wasserlinie + Schnitt
  s += `<line x1="240" y1="740" x2="760" y2="740" stroke="#ffd36b" stroke-width="6"${D(0.5, 1.2)}/>`;
  s += `<g${F(1.0)}><text x="785" y="735" font-size="32" font-weight="800" fill="#ffd36b">Wasserlinie</text></g>`;
  s += `<g${F(1.3)}><line x1="420" y1="880" x2="160" y2="880" stroke="#fff" stroke-width="3" stroke-dasharray="10 8"/><text x="70" y="870" font-size="32" font-weight="800" fill="#fff">Schnitt-</text><text x="70" y="910" font-size="32" font-weight="800" fill="#fff">fläche</text></g>`;
  s += `<g${F(1.6)}><line x1="610" y1="752" x2="610" y2="868" stroke="#ffd36b" stroke-width="4" marker-end="url(#ab)" marker-start="url(#ab2)"/><text x="630" y="825" font-size="28" font-weight="700" fill="#ffd36b">immer drüber</text>
  <defs><marker id="ab" viewBox="0 0 10 10" refX="5" refY="9" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#ffd36b"/></marker><marker id="ab2" viewBox="0 0 10 10" refX="5" refY="9" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#ffd36b"/></marker></defs></g>`;
  // Finger
  s += `<g${F(2.0)}><path d="M930 420 L705 700 q-16 30 10 44 q26 12 44 -14 L975 470 Z" fill="#e8b48c" stroke="#a87250" stroke-width="3"/><path d="M712 712 q6 -14 22 -8 l-6 20 q-14 4 -16 -12z" fill="#f8dcc8" stroke="#c08a66" stroke-width="2"/><path d="M800 600 q14 6 24 -2 M840 550 q14 6 24 -2" stroke="#a87250" stroke-width="3" fill="none"/>
  <text x="560" y="340" font-size="32" font-weight="800" fill="#fff">Finger-Test:</text><text x="560" y="380" font-size="30" fill="#fff">nass = gut</text></g>`;
  return s;
}

// ---------- KERZE ----------
function kerzeSvg() {
  let s = '';
  s += `<g${F(0.1)}>`;
  s += `<rect x="360" y="300" width="280" height="700" rx="14" fill="rgba(255,255,255,.06)" stroke="rgba(255,255,255,.75)" stroke-width="5"/>`;
  s += `<rect x="366" y="390" width="268" height="604" rx="10" fill="rgba(140,190,200,.22)"/>`;
  // Rosmarin
  s += `<path d="M450 990 L470 520 M520 990 L540 560 M590 990 L560 600" stroke="#5f9a63" stroke-width="5" fill="none"/>`;
  for (let i = 0; i < 18; i++) { const y = 560 + i * 24, x = 455 + (i % 3) * 45; s += `<path d="M${x} ${y} l-22 -14 M${x + 8} ${y} l22 -14" stroke="#7fbf7f" stroke-width="4"/>`; }
  // Orangenscheiben an der Wand
  [[388, 520], [612, 700], [388, 840]].forEach(([x, y]) => { s += `<circle cx="${x}" cy="${y}" r="44" fill="#f39a3b" stroke="#ffd08a" stroke-width="5"/><circle cx="${x}" cy="${y}" r="30" fill="none" stroke="#ffe2b0" stroke-width="2"/>`; });
  // Cranberries
  
  for (let i = 0; i < 34; i++) { const x = 385 + (i * 61) % 230, y = 420 + ((i * 97) % 560); s += `<circle cx="${x}" cy="${y}" r="13" fill="#c21f3a" stroke="#7a0f22" stroke-width="2"/><circle cx="${x-4}" cy="${y-4}" r="3" fill="#ff8a9a"/>`; }
  // Kerze
  s += `<ellipse cx="500" cy="392" rx="70" ry="16" fill="#fff8ec"/><rect x="430" y="370" width="140" height="22" fill="#fff8ec"/><ellipse cx="500" cy="370" rx="70" ry="16" fill="#fffdf6"/>`;
  s += `<path d="M500 312 q16 26 0 50 q-16 -24 0 -50" fill="#ffcf5a"/>`;
  s += `</g>`;
  // Rand-Abstand
  s += `<g${F(1.2)}><line x1="670" y1="300" x2="670" y2="390" stroke="#fff" stroke-width="3"/><line x1="655" y1="300" x2="685" y2="300" stroke="#fff" stroke-width="3"/><line x1="655" y1="390" x2="685" y2="390" stroke="#fff" stroke-width="3"/><text x="700" y="356" font-size="32" font-weight="800" fill="#fff">gut 3 cm</text></g>`;
  // Nummern
  const n = (x, y, k, t) => `<g${F(t)}><circle cx="${x}" cy="${y}" r="30" fill="#e23a4e" stroke="#fff" stroke-width="3"/><text x="${x}" y="${y + 11}" font-size="32" font-weight="800" fill="#fff" text-anchor="middle">${k}</text></g>`;
  s += n(280, 760, 1, 0.4) + n(280, 520, 2, 0.8) + n(720, 860, 3, 1.2) + n(720, 470, 4, 1.6);
  s += `<g stroke="rgba(255,255,255,.6)" stroke-width="2"><line x1="310" y1="760" x2="460" y2="760"/><line x1="310" y1="520" x2="345" y2="520"/><line x1="690" y1="860" x2="600" y2="860"/><line x1="690" y1="470" x2="560" y2="392"/></g>`;
  return s;
}

// ---------- GESCHENK ----------
function geschenkSvg() {
  let s = '';
  const box = (cx, cy) => `<rect x="${cx - 130}" y="${cy - 130}" width="260" height="260" rx="8" fill="#2f4a3a" stroke="#97b39f" stroke-width="3"/>`;
  const jute = (cx, cy) => `<rect x="${cx - 10}" y="${cy - 140}" width="20" height="280" fill="#c9a26b"/><rect x="${cx - 140}" y="${cy - 10}" width="280" height="20" fill="#c9a26b"/>`;
  const P = [[175, 520], [500, 520], [825, 520]];
  // Panel 1
  s += `<g${F(0.1)}>${box(...P[0])}${jute(...P[0])}<circle cx="${P[0][0]}" cy="${P[0][1]}" r="20" fill="#b48a52"/>
  <text x="${P[0][0]}" y="720" font-size="30" font-weight="700" fill="#fff" text-anchor="middle">längs + quer</text></g>`;
  // Panel 2: Zweig + Zimt
  s += `<g${F(0.6)}>${box(...P[1])}${jute(...P[1])}
  <path d="M${P[1][0] - 90} ${P[1][1] + 70} L${P[1][0] + 90} ${P[1][1] - 70}" stroke="#4f8a55" stroke-width="7"/>`;
  for (let i = 0; i < 9; i++) { const x = P[1][0] - 80 + i * 20, y = P[1][1] + 62 - i * 15.5; s += `<path d="M${x} ${y} l-14 -22 M${x} ${y} l22 8" stroke="#6fb276" stroke-width="5"/>`; }
  s += `<rect x="${P[1][0] - 80}" y="${P[1][1] - 12}" width="160" height="24" rx="12" fill="#8a4b25" transform="rotate(-20 ${P[1][0]} ${P[1][1]})"/><circle cx="${P[1][0]}" cy="${P[1][1]}" r="20" fill="#b48a52"/>
  <text x="${P[1][0]}" y="720" font-size="30" font-weight="700" fill="#fff" text-anchor="middle">unter den Knoten</text></g>`;
  // Panel 3: Orange + Schleife
  s += `<g${F(1.1)}>${box(...P[2])}${jute(...P[2])}
  <path d="M${P[2][0]} ${P[2][1]} q-70 -60 -80 -10 q10 40 80 10 q70 -60 80 -10 q-10 40 -80 10" fill="none" stroke="#c9a26b" stroke-width="12"/>
  <circle cx="${P[2][0]}" cy="${P[2][1] + 52}" r="40" fill="#f39a3b" stroke="#ffd08a" stroke-width="5"/>`;
  for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; s += `<line x1="${P[2][0]}" y1="${P[2][1] + 52}" x2="${(P[2][0] + 30 * Math.cos(a)).toFixed(1)}" y2="${(P[2][1] + 52 + 30 * Math.sin(a)).toFixed(1)}" stroke="#ffe2b0" stroke-width="3"/>`; }
  s += `<text x="${P[2][0]}" y="720" font-size="30" font-weight="700" fill="#fff" text-anchor="middle">Orange + Schleife</text></g>`;
  s += `<g${F(0.3)}><text x="180" y="355" font-size="40" font-weight="800" fill="#f39a3b" text-anchor="middle">1</text><text x="500" y="355" font-size="40" font-weight="800" fill="#f39a3b" text-anchor="middle">2</text><text x="820" y="355" font-size="40" font-weight="800" fill="#f39a3b" text-anchor="middle">3</text></g>`;
  return s;
}

// ---------- GLAS ----------
function glasSvg() {
  let s = '';
  s += `<g${F(0.1)}>`;
  s += `<rect x="350" y="330" width="300" height="56" rx="10" fill="#4a4a52" stroke="#9aa" stroke-width="3"/>`;
  s += `<path d="M360 386 L640 386 Q690 420 690 480 L690 940 Q690 990 640 990 L360 990 Q310 990 310 940 L310 480 Q310 420 360 386 Z" fill="rgba(200,220,255,.10)" stroke="rgba(255,255,255,.75)" stroke-width="5"/>`;
  s += `<path d="M314 860 L686 860 L686 940 Q686 986 640 986 L360 986 Q314 986 314 940 Z" fill="#eef3ff"/>`;
  for (let i = 0; i < 70; i++) { const x = 325 + (i * 53) % 350, y = 868 + (i * 37) % 110; s += `<rect x="${x}" y="${y}" width="9" height="9" fill="#c9d6f2" transform="rotate(${i * 23} ${x} ${y})"/>`; }
  s += `<path d="M470 870 L500 560 M500 640 L560 590 M490 720 L430 680" stroke="#4f8a55" stroke-width="7" fill="none"/>`;
  for (let i = 0; i < 12; i++) { const y = 600 + i * 22, x = 480 + i * 1.5; s += `<path d="M${x} ${y} l-24 -10 M${x} ${y} l24 -10" stroke="#6fb276" stroke-width="4"/>`; }
  s += `<ellipse cx="590" cy="835" rx="34" ry="46" fill="#7a4a2a"/>`;
  for (let i = 0; i < 6; i++) s += `<path d="M562 ${800 + i * 13} q28 10 56 0" stroke="#a8724a" stroke-width="4" fill="none"/>`;
  s += `</g>`;
  // LED-Kette
  s += `<path d="M424 826 Q690 720 600 430 Q560 400 400 520 Q300 560 420 640 Q600 700 380 770 Q330 800 450 830" fill="none" stroke="#c8a060" stroke-width="3"${D(0.9, 1.9)}/>`;
  const leds = [[560, 430], [460, 495], [370, 560], [470, 640], [590, 680], [470, 740], [390, 775], [440, 826]];
  s += `<g${F(1.6)}>` + leds.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="16" fill="rgba(255,190,90,.35)"/><circle cx="${x}" cy="${y}" r="7" fill="#ffd27a"/>`).join('') + `</g>`;
  s += `<g${F(1.2)}><rect x="360" y="818" width="64" height="40" rx="6" fill="#2b2f3a" stroke="#ffb347" stroke-width="3"/><rect x="372" y="828" width="16" height="20" rx="2" fill="#ffb347"/></g>`;
  const n = (x, y, k, t) => `<g${F(t)}><circle cx="${x}" cy="${y}" r="30" fill="#ffb347"/><text x="${x}" y="${y + 11}" font-size="32" font-weight="800" fill="#1a1a2a" text-anchor="middle">${k}</text></g>`;
  s += n(240, 920, 1, 0.4) + n(240, 640, 2, 0.8) + n(240, 780, 3, 1.2) + n(860, 360, 4, 1.4);
  s += `<g stroke="rgba(255,255,255,.55)" stroke-width="2"><line x1="270" y1="920" x2="320" y2="920"/><line x1="270" y1="640" x2="470" y2="640"/><line x1="270" y1="780" x2="360" y2="830"/><line x1="830" y1="360" x2="652" y2="358"/></g>`;
  return s;
}

// ---------- MEISE ----------
function meiseSvg() {
  let s = '';
  const cell = (x, y, k, t, inner, lab) => `<g${F(t)}><rect x="${x}" y="${y}" width="400" height="300" rx="24" fill="#ffffff" stroke="#d9e3d5" stroke-width="3"/><circle cx="${x + 40}" cy="${y + 40}" r="24" fill="#2f5d3a"/><text x="${x + 40}" y="${y + 50}" font-size="28" font-weight="800" fill="#fff" text-anchor="middle">${k}</text>${inner}<text x="${x + 200}" y="${y + 280}" font-size="28" font-weight="700" fill="#2f5d3a" text-anchor="middle">${lab}</text></g>`;
  // 1 Topf
  let a = `<path d="M150 450 L330 450 L318 560 Q316 580 296 580 L184 580 Q164 580 162 560 Z" fill="#5d6b74"/><rect x="130" y="440" width="220" height="16" rx="8" fill="#3f4a51"/><path d="M175 445 q15 -30 0 -60 M240 445 q15 -30 0 -60 M305 445 q15 -30 0 -60" stroke="#c9b28a" stroke-width="5" fill="none"/><path d="M180 470 L300 470" stroke="#f3e7c4" stroke-width="18"/>`;
  s += cell(80, 330, 1, 0.1, a, 'Fett schmelzen');
  // 2 Schüssel 1:1
  let b = `<path d="M560 470 Q560 580 700 580 Q840 580 840 470 Z" fill="#c9d6c4"/><ellipse cx="700" cy="470" rx="140" ry="26" fill="#e7d9b0"/>`;
  for (let i = 0; i < 40; i++) s; for (let i = 0; i < 36; i++) { b += `<ellipse cx="${590 + (i * 47) % 220}" cy="${460 + (i * 13) % 22}" rx="6" ry="4" fill="#8a6a3a"/>`; }
  b += `<text x="700" y="420" font-size="44" font-weight="800" fill="#2f5d3a" text-anchor="middle">1 : 1</text>`;
  s += cell(520, 330, 2, 0.5, b, 'Körner einrühren');
  // 3 Zapfen + Spatel
  let c = `<ellipse cx="260" cy="820" rx="62" ry="92" fill="#7a4a2a"/>`;
  for (let i = 0; i < 7; i++) c += `<path d="M206 ${745 + i * 22} q54 18 108 0" stroke="#a8724a" stroke-width="6" fill="none"/>`;
  c += `<path d="M206 760 q54 18 108 0 L314 860 q-54 18 -108 0 Z" fill="rgba(243,231,196,.85)"/><rect x="300" y="700" width="110" height="20" rx="8" fill="#b89668" transform="rotate(35 300 700)"/>`;
  s += cell(80, 670, 3, 0.9, c, 'in die Schuppen streichen');
  // 4 Aufhängen
  let d = `<path d="M580 745 L880 730" stroke="#5a3d25" stroke-width="12"/><line x1="700" y1="740" x2="700" y2="770" stroke="#c9a26b" stroke-width="4"/><ellipse cx="700" cy="830" rx="44" ry="64" fill="#7a4a2a"/><path d="M660 800 q40 14 80 0 M660 830 q40 14 80 0 M662 860 q38 12 76 0" stroke="#f3e7c4" stroke-width="6" fill="none"/>
  <ellipse cx="790" cy="800" rx="26" ry="20" fill="#f2c230"/><circle cx="806" cy="782" r="14" fill="#1d2a44"/><circle cx="810" cy="780" r="5" fill="#fff"/><path d="M818 786 l12 4 l-12 3" fill="#333"/>`;
  s += cell(520, 670, 4, 1.3, d, 'schattig aufhängen');
  return s;
}

const common = { t0: 0.15, dt: 0.2, fs: 46, nb: 66, pt: 4, gap: 18, zg: 'Zeichnung · Vorderseite KI-generiert' };
const pins = {
  glas: { ...common, bg: '#0f1d3d', glow: 'rgba(255,179,71,.14)', grain: '255,255,255', ink: '#ffffff', acc: '#ffb347', numInk: '#0f1d3d', mute: 'rgba(255,255,255,.7)',
    kick: 'SCHNEE IM GLAS', title: 'So füllst du das Glas', titleFont: "500 76px/1.0 'Cormorant Garamond'",
    svg: glasSvg(), stepTop: 1000, steps: ['3–4 cm grobes Salz einfüllen.', 'Zweig und Zapfen hineinstecken.', 'Lichterkette einlegen und einschalten.', 'Deckel schließen.'], note: 'Batterie-Lichterkette statt Kerze.' },
  kerze: { ...common, bg: '#10261c', glow: 'rgba(226,58,78,.14)', grain: '255,255,255', ink: '#ffffff', acc: '#e23a4e', numInk: '#ffffff', mute: 'rgba(255,255,255,.7)',
    kick: 'SCHWIMMKERZE IM GLAS', title: '<i>So schichtest du das Glas</i>', titleFont: "500 70px/1.05 'Playfair Display'",
    svg: '<g transform="translate(75,-25) scale(0.85)">' + kerzeSvg() + '</g>', stepTop: 880, steps: ['Rosmarin ins hohe Glas stellen.', 'Orangenscheiben an die Glaswand drücken.', 'Cranberries rein, Wasser bis gut 3 cm unter den Rand.', 'Schwimmkerze auflegen. Nie unbeaufsichtigt brennen lassen.'] },
};
for (const [k, c] of Object.entries(pins)) fs.writeFileSync(`back_${k}.html`, page(c));
console.log('ok', Object.keys(pins).join(' '));

// ---------- v3 für SONNE, STERN, BAUM, GESCHENK, MEISE (21.12.2026, Wochenpaket 22.–28.12.) ----------
// Gleicher Stil wie GLAS v3: Schritte 46 px, kurz, alle nach ca. 1 s sichtbar, Rückseite 8 s.
const dark = { grain: '255,255,255', ink: '#ffffff', mute: 'rgba(255,255,255,.6)' };
const pins3 = {
  sonne: { ...common, ...dark, bg: '#141a36', glow: 'rgba(255,140,80,.16)', acc: '#ffb36b', numInk: '#141a36',
    kick: 'KÜRZESTER TAG · KASSEL', title: 'So verschiebt sich<br>das Tageslicht', titleFont: "500 74px/1.0 'Cormorant Garamond'",
    svg: sonneSvg(), stepTop: 1040, steps: ['Abends: seit 12.12. später dunkel.', 'Morgens: bis Silvester später hell.', 'Der 21.12. ist der kürzeste Tag.', 'Ende Januar: fast 1 h mehr Abendlicht.'],
    src: 'Zeiten für Kassel, berechnet nach NOAA-Verfahren' },
  stern: { ...common, ...dark, bg: '#0d1533', glow: 'rgba(255,210,122,.12)', acc: '#ffd27a', numInk: '#0d1533',
    kick: 'FENSTERSTERN · BLATT 20 × 20 CM', title: 'Schnittmuster für 8 Zacken', titleFont: "700 68px/1.05 'Playfair Display'",
    svg: sternSvg(), stepTop: 1215, steps: ['Beide Schnitte durch alle 8 Lagen.', 'Stück mit der Blattmitte auffalten.'],
    src: 'Schnittmuster aus einer Faltsimulation, nicht nachgebastelt. Stern vorne: KI-Visualisierung.' },
  baum: { ...common, ...dark, bg: '#0f2a20', glow: 'rgba(232,196,106,.10)', acc: '#e8c46a', numInk: '#0f2a20',
    kick: 'CHRISTBAUM FRISCH HALTEN', title: 'So prüfst du es zu Hause', titleFont: "600 70px/1.05 Fraunces",
    svg: baumSvg(), stepTop: 975, steps: ['Nicht frisch geschnitten? 6 mm absägen.', 'Richtwert: 0,4&nbsp;L je cm, meist mind. 4&nbsp;L.', 'Täglich: Schnitt im Wasser?', 'Trocken? Sofort nachfüllen.'],
    src: 'Quelle: Penn State Extension, „Caring for Your Cut Christmas Tree“' },
  geschenk: { ...common, ...dark, bg: '#20262e', glow: 'rgba(243,154,59,.12)', acc: '#f39a3b', numInk: '#20262e',
    kick: 'SCHLEIFE OHNE PLASTIK', title: 'So bindest du sie', titleFont: "700 72px/1.05 'Playfair Display'",
    svg: geschenkSvg(), stepTop: 800, steps: ['Jute längs und quer, oben verknoten.', 'Zweig und Zimtstange unter den Knoten.', 'Orangenscheibe auffädeln, Schleife binden.'] },
  meise: { ...common, bg: '#eef3ec', glow: 'rgba(242,194,48,.18)', grain: '40,60,40', ink: '#1f3324', acc: '#2f5d3a', numInk: '#ffffff', mute: 'rgba(31,51,36,.65)',
    kick: 'WINTERFUTTER FÜR MEISEN', title: 'So machst du den Futterzapfen', titleFont: "600 64px/1.05 Fraunces",
    svg: meiseSvg(), stepTop: 995, steps: ['Talg oder Kokosfett schmelzen.', 'Gleich viel Körner einrühren.', 'Warm in den Zapfen streichen.', 'Erst auskühlen, dann schattig aufhängen.'],
    src: 'Ohne Plastiknetz aufhängen. Rezept nach NABU; Zapfen als Träger ist unsere Übertragung.' },
};
for (const [k, c] of Object.entries(pins3)) fs.writeFileSync(`back_${k}.html`, page(c));
