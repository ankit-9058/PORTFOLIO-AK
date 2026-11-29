/* SVG drawing helpers, project schematics (battery, gear, relay, YOLO), case-study figures and the interactive simulation panel markup */
/* ---------- drawing helpers ---------- */
const svg = (vb, inner, cls = '', attrs = '') => `<svg viewBox="${vb}"${cls ? ` class="${cls}"` : ''}${attrs ? ' ' + attrs : ''} fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" role="img" aria-hidden="true">${inner}</svg>`;
const txt = (x, y, s, o = {}) => `<text x="${x}" y="${y}"${o.attr ? ' ' + o.attr : ''} fill="${o.fill || 'currentColor'}" stroke="none" font-family="Inter,system-ui,sans-serif" font-size="${o.size || 10}" font-weight="${o.w || 600}" text-anchor="${o.a || 'start'}" letter-spacing=".07em"${o.op ? ` opacity="${o.op}"` : ''}>${s}</text>`;
const gearPath = (n, ro, ri, cx, cy, phase = 0) => { const pts = [], st = Math.PI * 2 / n, rw = st * .5, tw = st * .26; for (let i = 0; i < n; i++) { const a = i * st + phase;[[ri, a - rw / 2], [ro, a - tw / 2], [ro, a + tw / 2], [ri, a + rw / 2]].forEach(([r, t]) => pts.push((cx + r * Math.cos(t)).toFixed(2) + ',' + (cy + r * Math.sin(t)).toFixed(2))) } return pts.join(' ') };
const gearG = (cx, cy, n, ro, ri, bore, role, holeR, holeN, key, ratio = 1, phase = 0) => {
  let h = '';
  if (holeN) for (let i = 0; i < holeN; i++) { const a = i * Math.PI * 2 / holeN - Math.PI / 2 + phase; h += `<circle cx="${(cx + holeR * Math.cos(a)).toFixed(1)}" cy="${(cy + holeR * Math.sin(a)).toFixed(1)}" r="${(ro * .1).toFixed(1)}" fill="rgba(20,20,20,.28)"/>` }
  return `<g data-gear="${role}" data-cx="${cx}" data-cy="${cy}" data-ratio="${ratio}"><polygon points="${gearPath(n, ro, ri, cx, cy, phase)}" stroke-width="1.8"/><circle cx="${cx}" cy="${cy}" r="${(ri * .66).toFixed(1)}" opacity=".4"/>${h}<circle cx="${cx}" cy="${cy}" r="${bore}" fill="rgba(20,20,20,.28)"/>${key ? `<rect x="${(cx - bore * .3).toFixed(1)}" y="${(cy - bore * 1.3).toFixed(1)}" width="${(bore * .6).toFixed(1)}" height="${(bore * .45).toFixed(1)}" fill="rgba(20,20,20,.28)"/>` : ''}</g>`;
};

/* ---------- project art ---------- */
const artBattery = (acc = '#fff') => {
  const hot = acc === '#fff' ? '#fde047' : '#f97316';
  return svg('0 0 420 250', `
${txt(103, 38, 'BATTERY PACK', { a: 'middle' })}
${txt(103, 52, 'STAGE 1 · PUMP + FAN', { a: 'middle', size: 8, fill: acc, attr: 'data-bat-stage' })}
<rect x="18" y="58" width="170" height="112" rx="12" stroke-width="2"/>
${[0, 1, 2, 3, 4].map(i => `<rect class="bat-cell" data-bat-cell x="${30 + i * 31}" y="72" width="21" height="84" rx="5" fill="${hot}" opacity=".85"/>`).join('')}
<rect x="18" y="176" width="170" height="18" rx="7" fill="${acc}" fill-opacity=".26" stroke="${acc}" data-bat-plate/>
${txt(103, 214, 'COPPER COLD PLATE', { a: 'middle', size: 8.5, fill: acc })}
<path d="M188 185H224M264 185H372V154" stroke-width="2" opacity=".35"/>
<path d="M300 154V236H100V194" stroke-width="2" opacity=".35"/>
<path class="flow" data-bat-hot d="M188 185H224M264 185H372V154" stroke="${hot}" stroke-width="3"/>
<path class="flow" data-bat-cold d="M300 154V236H100V194" stroke="${acc}" stroke-width="3"/>
<circle cx="244" cy="185" r="20" stroke-width="2" fill="rgba(14,165,233,.08)"/>
<g data-impeller="244,185"><path d="M244 170v30M229 185h30M234 175l20 20M254 175l-20 20" stroke="${acc}" stroke-width="1.9" opacity=".9"/><circle cx="244" cy="185" r="4" fill="${acc}"/></g>
${txt(244, 224, 'PUMP', { a: 'middle', size: 9 })}
<rect x="290" y="58" width="112" height="96" rx="10" stroke-width="2" data-bat-rad/>
${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${302 + i * 14} 68v76" opacity=".5"/>`).join('')}
${txt(346, 46, 'RADIATOR + PELTIER', { a: 'middle', size: 8.5 })}
${[312, 346, 380].map(x => `<g class="air-flow" data-bat-air><path d="M${x} 50V28m-5 6 5-6 5 6" stroke="${hot}" stroke-width="1.8" opacity=".95"/></g>`).join('')}
${txt(346, 18, 'HEAT OUT (AIR)', { a: 'middle', size: 8.5, fill: hot })}
${txt(18, 246, 'HYBRID · LIQUID + PELTIER', { size: 8.5, op: '.7' })}`, 'art', 'data-bat-sim="1"');
};
const artGear = (acc = '#fff') => svg('0 0 420 250', `
<circle data-gear="driver" data-cx="140" data-cy="125" data-ratio="1" cx="140" cy="125" r="84" stroke="${acc}" stroke-dasharray="6 8" opacity=".6"/>
<circle data-gear="driven" data-cx="280" data-cy="125" data-ratio="-1.5" cx="280" cy="125" r="56" stroke="${acc}" stroke-dasharray="6 8" opacity=".6"/>
${gearG(140, 125, 24, 91, 75, 20, 'driver', 48, 6, true, 1, 0)}
${gearG(280, 125, 16, 63, 47, 14, 'driven', 0, 0, false, -1.5, Math.PI / 16)}
${txt(140, 129, '24T', { a: 'middle', size: 12 })}
${txt(280, 129, '16T', { a: 'middle', size: 10 })}
${txt(140, 22, 'DRIVER · 1×', { a: 'middle', size: 9, fill: acc })}
${txt(280, 22, 'DRIVEN · 1.5×', { a: 'middle', size: 9, fill: acc })}
<path d="M140 226v12M280 226v12M140 232h140" opacity=".6"/>
${txt(210, 222, 'CENTRE DISTANCE · 1.50:1 RATIO', { a: 'middle', size: 8.5, op: '.78' })}`, 'art', 'data-gear-pair="1"');
const artRelay = (acc = '#fff') => svg('0 0 420 250', `
${txt(210, 32, 'CURRENT-WINDOW SWITCHING', { a: 'middle' })}
${txt(210, 50, 'LOW ZONE · 1.8 A · R1 ON', { a: 'middle', size: 9, fill: acc, attr: 'data-rel-zone' })}
<rect x="24" y="96" width="92" height="56" rx="9" stroke-width="2"/>
${txt(70, 117, 'ACS712', { a: 'middle', size: 10.5 })}${txt(70, 134, '1.8 A', { a: 'middle', size: 11, fill: acc, attr: 'data-rel-amps' })}
<path d="M116 122H150" stroke-width="2" opacity=".35"/><path class="flow" data-rel-in d="M116 122H150" stroke="${acc}" stroke-width="3"/>
${txt(133, 113, 'A0', { a: 'middle', size: 8, fill: acc })}
<rect x="150" y="70" width="104" height="110" rx="10" stroke-width="2"/>
${txt(202, 104, 'ARDUINO', { a: 'middle', size: 11 })}${txt(202, 120, 'NANO', { a: 'middle', size: 9, op: '.75' })}${txt(202, 146, '500 ms DB', { a: 'middle', size: 8, fill: acc, attr: 'data-rel-db' })}
<path d="M254 100H296M254 164H296" stroke-width="2" opacity=".3"/>
<path class="flow sim-wire" data-rel-w1 d="M254 100H296" stroke="${acc}" stroke-width="2.8"/>
<path class="flow sim-wire paused" data-rel-w2 d="M254 164H296" stroke="${acc}" stroke-width="2.8"/>
${txt(275, 93, 'D2', { a: 'middle', size: 8, fill: acc })}${txt(275, 157, 'D3', { a: 'middle', size: 8, fill: acc })}
<rect class="sim-box" data-rel-b1 x="296" y="76" width="76" height="48" rx="8" stroke="${acc}" fill="${acc}" fill-opacity=".16"/>
${txt(334, 96, 'RELAY 1', { a: 'middle', size: 10 })}${txt(334, 112, '0.3–3.0 A', { a: 'middle', size: 8.5, fill: acc })}
<rect class="sim-box" data-rel-b2 x="296" y="140" width="76" height="48" rx="8" stroke="currentColor" fill="${acc}" fill-opacity="0" opacity=".45"/>
${txt(334, 160, 'RELAY 2', { a: 'middle', size: 10 })}${txt(334, 176, '3.0–5.0 A', { a: 'middle', size: 8.5, fill: acc })}
<path d="M372 100h12M372 164h12" stroke-width="2"/>
<rect x="384" y="84" width="30" height="32" rx="6" stroke="${acc}"/><rect x="384" y="148" width="30" height="32" rx="6" stroke="${acc}"/>
<circle cx="406" cy="92" r="3" class="led-d1 lit" data-rel-l1 fill="${acc}"/><circle cx="406" cy="156" r="3" class="led-d2" data-rel-l2 fill="${acc}"/>
${txt(397, 108, 'D1', { a: 'middle', size: 9 })}${txt(397, 172, 'D2', { a: 'middle', size: 9 })}
<path d="M70 152v20H50v24" stroke-width="2"/>
<path d="M36 200h28M42 210h16M36 220h28M42 230h16" stroke-width="2"/>
<path d="M50 230v10h152v-60" stroke-width="2" opacity=".35"/><path class="flow" d="M50 230v10h152v-60" stroke="${acc}" stroke-width="2.5" opacity=".85"/>
${txt(86, 232, '12 V BATTERY', { size: 9, fill: acc })}`, 'art', `data-rel-sim="1" data-acc="${acc}"`);

/* ---------- case-study figures ---------- */
const figPaths = (acc) => {
  const box = (x, y, l) => `<rect x="${x}" y="${y}" width="64" height="38" rx="8"/>${l.map((s, i) => txt(x + 32, y + (l.length > 1 ? 16 + i * 13 : 23), s, { a: 'middle', size: 8.5 })).join('')}`;
  const row = (y, labels) => labels.map((l, i) => box(16 + i * 88, y, l)).join('') + [0, 1, 2].map(i => `<path d="M${80 + i * 88} ${y + 19}h20m-6-5 6 5-6 5" stroke="${acc}"/>`).join('');
  return svg('0 0 360 220', `${txt(16, 34, 'AIR PATH', { size: 9, fill: acc })}${row(46, [['PACK'], ['FINS'], ['AIR', 'FLOW'], ['AMBIENT']])}
${txt(16, 126, 'LIQUID PATH', { size: 9, fill: acc })}${row(138, [['PACK'], ['COLD', 'PLATE'], ['PUMP'], ['RADIATOR']])}
${txt(16, 206, 'Both paths run together — the hybrid layout.', { size: 9, op: '.7' })}`);
};
const figDocs = (acc) => svg('0 0 360 220', `
<rect x="30" y="34" width="130" height="164" rx="10" opacity=".4"/>
<rect x="46" y="22" width="130" height="164" rx="10" stroke-width="2"/>
${txt(62, 48, 'FORM 1', { size: 11, fill: acc })}
${[0, 1, 2, 3, 4, 5].map(i => `<path d="M62 ${68 + i * 18}h${98 - (i % 3) * 22}" opacity=".55"/>`).join('')}
<circle cx="140" cy="164" r="24" stroke="${acc}" stroke-dasharray="5 5"/>
${txt(140, 161, 'IN', { a: 'middle', size: 8, fill: acc })}${txt(140, 172, 'PROGRESS', { a: 'middle', size: 7, fill: acc })}
<path d="M196 60h56m-8-6 8 6-8 6" stroke="${acc}"/>
<rect x="252" y="34" width="86" height="52" rx="9"/><text x="295" y="56" fill="currentColor" stroke="none" font-family="Inter,sans-serif" font-size="9" font-weight="600" text-anchor="middle">CAD</text>${txt(295, 72, 'MODEL', { a: 'middle', size: 8, op: '.7' })}
<path d="M196 120h56m-8-6 8 6-8 6" stroke="${acc}"/>
<rect x="252" y="94" width="86" height="52" rx="9"/>${txt(295, 116, 'REPORT', { a: 'middle', size: 9 })}${txt(295, 132, 'PMP', { a: 'middle', size: 8, op: '.7' })}
<rect x="252" y="154" width="86" height="44" rx="9"/>${txt(295, 180, 'SLIDES', { a: 'middle', size: 9 })}`);
const figTeeth = (acc) => svg('0 0 360 220', `
<path d="M20 70H320" stroke-dasharray="5 6" opacity=".55"/>
<path d="M20 120H320" stroke="${acc}" stroke-dasharray="7 5"/>
<path d="M20 170H320" stroke-width="2"/>
${[0, 1, 2].map(i => { const x = 40 + i * 100; return `<polygon points="${x},170 ${x + 15},70 ${x + 45},70 ${x + 60},170" stroke-width="1.8"/>` }).join('')}
${txt(20, 62, 'TIP', { size: 8, op: '.7' })}${txt(20, 112, 'PITCH', { size: 8, fill: acc })}${txt(20, 162, 'ROOT', { size: 8, op: '.7' })}
<path d="M330 70v50m-4-44 4-6 4 6m-8 38 4 6 4-6" stroke="${acc}"/>
${txt(340, 99, 'a', { size: 11, fill: acc })}
<path d="M330 120v50m-4-44 4-6 4 6m-8 38 4 6 4-6" stroke="${acc}"/>
${txt(340, 149, 'b', { size: 11, fill: acc })}
${txt(20, 202, 'a addendum · b dedendum · pitch = m·z/2', { size: 9, op: '.7' })}`);
const figWindows = (acc) => {
  const X = v => 44 + v * 59.2;
  return svg('0 0 360 220', `
<path d="M${X(3)} 40v120" stroke="${acc}" stroke-dasharray="4 6" opacity=".6"/>
<rect x="${X(.3)}" y="64" width="${X(3) - X(.3)}" height="28" rx="6" fill="${acc}" fill-opacity=".3" stroke="${acc}"/>
<path d="M${X(3)} 64H340M${X(3)} 92H340" stroke="${acc}" stroke-dasharray="5 5" opacity=".8"/>
${txt(30, 83, 'R1', { a: 'end', size: 10 })}
<rect x="${X(3)}" y="112" width="${340 - X(3)}" height="28" rx="6" fill="${acc}" fill-opacity=".55" stroke="${acc}"/>
${txt(30, 131, 'R2', { a: 'end', size: 10 })}
${txt(280, 52, 'BOTH ON 3–5 A', { a: 'middle', size: 8.5, fill: acc })}
<path d="M44 160H340" stroke-width="1.6"/>
${[0, 1, 2, 3, 4, 5].map(v => `<path d="M${X(v)} 160v6"/><text x="${X(v)}" y="180" fill="currentColor" stroke="none" font-family="Inter,sans-serif" font-size="9" text-anchor="middle">${v}</text>`).join('')}
${txt(192, 202, 'CURRENT (A) — R1 STAYS ON ABOVE 3 A', { a: 'middle', size: 8.5, op: '.7' })}`);
};
const figDebounce = (acc) => svg('0 0 360 220', `
${txt(16, 32, 'RAW A0', { size: 9, op: '.75' })}
<path d="M16 76H96V44h12v32h10V44h10v32h12V44H344" stroke-width="1.8"/>
<path d="M140 40v140M200 40v140" stroke-dasharray="4 6" opacity=".35"/>
<path d="M140 100h60m-60-6v12m60-12v12" stroke="${acc}"/>
${txt(170, 92, '500 ms', { a: 'middle', size: 9, fill: acc })}
${txt(16, 116, 'RELAY OUT', { size: 9, op: '.75' })}
<path d="M16 156H200v-32H344" stroke="${acc}" stroke-width="2.2"/>
<path d="M16 196H340m-8-5 8 5-8 5" opacity=".6"/>
${txt(16, 214, 'TIME', { size: 9, op: '.6' })}`);
const artYolo = (acc = '#fff') => svg('0 0 420 250', `
${txt(210, 32, 'ENCLOSURE & VISION ARCHITECTURE', { a: 'middle' })}
<rect x="24" y="54" width="372" height="156" rx="14" stroke-width="2" stroke-dasharray="6 5" opacity=".55"/>
<rect x="44" y="84" width="84" height="62" rx="10" stroke-width="2"/>
<rect data-yolo-box x="62" y="96" width="48" height="38" rx="4" stroke="${acc}" stroke-dasharray="5 3" opacity=".8"/>
<circle cx="86" cy="115" r="15" stroke="${acc}" stroke-width="2"/><circle cx="86" cy="115" r="5" class="led-d1 lit" fill="${acc}"/>
${txt(86, 162, 'CAMERA', { a: 'middle', size: 9, fill: acc })}
<path d="M128 115H166" stroke-width="2" opacity=".35"/><path class="flow" d="M128 115H166" stroke="${acc}" stroke-width="3"/>
<rect x="166" y="76" width="96" height="78" rx="10" stroke-width="2"/>
${txt(214, 106, 'MCU +', { a: 'middle', size: 11 })}${txt(214, 124, 'YOLO', { a: 'middle', size: 12, fill: acc })}${txt(214, 140, 'MID RANGE', { a: 'middle', size: 8, op: '.78', attr: 'data-yolo-tag' })}
<path d="M262 115H298" stroke-width="2" opacity=".35"/><path class="flow" d="M262 115H298" stroke="${acc}" stroke-width="3"/>
<rect x="298" y="88" width="82" height="54" rx="8" stroke="${acc}" stroke-width="2"/>
<rect x="308" y="100" width="62" height="22" rx="3" fill="${acc}" fill-opacity=".22"/>
${txt(339, 115, '1.42 m', { a: 'middle', size: 10.5, fill: acc, attr: 'data-yolo-read' })}${txt(339, 162, '0.91″ OLED', { a: 'middle', size: 9 })}
<rect x="148" y="170" width="132" height="26" rx="6" opacity=".8"/>
${txt(214, 187, 'BATTERY · BUCK · USB-C', { a: 'middle', size: 8.5, op: '.85' })}
${txt(24, 234, 'FUSION 360 ENCLOSURE · 4× CORNER FASTENERS', { size: 9, op: '.7' })}`, 'art', `data-yolo-sim="1" data-acc="${acc}"`);
const figYoloPorts = (acc) => svg('0 0 360 220', `
<rect x="76" y="42" width="208" height="128" rx="14" stroke-width="2"/>
${[[92, 58], [268, 58], [92, 154], [268, 154]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" stroke="${acc}" fill="${acc}" fill-opacity=".2"/>`).join('')}
<rect x="128" y="54" width="104" height="38" rx="5" opacity=".65"/>${txt(180, 76, 'BATTERY', { a: 'middle', size: 8.5 })}
<rect x="112" y="104" width="82" height="44" rx="5" stroke="${acc}" fill="${acc}" fill-opacity=".14"/>${txt(153, 130, 'POWER PCB', { a: 'middle', size: 8, fill: acc })}
<rect x="206" y="108" width="54" height="42" rx="5"/>${txt(233, 132, 'MCU', { a: 'middle', size: 8.5 })}
<path d="M76 80v52" stroke="${acc}" stroke-width="4"/>${txt(66, 110, 'OLED', { a: 'end', size: 8.5, fill: acc })}
<path d="M284 86v40" stroke="${acc}" stroke-width="4"/>${txt(294, 110, 'CAM', { size: 8.5, fill: acc })}
${txt(180, 26, 'TOP SECTION · INTERNAL STACK-UP', { a: 'middle', size: 9, fill: acc })}
${txt(180, 192, 'GRILLE · SLIDE SWITCH · USB-C ON FRONT WALL', { a: 'middle', size: 8.5, op: '.75' })}`);
const specTable = () => `<table class="spec"><tbody>${[['Tooth count', '24'], ['Target volume', '81,601 mm³'], ['Reference', 'SolidWorks Practice Problem 3.3'], ['Modelled in', 'Fusion 360'], ['Model type', 'Parametric, editable'], ['Volume check', 'Matched target', 'ok']].map(r => `<tr><td>${r[0]}</td><td class="${r[2] || ''}">${r[1]}</td></tr>`).join('')}</tbody></table>`;
const yoloSpecTable = () => `<table class="spec"><tbody>${[['CAD software', 'Fusion 360'], ['Display cutout', '0.91″ OLED recessed bezel'], ['Vision port', 'Side camera lens aperture'], ['Front interface', 'Vent grille, slide switch, USB-C'], ['Fasteners', '4× corner hex socket screws'], ['Verification', 'Top section & 6 orthographic views', 'ok']].map(r => `<tr><td>${r[0]}</td><td class="${r[2] || ''}">${r[1]}</td></tr>`).join('')}</tbody></table>`;
const ART = { battery: artBattery, yolo: artYolo, gear: artGear, relay: artRelay };
const FIGS = {
  battery: [['Hybrid cooling loop', artBattery], ['Air and liquid paths', figPaths], ['Documentation trail', figDocs]],
  yolo: [['Enclosure & vision architecture', artYolo], ['Internal component stack-up', figYoloPorts], ['Enclosure specification', yoloSpecTable]],
  gear: [['Tooth profile', figTeeth], ['Mesh and ratio', artGear], ['Specification', specTable]],
  relay: [['Current windows', figWindows], ['Debounce timing', figDebounce], ['Wiring map', artRelay]]
};

const heroGearTrain = (vb, mod, specs, extraAttrs = '') => {
  const a = mod * 0.85, b = mod * 1.05, nodes = [];
  specs.forEach((s, idx) => {
    const rp = mod * s.z / 2, ro = rp + a, ri = rp - b, bore = Math.max(7, ri * 0.22);
    let cx = s.cx, cy = s.cy, phase = s.phase || 0, ratio = 1;
    if (s.parent != null) {
      const p = nodes[s.parent], rad = s.deg * Math.PI / 180, dist = p.rp + rp;
      cx = p.cx + dist * Math.cos(rad);
      cy = p.cy + dist * Math.sin(rad);
      ratio = -p.ratio * (p.z / s.z);
      phase = rad + Math.PI + Math.PI / s.z + (p.z / s.z) * (rad - p.phase);
    }
    nodes.push({ ...s, idx, rp, ro, ri, bore, cx, cy, phase, ratio });
  });
  const links = nodes.filter(n => n.parent != null).map(n => {
    const p = nodes[n.parent];
    return `<line class="hg-link" x1="${p.cx.toFixed(2)}" y1="${p.cy.toFixed(2)}" x2="${n.cx.toFixed(2)}" y2="${n.cy.toFixed(2)}"/>`;
  }).join('');
  const gears = nodes.map(n => {
    let holes = '';
    if (n.holes) {
      const hr = n.ri * 0.50, cr = Math.max(4.5, n.ri * 0.16);
      for (let i = 0; i < n.holes; i++) {
        const ang = i * Math.PI * 2 / n.holes - Math.PI / 2 + n.phase;
        holes += `<circle class="hg-cutout" cx="${(n.cx + hr * Math.cos(ang)).toFixed(2)}" cy="${(n.cy + hr * Math.sin(ang)).toFixed(2)}" r="${cr.toFixed(2)}"/>`;
      }
    }
    const key = n.key ? `<rect class="hg-cutout" x="${(n.cx - n.bore * 0.3).toFixed(2)}" y="${(n.cy - n.bore * 1.28).toFixed(2)}" width="${(n.bore * 0.6).toFixed(2)}" height="${(n.bore * 0.42).toFixed(2)}"/>` : '';
    return `<g class="${n.cls || 'hg-primary'}" data-gear="hero-${n.idx}" data-cx="${n.cx.toFixed(2)}" data-cy="${n.cy.toFixed(2)}" data-ratio="${n.ratio.toFixed(6)}"><circle class="hg-pitch" cx="${n.cx.toFixed(2)}" cy="${n.cy.toFixed(2)}" r="${n.rp.toFixed(2)}"/><polygon class="hg-body" points="${gearPath(n.z, n.ro, n.ri, n.cx, n.cy, n.phase)}"/><circle class="hg-ring" cx="${n.cx.toFixed(2)}" cy="${n.cy.toFixed(2)}" r="${(n.ri * 0.78).toFixed(2)}"/>${holes}<circle class="hg-ring" cx="${n.cx.toFixed(2)}" cy="${n.cy.toFixed(2)}" r="${(n.bore * 1.55).toFixed(2)}"/><circle class="hg-cutout" cx="${n.cx.toFixed(2)}" cy="${n.cy.toFixed(2)}" r="${n.bore.toFixed(2)}"/>${key}</g>`;
  }).join('');
  const datums = nodes.map(n => `<path class="hg-datum" d="M${(n.cx - 4).toFixed(1)} ${n.cy.toFixed(1)}h8M${n.cx.toFixed(1)} ${(n.cy - 4).toFixed(1)}v8"/>`).join('');
  return svg(vb, `${links}${gears}${datums}`, 'hg-svg', `data-gear-pair="1" data-hero-gear="1"${extraAttrs ? ' ' + extraAttrs : ''}`);
};
const heroGears = () => heroGearTrain('40 26 276 326', 7.2, [
  { z: 22, cx: 210, cy: 145, holes: 6, key: true, cls: 'hg-primary' },
  { z: 12, parent: 0, deg: -152, holes: 4, cls: 'hg-secondary' },
  { z: 16, parent: 0, deg: 108, holes: 5, cls: 'hg-primary' },
  { z: 10, parent: 2, deg: 14, holes: 0, cls: 'hg-accent' }
], 'data-base-speed="18" data-dir="1"');
const heroGearsLeft = () => heroGearTrain('12 12 218 196', 7.0, [
  { z: 18, cx: 92, cy: 92, holes: 5, key: true, cls: 'hg-primary' },
  { z: 11, parent: 0, deg: 36, holes: 0, cls: 'hg-accent' }
], 'data-base-speed="14" data-dir="-1"');

const simViewport = (p, cfg) => {
  const optBtns = cfg.opts.map(o => `<button type="button" class="sim-3d-btn${o.on ? ' on' : ''}" data-opt="${o.k}" aria-pressed="${o.on ? 'true' : 'false'}">${o.l}</button>`).join('');
  const legendHtml = cfg.legend
    ? `<div class="sim-3d-legend" id="sim3dLegend" hidden><span>${cfg.legend[0]}</span><div class="sim-3d-grad"></div><div class="sim-3d-scale"><span>${cfg.legend[1]}</span><span>${cfg.legend[2]}</span></div></div>`
    : '';
  return `<div class="sim-stage">
    <div class="sim-3d-wrap" id="sim3dWrap">
      <canvas class="sim-3d-canvas" id="sim3dCanvas" aria-label="Interactive 3D simulation of ${p.t}"></canvas>
      <div class="sim-3d-hud"><span class="sim-3d-dot"></span>WEBGL 3D · ${cfg.hud}</div>
      <div class="sim-3d-cam" role="group" aria-label="3D camera views">
        <button type="button" class="sim-3d-btn on" data-cam="iso" title="Isometric view">ISO</button>
        <button type="button" class="sim-3d-btn" data-cam="front" title="Front elevation">FRONT</button>
        <button type="button" class="sim-3d-btn" data-cam="top" title="Top plan view">TOP</button>
        <button type="button" class="sim-3d-btn" data-cam="side" title="Side view">SIDE</button>
        <button type="button" class="sim-3d-btn" data-zoom="in" aria-label="Zoom in" title="Zoom in">+</button>
        <button type="button" class="sim-3d-btn" data-zoom="out" aria-label="Zoom out" title="Zoom out">−</button>
        <button type="button" class="sim-3d-btn" data-cam="reset" aria-label="Reset camera" title="Reset view">↺</button>
      </div>
      <div class="sim-3d-opts" role="group" aria-label="3D inspection modes">${optBtns}</div>
      ${legendHtml}
      <div class="sim-3d-hint">Drag to orbit · Scroll to zoom</div>
      <div class="sim-3d-fallback" id="sim3dFallback" hidden>WebGL 3D simulation is unavailable in this browser.</div>
    </div>
  </div>`;
};

const simHeader = (title, badgeClass, badgeText) => `<div class="sim-head">
  <div><b>${title}</b></div>
  <div class="sim-head-acts">
    <span class="sim-pill ${badgeClass}" id="simBadge">${badgeText}</span>
  </div>
</div>`;

const simPanel = p => {
  if (p.s === 'battery') return `<div class="sim-card rv" id="simWidget" data-sim-type="battery" style="--acc:${p.acc}">
    ${simHeader('Interactive 3D Hybrid Cooling Simulation', 'ok', 'LOW · RELAY 1 ON')}
    ${simViewport(p, {
      hud: '12-CELL + 3×3 COLD PLATE',
      opts: [
        { k: 'cutaway', l: 'Cutaway', on: true },
        { k: 'explode', l: 'Explode', on: false },
        { k: 'thermal', l: 'Thermal', on: false },
        { k: 'orbit', l: 'Auto-Orbit', on: true }
      ],
      legend: ['ANSYS Thermal Est.', '25 °C', '60 °C']
    })}
    <div class="sim-bar">
      <div class="sim-ctrl"><label for="simRange">Battery Current</label><input class="sim-range" id="simRange" type="range" min="0" max="6" step="0.1" value="1.8"><span class="sim-val" id="simVal">1.8 A</span></div>
      <div class="sim-btns"><button type="button" class="sim-btn on" id="simAuto">Auto-Cycle</button><button type="button" class="sim-btn" id="simMode">Discharging</button></div>
    </div>
    <div class="sim-metrics">
      <div class="sim-m"><small>Cooling Stage</small><b id="sm1">Pump + Fan</b></div>
      <div class="sim-m"><small>Relay State</small><b id="sm2">R1 ON · R2 OFF</b></div>
      <div class="sim-m"><small>Pump Speed</small><b id="sm3">1,800 RPM</b></div>
      <div class="sim-m"><small>Pack Temp (Est.)</small><b id="sm4">34 °C</b></div>
    </div>
  </div>`;
  if (p.s === 'gear') return `<div class="sim-card rv" id="simWidget" data-sim-type="gear" style="--acc:${p.acc}">
    ${simHeader('Interactive 3D 24T : 16T Gear Mesh Simulation', 'ok', 'SYNCHRONIZED · CW')}
    ${simViewport(p, {
      hud: 'PARAMETRIC SPUR MESH',
      opts: [
        { k: 'thermal', l: 'FEA Stress', on: false },
        { k: 'explode', l: 'Explode', on: false },
        { k: 'wireframe', l: 'Wireframe', on: false },
        { k: 'orbit', l: 'Auto-Orbit', on: true }
      ],
      legend: ['Contact Stress (Von Mises)', 'Low', 'Peak']
    })}
    <div class="sim-bar">
      <div class="sim-ctrl"><label for="simRange">Driver Speed</label><input class="sim-range" id="simRange" type="range" min="0" max="90" step="1" value="24"><span class="sim-val" id="simVal">24 RPM</span></div>
      <div class="sim-btns"><button type="button" class="sim-btn" id="simDir">Reverse (CW)</button><button type="button" class="sim-btn on" id="simPlay">Running</button></div>
    </div>
    <div class="sim-metrics">
      <div class="sim-m"><small>Driver (24T)</small><b id="sm1">24.0 RPM</b></div>
      <div class="sim-m"><small>Driven (16T)</small><b id="sm2">36.0 RPM</b></div>
      <div class="sim-m"><small>Gear Ratio</small><b id="sm3">1.50 : 1</b></div>
      <div class="sim-m"><small>Tooth Phase</small><b id="sm4">Interlocked</b></div>
    </div>
  </div>`;
  if (p.s === 'relay') return `<div class="sim-card rv" id="simWidget" data-sim-type="relay" style="--acc:${p.acc}">
    ${simHeader('Interactive 3D Current-Window Relay Bench', 'ok', 'LOW · R1 ON')}
    ${simViewport(p, {
      hud: 'ACS712 + NANO + 2-CH RELAY',
      opts: [
        { k: 'explode', l: 'Explode', on: false },
        { k: 'wireframe', l: 'Wireframe', on: false },
        { k: 'orbit', l: 'Auto-Orbit', on: true }
      ]
    })}
    <div class="sim-bar">
      <div class="sim-ctrl"><label for="simRange">Measured Current</label><input class="sim-range" id="simRange" type="range" min="0" max="6" step="0.1" value="1.8"><span class="sim-val" id="simVal">1.8 A</span></div>
      <div class="sim-btns"><button type="button" class="sim-btn on" id="simAuto">Auto-Cycle</button><button type="button" class="sim-btn" id="simMode">Discharging</button></div>
    </div>
    <div class="sim-metrics">
      <div class="sim-m"><small>Window</small><b id="sm1">0.3 – 3.0 A</b></div>
      <div class="sim-m"><small>Relay 1 (D2)</small><b id="sm2">ON (LOW)</b></div>
      <div class="sim-m"><small>Relay 2 (D3)</small><b id="sm3">OFF (HIGH)</b></div>
      <div class="sim-m"><small>Debounce</small><b id="sm4">Settled (500 ms)</b></div>
    </div>
  </div>`;
  if (p.s === 'yolo') return `<div class="sim-card rv" id="simWidget" data-sim-type="yolo" style="--acc:${p.acc}">
    ${simHeader('Interactive 3D YOLO Enclosure & Vision Sim', 'ok', 'TARGET LOCKED · MID')}
    ${simViewport(p, {
      hud: 'FUSION 360 + LIVE OLED',
      opts: [
        { k: 'cutaway', l: 'Cutaway', on: false },
        { k: 'explode', l: 'Explode', on: false },
        { k: 'wireframe', l: 'Wireframe', on: false },
        { k: 'orbit', l: 'Auto-Orbit', on: true }
      ]
    })}
    <div class="sim-bar">
      <div class="sim-ctrl"><label for="simRange">Target Distance</label><input class="sim-range" id="simRange" type="range" min="0.4" max="4.0" step="0.05" value="1.40"><span class="sim-val" id="simVal">1.40 m</span></div>
      <div class="sim-btns"><button type="button" class="sim-btn on" id="simAuto">Auto-Scan</button></div>
    </div>
    <div class="sim-metrics">
      <div class="sim-m"><small>OLED Readout</small><b id="sm1">1.40 m</b></div>
      <div class="sim-m"><small>Proximity Band</small><b id="sm2">Mid Range</b></div>
      <div class="sim-m"><small>Box Scale</small><b id="sm3">64%</b></div>
      <div class="sim-m"><small>Enclosure I/O</small><b id="sm4">0.91″ OLED Active</b></div>
    </div>
  </div>`;
  return '';
};
