const EMAIL = 'ankit2462006@gmail.com';
const LINKEDIN = 'https://www.linkedin.com/in/ankit-kumar-4b03b0372/';
const T = ['Thermal', 'CAD', 'Mechatronics'];
const M = ['SolidWorks & CATIA', 'ANSYS Thermal & FEA', 'Fusion 360 & Inventor', 'Hardware Enclosures', 'Shop Drawings & BOMs', 'Form 1 Design Filing'];
const PORTRAITS = [
  { k: 'portrait', label: 'Portrait', src: 'assets/images/portrait.jpg', pos: '50% 22%', t: 'Ankit Kumar', d: 'Mechanical Engineering student and Virtual Labs intern in Agra.' },
  { k: 'portrait_campus', label: 'Campus', src: 'assets/images/portrait_campus.jpg', pos: '56% 72%', t: 'Ankit Kumar at DEI Agra', d: 'Dayalbagh Educational Institute, Agra.' }
];
let curPtIdx = 0, abPtIdx = 0;

const heroPortrait = () => {
  const cur = PORTRAITS[curPtIdx];
  return `<div class="pt-frame"><img id="heroPtImg" src="${cur.src}" alt="${cur.t}" style="object-position:${cur.pos}" onclick="openPortraitLB(curPtIdx)"><div class="pt-meta"><b>Ankit Kumar</b><span>Virtual Labs Intern, DEI Agra</span></div><div class="pt-bar"><button type="button" class="pt-sw" onclick="cyclePortrait(event)" aria-label="Switch portrait photo" title="Switch photo"><span id="heroPtLbl">0${curPtIdx + 1}/0${PORTRAITS.length}</span></button><button type="button" class="pt-zm" onclick="openPortraitLB(curPtIdx)" aria-label="Expand portrait photo" title="View full photo">${ic('zoom')}</button></div></div>`;
};

const aboutPortraits = () => {
  const cur = PORTRAITS[abPtIdx];
  return `<div class="ab-stack"><div class="ab"><img id="abPtMain" src="${cur.src}" alt="${cur.t}" style="object-position:${cur.pos}" onclick="openPortraitLB(abPtIdx)"><button type="button" class="ab-zm" onclick="openPortraitLB(abPtIdx)" aria-label="View full portrait">${ic('zoom')} Full photo</button><span class="tag2">Ankit Kumar, DEI Agra</span></div><div class="ab-strip" role="group" aria-label="Portrait photos">${PORTRAITS.map((pt, i) => `<button type="button" class="ab-thumb${i === abPtIdx ? ' on' : ''}" data-pt="${i}" onclick="selectAboutPortrait(${i})" aria-label="Select portrait ${i + 1}"><img src="${pt.src}" alt="${pt.t}" style="object-position:${pt.pos}"><div><b>${pt.label}</b><small>Photo 0${i + 1}</small></div></button>`).join('')}</div></div>`;
};

const P = [
  {
    s: 'battery', n: 'Cooling', t: 'Battery Cooling', cat: 'Thermal', y: 'EGC381 · 2026', c: '#0ea5e9,#1e3a8a', cover: 'bat_iso', photos: [
      { k: 'bat_iso', t: 'CAD Concept, Perspective View', d: 'Full 3D assembly showing the enclosure, finned Peltier heatsink, 12-cell pack, copper coolant channels, and inline liquid pump.' },
      { k: 'bat_coldplate', t: 'Multi-Channel Copper Cold Plate, Side Section', d: 'Section view showing 3×3 parallel 6 mm copper pipes wrapping the 6×2 battery cell rows into the Peltier cold block.', sz: 'wide' },
      { k: 'bat_topsec', t: 'Top Cross-Section Cut', d: 'Horizontal section checking cell spacing, parallel copper manifold lines, pump plumbing, and heatsink mounting.', sz: 'wide' },
      { k: 'bat_left', t: 'Internal Assembly, Left Side', d: 'Cutaway side view highlighting the liquid pump, tubing elbows, and heatsink junction.' },
      { k: 'bat_right', t: 'Internal Assembly, Right Side', d: 'Opposite cutaway showing symmetric copper manifold headers across all three coolant levels.' },
      { k: 'bat_poster', t: 'EGC381 Project Poster (PMP 2026)', d: 'Presentation poster covering current-driven cooling stages (0.3 to 5.0 A), 8-step build plan, and ₹4,680 cost estimate.', sz: 'tall' },
      { k: 'bat_front', t: 'Front Elevation, Heatsink Fins', d: 'Orthographic front view prepared for Indian Design Registration (Form 1) sheets.' },
      { k: 'bat_rear', t: 'Rear Elevation, Power & Signal Port', d: 'Orthographic rear view showing the recessed circular connector bulkhead.' }
    ], role: 'Co-designer', time: 'Product Manufacturing Project', team: 'Team of three, DEI Agra', tools: 'CAD, ANSYS, Arduino Nano & Peltier', hook: 'A hybrid liquid-plus-Peltier cooling pack for EV batteries that scales cooling with battery current, modelled in CAD and filed under Form 1.', prob: 'EV battery packs heat up quickly during fast charging and hard driving. The cooling setup needed to stay compact, reliable, and simple enough for our team to actually fabricate.', sol: ['Modelled a multi-channel 6 mm copper cold plate, pump loop, and Peltier heatsink assembly in CAD', 'Paired the loop with 2-stage relay control driven by battery current (pump + fan at 0.3 to 3 A, adding Peltier at 3 to 5 A)', 'Worked with two teammates from initial concept and ₹4,680 BOM through full workshop documentation', 'Prepared all orthographic representation views and filed Indian Design Registration (Form 1)'], res: [['9 pipes', '3×3 parallel 6 mm copper channels'], ['Form 1', 'design registration in progress'], ['₹4,680', 'prototype build BOM']], proc: [['Research', 'Looked at how EV packs heat up across different charging and discharge currents.'], ['Concept', 'Compared cooling options and settled on a current-staged hybrid liquid + Peltier layout.'], ['Model & build', 'Modelled the enclosure, copper manifold, and pump routing in CAD for the course build.'], ['Document', 'Put together orthographic sheets, poster, project report, and the Form 1 filing.']], q: 'Drawing a part is only half the work. Clear drawings and BOMs are what let someone else actually make it.', who: 'Lesson learned'
  },
  {
    s: 'yolo', n: 'YOLO Unit', t: 'YOLO Distance Meter', cat: 'Mechatronics', y: 'Fusion 360', c: '#6366f1,#312e81', cover: 'yolo_iso', photos: [
      { k: 'yolo_iso', t: 'Isometric 3D Enclosure CAD', d: 'Compact rectangular housing modelled in Fusion 360 with a 0.91" OLED window, vent grille, slide switch, USB-C port, and 4 corner hex bolts.' },
      { k: 'yolo_internal', t: 'Internal Packaging, Top Cross-Section', d: 'Section cut checking clearances across the battery pack, buck converter PCB, microcontroller, OLED, bracket, and screw bosses.' },
      { k: 'yolo_front', t: 'Front Elevation, Grille, Switch & USB-C', d: 'Orthographic front wall aligning the circular vent grille, slide power switch recess, and USB-C charging port.' },
      { k: 'yolo_right', t: 'Right Elevation, Camera Lens Aperture', d: 'Orthographic right wall with the centered circular bezel for the YOLO camera lens.' },
      { k: 'yolo_left', t: 'Left Elevation, 0.91" OLED Window', d: 'Orthographic left wall with a recessed bezel sized for a flush 0.91-inch OLED display.' },
      { k: 'yolo_top', t: 'Top View, 4 Corner Hex Fasteners', d: 'Top orthographic view with counterbored corner seats for four socket-head cap screws.' },
      { k: 'yolo_bottom', t: 'Bottom View, Feet & Mounting Pads', d: 'Underside view showing corner and center resting pads.' }
    ], role: 'CAD & enclosure designer', time: 'Hardware enclosure build', team: 'Collaborative project', tools: 'Fusion 360, 0.91" OLED, Camera & MCU', hook: 'A compact Fusion 360 housing and internal board layout for a handheld YOLO optical distance meter.', prob: 'Packing a battery, power board, microcontroller, camera module, and 0.91-inch OLED into a small handheld box means every cutout, boss, and wire path has to line up before you print or machine anything.', sol: ['Modelled the full handheld enclosure in Fusion 360 with 4 corner socket-head fastener bosses', 'Verified internal clearances in a top section cut across the battery, buck converter, MCU, and OLED', 'Sized dedicated wall cutouts for the 0.91" OLED bezel, camera lens, vent grille, slide switch, and USB-C port', 'Checked external fit across all six orthographic views before fabrication'], res: [['0.91"', 'OLED display bezel'], ['7 views', 'isometric, section & ortho CAD'], ['Fusion 360', 'full enclosure assembly']], proc: [['Measure', 'Took caliper measurements of the battery, power PCB, MCU, camera lens, switch, and OLED.'], ['Package', 'Placed all internal boards with brackets and wall clearances in a top section view.'], ['Model', 'Built the shell walls, grille pattern, port cutouts, feet, and corner screw seats.'], ['Verify', 'Double-checked port alignment across isometric, cutaway, and orthographic views.']], q: 'Good enclosures start from the inside out. Once the boards, battery, and ports fit cleanly, the outer shell makes sense on its own.', who: 'Lesson learned'
  },
  {
    s: 'relay', n: 'Relay', t: 'Current Relay', cat: 'Mechatronics', y: 'Arduino Nano', c: '#10b981,#065f46', photos: [
      { k: 'relay_flow', t: 'Arduino Control Logic Flowchart', d: 'Firmware state flow: startup auto-zero offset, 16-sample ADC averaging, hysteresis bands (0.3 to 3 A and 3 to 5 A), charge/discharge flags, and 500 ms debounce.', sz: 'tall' },
      { k: 'bat_poster', t: 'Current-Window Integration in EV Cooling', d: 'How the two relay stages drive Pump + Fan (0.3 to 3.0 A) and Pump + Fan + Peltier (3.0 to 5.0 A) with cut-off above 5.0 A.', sz: 'tall' }
    ], role: 'Embedded & wiring', time: 'Personal & PMP subsystem', team: 'Solo / PMP team', tools: 'Arduino Nano, ACS712-30A, relay module', hook: 'An Arduino Nano controller that switches two cooling loads based on measured battery current, with auto-zeroing, hysteresis, and 500 ms debounce.', prob: 'Two loads run off a 12 V battery, and each one needs to turn on only inside its own current band without chattering every time the reading flickers.', sol: ['Wired an ACS712-30A current sensor to A0 with startup zero-offset calibration and 16-sample ADC averaging', 'Mapped Relay 1 to 0.3 to 3.0 A and Relay 2 to 3.0 to 5.0 A, cutting both off above 5.0 A', 'Added 0.1 A hysteresis and a 500 ms debounce timer per relay to stop chatter', 'Included mode flags so charging and discharging ranges can be handled cleanly'], res: [['0.3–5 A', 'current switching bands'], ['500 ms', 'debounce per relay'], ['16× ADC', 'averaged zero-offset reads']], proc: [['Wire', 'Connected ACS712 to A0, the 2-channel relay module to D2 and D3, and the 12 V supply.'], ['Set bands', 'Defined idle, low, high, and over-current zones with hysteresis margins.'], ['Code', 'Wrote the Arduino sketch with startup auto-zero, debounce timers, and direction flags.'], ['Test', 'Verified clean switching across both charging and discharging load ranges.']], q: 'A noisy sensor reading is useless until clean hysteresis and debounce rules decide when the relay actually clicks.', who: 'Lesson learned'
  },
  {
    s: 'gear', n: '24T Gear', t: '24T Gear', cat: 'CAD', y: 'Practice', c: '#f59e0b,#b45309', role: 'CAD designer', time: 'Individual practice build', team: 'Solo', tools: 'Fusion 360, SolidWorks reference', hook: 'A 24-tooth spur gear rebuilt parametrically in Fusion 360 from SolidWorks Practice Problem 3.3 to hit the exact 81,601 mm³ volume target.', prob: 'Practice Problem 3.3 checks your finished part against an exact solid volume of 81,601 mm³, so every sketch constraint and tooth fillet has to be dead on.', sol: ['Built the 24-tooth profile from a fully constrained parametric sketch in Fusion 360', 'Checked mass properties until the solid volume matched 81,601 mm³', 'Kept key dimensions driven by parameters so tooth count and pitch diameter stay editable'], res: [['24', 'teeth'], ['81,601', 'mm³ target volume'], ['Fusion 360', 'parametric CAD']], proc: [['Read', 'Reviewed the drawing callouts and checked the reference volume target.'], ['Sketch', 'Laid out the tooth profile with full geometric constraints.'], ['Model', 'Extruded the gear body, keyway, and lightening holes, then verified volume.'], ['Review', 'Compared dimensions and volume against the SolidWorks reference solution.']], q: 'Exact constraints are what make gears mesh properly, not eyeballing a shape that looks close.', who: 'Lesson learned'
  }
];
P.forEach(p => { p.acc = p.c.split(',')[0]; });

const GAL = [
  { k: 'bat_iso', p: 'battery', cat: 'Battery Cooling', t: 'Hybrid Cooling, Perspective CAD', d: 'Isometric assembly showing finned Peltier heatsink, battery cells, copper channels, and pump.' },
  { k: 'yolo_iso', p: 'yolo', cat: 'YOLO Distance Meter', t: 'YOLO Enclosure, Isometric CAD', d: 'Fusion 360 housing with 0.91" OLED bezel, circular grille, slide switch, and USB-C port.' },
  { k: 'bat_coldplate', p: 'battery', cat: 'Battery Cooling', t: 'Multi-Channel Copper Cold Plate', d: 'Side section cut showing 3×3 parallel 6 mm copper tubes wrapping the 12-cell pack.', sz: 'wide' },
  { k: 'yolo_internal', p: 'yolo', cat: 'YOLO Distance Meter', t: 'YOLO Internal Packaging Section', d: 'Top section checking clearance across battery, buck PCB, MCU, OLED, and corner bosses.' },
  { k: 'bat_topsec', p: 'battery', cat: 'Battery Cooling', t: 'Battery Cooling, Top Cross-Section', d: 'Horizontal cutaway showing cell spacing, copper pipes, inline pump, and heatsink.', sz: 'wide' },
  { k: 'yolo_front', p: 'yolo', cat: 'YOLO Distance Meter', t: 'Front Elevation, Grille & USB-C', d: 'Orthographic front view of the vent grille, power switch, and USB-C recess.' },
  { k: 'yolo_left', p: 'yolo', cat: 'YOLO Distance Meter', t: 'Left Elevation, 0.91" OLED Bezel', d: 'Recessed window sized for a flush 0.91-inch OLED display fit.' },
  { k: 'yolo_right', p: 'yolo', cat: 'YOLO Distance Meter', t: 'Right Elevation, Camera Aperture', d: 'Centered circular lens bezel for YOLO optical distance sensing.' },
  { k: 'bat_left', p: 'battery', cat: 'Battery Cooling', t: 'Cooling Unit, Left Interior', d: 'Internal pump mounting and copper manifold elbow routing.' },
  { k: 'bat_right', p: 'battery', cat: 'Battery Cooling', t: 'Cooling Unit, Right Interior', d: 'Symmetric copper return headers across all three cooling tiers.' },
  { k: 'bat_poster', p: 'battery', cat: 'Battery Cooling', t: 'EGC381 Project Poster (2026)', d: 'Course poster covering cooling zones, 8-step build plan, and ₹4,680 BOM.', sz: 'tall' },
  { k: 'relay_flow', p: 'relay', cat: 'Current Relay', t: 'Current-Window Control Flowchart', d: 'Arduino Nano logic: auto-zero offset, 16-sample averaging, hysteresis, and 500 ms debounce.', sz: 'tall' }
];

const SV = [
  ['CAD Modelling', 'Parametric parts and multi-part assemblies in SolidWorks, CATIA, Inventor, or Fusion 360 with clean shop drawings.', ['Parts & assemblies', 'Shop drawings', 'Parametric models'], '1 to 2 weeks'],
  ['ANSYS Simulation', 'Thermal and structural checks in ANSYS to catch weak spots and overheating before cutting parts.', ['Thermal checks', 'Structural FEA', 'Clear summary'], 'About 1 week'],
  ['Prototype Builds', 'Hands-on support for college PMP builds or small hardware prototypes from sketch through BOM.', ['Concept options', 'Enclosure packaging', 'Build report'], '4 to 8 weeks'],
  ['Drawings & Filing', 'Orthographic representation plates, costed BOMs, reports, and Indian Design Registration (Form 1) prep.', ['Technical reports', 'Ortho plates', 'Form 1 paperwork'], '1 to 3 days']
];

const PR = [
  ['Track 01', 'Internship', 'Mechanical design placement covering CAD modelling, ANSYS checks, and manufacturing drawings.', ['CAD models & drawings', 'ANSYS simulation support', 'Design reviews & notes'], false],
  ['Track 02', 'Team Project', 'Concept-to-prototype engineering for EV, mechatronics, or product-manufacturing builds.', ['Concept selection', 'CAD, packaging & FEA', 'Shop drawings & BOM'], true],
  ['Track 03', 'Small CAD Jobs', 'Clean 3D models, STEP files, enclosures, and quick thermal or stress checks for small teams.', ['Part & enclosure models', 'PDF drawings & STEP files', 'Short test summary'], false]
];

const FQ = [
  ['Which CAD tools do you use day to day?', 'Mostly SolidWorks and Fusion 360, along with CATIA, AutoCAD, and Inventor for modelling, plus ANSYS for thermal and structural checks.'],
  ['What files do you hand over?', 'Native CAD files, STEP exports, dimensioned PDF drawings, BOM sheets, and a straightforward design report.'],
  ['Can you help with a physical prototype?', 'Yes. I like working from rough measurements and component layouts all the way through enclosure CAD, wiring, and build steps.'],
  ['Are you looking for internships right now?', 'Yes. Send over your dates and what your team builds and I will get back to you within a day.']
];

const CUR = [
  ['Interning at', 'Virtual Labs, Dayalbagh Educational Institute, Agra'],
  ['Wrapping up', 'PMP Hybrid Battery Cooling report & Form 1 filing'],
  ['Designing', 'YOLO distance meter enclosure in Fusion 360'],
  ['Wiring & testing', 'Arduino current-window relay controller']
];

const TL = [
  ['Now · Intern at Virtual Labs, DEI Agra', 'Working on mechanical design, CAD workflows, and interactive engineering simulations at Virtual Labs, DEI Agra.'],
  ['Now · B.Tech Mechanical Engineering, DEI Agra', 'Second-year Mechanical Engineering student spending lab hours on CAD assemblies, ANSYS analysis, and fabrication drawings.'],
  ['Now · Product Manufacturing Project (EGC381)', 'Built a hybrid EV battery cooling design with two teammates (₹4,680 BOM) and filed Indian Design Registration Form 1.'],
  ['Next · Mechanical Design Internships', 'Looking for hands-on mechanical design internships involving real parts, CAD assemblies, and testing.']
];

const SKG = [
  ['CAD Modelling', ['SolidWorks', 'CATIA', 'AutoCAD', 'Inventor', 'Fusion 360'], 'Battery Cooling, YOLO Distance Meter, 24T Gear'],
  ['Simulation', ['ANSYS Thermal', 'ANSYS Structural'], 'Battery Cooling'],
  ['Mechatronics', ['Arduino Nano', 'ACS712-30A', '2-Ch Relays', '0.91" OLED packaging'], 'Current Relay, YOLO Distance Meter'],
  ['Shop & Paperwork', ['Orthographic drawings', 'BOM & costing', 'Project reports', 'Form 1 filing'], 'Battery Cooling, PMP']
];

const FA = [
  ['flask', 'Presented a working science project at the district level.'],
  ['trophy', 'Won first place in the Innovation Day 2024 poster competition.'],
  ['gear', 'Comfortable jumping between SolidWorks, CATIA, Inventor, and Fusion 360.'],
  ['battery', 'Built a debounced Arduino Nano controller that stages EV cooling relays by load current.']
];

let F = 'All', GF = 'All', LAB_P = 'battery';

const IC = {
  sun: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.6M12 19.4V22M2 12h2.6M19.4 12H22M4.9 4.9l1.9 1.9M17.2 17.2l1.9 1.9M19.1 4.9l-1.9 1.9M6.8 17.2l-1.9 1.9"/>',
  moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/>',
  flask: '<path d="M9 3h6M10 3v6.2L4.8 18A2 2 0 0 0 6.5 21h11a2 2 0 0 0 1.7-3L14 9.2V3"/><path d="M7.4 15h9.2"/>',
  trophy: '<path d="M7 4h10v5a5 5 0 0 1-10 0V4Z"/><path d="M7 6H4v1.5A3.5 3.5 0 0 0 7.5 11M17 6h3v1.5a3.5 3.5 0 0 1-3.5 3.5M9 21h6M12 14v7"/>',
  gear: '<circle cx="12" cy="12" r="3.4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1"/>',
  battery: '<rect x="2" y="7" width="16" height="10" rx="2.5"/><path d="M21 10.5v3M6 10.5v3M10 10.5v3M14 10.5v3"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  img: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="8.5" cy="10" r="1.5"/><path d="m21 16-5-5-4 4-2.5-2.5L3 19"/>',
  zoom: '<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 11v5M8 8v.01M12 16v-5m0 2a2.5 2.5 0 0 1 5 0v3"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3 7 9 6 9-6"/>'
};

const ic = (k, cls = '') => `<svg viewBox="0 0 24 24"${cls ? ` class="${cls}"` : ''} fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>`;

/* ---------- shared blocks ---------- */
const marq = () => {
  const track = M.map(x => `<span>${x} <i>&middot;</i></span>`).join('');
  return `<div class="marq" aria-label="Core engineering skills"><div class="mt-wrap"><div class="mt">${track}</div><div class="mt mt-clone" aria-hidden="true">${track}</div></div></div>`;
};

const card = p => {
  const c2 = p.c.split(',')[1] || p.acc;
  const simChip = `<span class="pi-badge sim3d" style="--acc:${p.acc}">3D Sim</span>`;
  const specs = (p.res || []).slice(0, 3).map(r => `<span class="pb-spec"><b>${r[0]}</b> ${r[1]}</span>`).join('');
  const media = p.cover
    ? `<div class="pi has-photo" style="--acc:${p.acc};--c2:${c2}"><div class="pi-top"><small class="pi-pill">${p.cat} &middot; ${p.y}</small><div class="pi-badges">${simChip}<span class="pi-badge">${ic('img')} ${p.photos.length}</span></div></div><img class="pi-photo" src="${PH[p.cover]}" alt="${p.t} CAD render" loading="lazy"><div class="pi-cap"><b>${p.n}</b></div></div>`
    : `<div class="pi" style="background:linear-gradient(135deg,${p.c})">${ART[p.s]('#fff')}<div class="pi-top"><small>${p.cat} &middot; ${p.y}</small><div class="pi-badges">${simChip}${p.photos && p.photos.length ? `<span class="pi-badge dark">${ic('img')} ${p.photos.length}</span>` : ''}</div></div><b>${p.n}</b></div>`;
  return `<a class="pc sheen" href="#case-${p.s}" style="--acc:${p.acc}">${media}<div class="pb"><div class="pb-meta"><small>${p.tools}</small></div><h3>${p.t}</h3><p>${p.hook}</p>${specs ? `<div class="pb-specs">${specs}</div>` : ''}<div class="go"><span>Read notes &rarr;</span><small>${p.role}</small></div></div></a>`;
};

const gridHTML = () => P.filter(p => F === 'All' || p.cat === F).map((p, i) => `<div class="rv" style="--i:${i}">${card(p)}</div>`).join('');
const galItems = () => GAL.filter(g => GF === 'All' || g.cat === GF);
const galHTML = () => galItems().map((g, i) => {
  const proj = P.find(x => x.s === g.p);
  return `<button type="button" class="pitem sheen rv${g.sz ? ' ' + g.sz : ''}" style="--i:${i % 6};--acc:${proj ? proj.acc : 'var(--a)'}" onclick="openHomeLB(${i})"><div class="pitem-img"><img src="${PH[g.k]}" alt="${g.t}" loading="lazy"><span class="zoom-pill">${ic('zoom')} Zoom</span></div><div class="pitem-meta"><span class="pitem-tag">${g.cat}</span><b>${g.t}</b><span>${g.d}</span></div></button>`;
}).join('');

/* ---------- views ---------- */
const V = {
  home: () => `<section class="hero">
<div class="studio-light" aria-hidden="true"></div>
<div class="stage">
  <div class="layer l-bg in" data-d="5" style="--i:0" aria-hidden="true"></div>
  <div class="layer l-frame in" data-d="9" style="--i:1" aria-hidden="true"><div class="stage-tb"><span>DWG NO. AK-2026 &middot; SCALE 1:1 &middot; ALL DIMS MM</span></div></div>
  <div class="layer l-gears in" data-d="15" style="--i:1" aria-hidden="true">${typeof heroGears === 'function' ? heroGears() : ''}</div>
  <div class="layer l-gears-l in" data-d="13" style="--i:2" aria-hidden="true">${typeof heroGearsLeft === 'function' ? heroGearsLeft() : ''}</div>
  <div class="layer l-word in" data-d="19" style="--i:2" aria-hidden="true">DESIGN</div>
  <div class="hero-grid">
    <div class="layer l-card in" data-d="23" style="--i:3">
      <div class="hero-pills">
        <span class="chip"><span class="dot"></span> Open for internships</span>
        <span class="chip">${ic('gear')} Virtual Labs Intern, DEI Agra</span>
      </div>
      <div class="eb">Ankit Kumar &middot; Mechanical Engineering, Agra</div>
      <h1>I design mechanical parts that <em>actually get built.</em></h1>
      <p>Second-year B.Tech Mechanical student at DEI Agra and Virtual Labs intern. I spend most of my time in SolidWorks, Fusion 360, and ANSYS turning rough sketches into tested assemblies, handheld enclosures, and workshop drawings.</p>
      <div class="hero-tools"><span>SolidWorks</span><span>ANSYS</span><span>Fusion 360</span><span>CATIA</span><span>AutoCAD</span><span>Arduino Nano</span></div>
      <div class="hero-acts">
        <a class="btn" href="#featuredWork">See my projects &darr;</a>
        <a class="btn g" href="#simLab">Try the 3D Lab</a>
        <a class="btn g" href="#docsHub">Reports &amp; Form 1</a>
      </div>
    </div>
    <div class="hero-aside">
      <div class="layer l-photo in" data-d="31" style="--i:4">${heroPortrait()}</div>
      <div class="layer l-tag in" data-d="18" style="--i:5">from rough sketch <em>to finished part</em></div>
    </div>
  </div>
</div>
<nav class="quick-nav" aria-label="Quick section jump">
  <a class="qn-item sheen rv" style="--i:0" href="#featuredWork"><div class="qn-top"><small>01 &middot; Projects</small><span class="qn-arr">&rarr;</span></div><b>Selected Work</b><span>4 builds with CAD &amp; BOMs</span></a>
  <a class="qn-item sheen rv" style="--i:1" href="#simLab"><div class="qn-top"><small>02 &middot; 3D Lab</small><span class="qn-arr">&rarr;</span></div><b>Interactive Models</b><span>Orbit assemblies &amp; test loads</span></a>
  <a class="qn-item sheen rv" style="--i:2" href="#cadGallery"><div class="qn-top"><small>03 &middot; Drawings</small><span class="qn-arr">&rarr;</span></div><b>CAD Plates</b><span>12 section cuts &amp; ortho views</span></a>
  <a class="qn-item sheen rv" style="--i:3" href="#docsHub"><div class="qn-top"><small>04 &middot; Paperwork</small><span class="qn-arr">&rarr;</span></div><b>Reports &amp; Form 1</b><span>Build plans, costing &amp; filing</span></a>
</nav>
</section>
${marq()}
<section class="wrap sec" style="padding-bottom:28px"><div class="stats rv">
  <div class="stat"><b class="num" data-n="6">6</b><span>CAD &amp; simulation tools</span></div>
  <div class="stat"><b class="num" data-n="4">4</b><span>Documented builds</span></div>
  <div class="stat"><b class="num" data-n="1">1</b><span>Form 1 design filing</span></div>
  <div class="stat"><b class="num" data-n="1">1</b><span>1st place, Innovation Day '24</span></div>
</div></section>
<section class="wrap sec" id="featuredWork"><span class="sec-bg-word" data-scroll-y="0.07" aria-hidden="true">WORK</span><div class="head rv"><div><div class="eb">Selected projects</div><h2 class="h2">Things I've <em>built so far</em>.</h2></div><a class="lk" href="#work">All projects &rarr;</a></div>
<div class="grid">${P.map((p, i) => `<div class="rv" style="--i:${i}">${card(p)}</div>`).join('')}</div></section>
<section class="wrap sec" id="simLab" style="padding-top:10px"><span class="sec-bg-word" data-scroll-y="0.06" aria-hidden="true">3D LAB</span><div class="head rv"><div><div class="eb">Interactive 3D models</div><h2 class="h2">Play with the <em>assemblies</em>.</h2></div><a class="lk" id="labCaseTop" href="#case-${LAB_P}">Open project notes &rarr;</a></div>
<div class="lab-tabs rv" role="tablist" aria-label="Choose project 3D simulation">${P.map(p => `<button type="button" role="tab" class="lab-tab${LAB_P === p.s ? ' on' : ''}" data-lab="${p.s}" style="--acc:${p.acc}" aria-selected="${LAB_P === p.s}" onclick="setLabProj('${p.s}')">${p.t}<small>${p.cat}</small></button>`).join('')}</div>
<div id="homeSimHost">${simPanel(P.find(x => x.s === LAB_P) || P[0])}</div>
<div class="lab-foot rv"><p id="labHook">${(P.find(x => x.s === LAB_P) || P[0]).hook}</p><a class="btn g" id="labCaseBtn" href="#case-${LAB_P}">Full project notes &rarr;</a></div></section>
<section class="wrap sec" id="cadGallery" style="padding-top:10px"><span class="sec-bg-word" data-scroll-y="0.05" aria-hidden="true">PLATES</span><div class="head rv"><div><div class="eb">CAD drawings &amp; views</div><h2 class="h2">Sections, elevations &amp; <em>schematics</em>.</h2></div></div>
<div class="filters rv" role="group" aria-label="Filter gallery by project">${['All', 'Battery Cooling', 'YOLO Distance Meter', 'Current Relay'].map(g => `<button class="f gf${GF === g ? ' on' : ''}" data-gf="${g}" aria-pressed="${GF === g}" onclick="setGF('${g}')">${g}<small>${g === 'All' ? GAL.length : GAL.filter(x => x.cat === g).length}</small></button>`).join('')}</div>
<div class="pgal" id="homeGal">${galHTML()}</div></section>
${window.DocReader ? window.DocReader.renderHomeHub() : ''}
<section class="wrap sec"><span class="sec-bg-word" data-scroll-y="0.05" aria-hidden="true">SKILLS</span><div class="eb rv">How I work</div><h2 class="h2 rv" style="margin-bottom:30px">What I can <em>help with</em>.</h2>
<div class="grid4">${SV.map((s, k) => `<div class="sv sheen rv" style="--i:${k}"><i>0${k + 1}</i><b>${s[0]}</b><p>${s[1]}</p><small>Usually ${s[3]}</small></div>`).join('')}</div>
<div style="margin-top:26px"><a class="lk" href="#services">See details &rarr;</a></div></section>
<section class="wrap sec" style="padding-top:10px"><div class="two"><div class="tq rv"><p>Start with real part dimensions and loads, check clearances in section views, and leave behind drawings the workshop can actually read.</p><small>How I approach CAD</small></div><div class="tq rv" style="--i:1"><p>Right now our team at DEI Agra is finishing the hybrid EV battery cooling build and taking our Indian Design Registration Form 1 forward.</p><small>On my desk right now</small></div></div></section>
<section class="cta rv"><h2>Have an internship or hardware build in mind?</h2><p>I reply fast and love working on real physical things.</p><a class="btn" href="#contact">Write to me &rarr;</a></section>`,

  work: () => `<section class="hd wrap"><span class="sec-bg-word" data-scroll-y="0.07" aria-hidden="true">WORK</span><div class="eb">Selected work</div><h1 class="h2">Things I've <em>built</em></h1><p class="lead">Four projects covering thermal cooling, handheld enclosure packaging, relay control wiring, and exact parametric CAD.</p></section>
<section class="wrap" style="padding-bottom:96px"><div class="filters" role="group" aria-label="Filter projects by discipline">${['All', ...T].map(f => `<button class="f${F === f ? ' on' : ''}" data-f="${f}" aria-pressed="${F === f}" onclick="setF('${f}')">${f}<small>${f === 'All' ? P.length : P.filter(p => p.cat === f).length}</small></button>`).join('')}</div>
<div class="grid" id="grid">${gridHTML()}</div></section>`,

  services: () => `<section class="hd wrap"><span class="sec-bg-word" data-scroll-y="0.07" aria-hidden="true">WORK</span><div class="eb">Services &amp; skills</div><h1 class="h2">What I can <em>help with</em></h1><p class="lead">Parametric CAD parts and assemblies, ANSYS thermal or structural checks, and clean workshop drawings.</p></section>
<section class="wrap sec" style="padding-top:24px">${SV.map((s, k) => `<div class="srow rv"><div><small>0${k + 1}</small><h3>${s[0]}</h3></div><div><p>${s[1]}</p><div class="chips">${s[2].map(x => `<span>${x}</span>`).join('')}</div><small class="tl-note">Typical time: ${s[3]}</small></div></div>`).join('')}</section>
<section class="wrap sec"><div class="eb rv">Ways to work together</div><h2 class="h2 rv" style="margin-bottom:10px">Open <em>tracks</em></h2>
<div class="prices">${PR.map((x, k) => `<div class="price sheen rv${x[4] ? ' hi' : ''}" style="--i:${k}"><small>${x[0]}</small><b>${x[1]}</b><p>${x[2]}</p><ul>${x[3].map(i => `<li>${i}</li>`).join('')}</ul><a class="btn${x[4] ? '' : ' g'}" href="#contact">Write to me &rarr;</a></div>`).join('')}</div></section>
<section class="wrap sec"><div class="eb rv">Questions</div><div class="faq">${FQ.map(f => `<details class="rv"><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('')}</div></section>`,

  about: () => `<section class="hd wrap"><div class="two2"><div><div class="eb">About me</div><h1 class="h2">Ankit <em>Kumar</em></h1><p class="lead">Second-year Mechanical Engineering student and Virtual Labs intern at Dayalbagh Educational Institute, Agra. I enjoy turning rough concepts into clean CAD assemblies and physical prototypes.</p><div class="ab-acts"><a class="btn" href="${LINKEDIN}" target="_blank" rel="noopener noreferrer">${ic('linkedin')} LinkedIn &nearr;</a><a class="btn g" href="mailto:${EMAIL}">${ic('mail')} ${EMAIL}</a></div></div>${aboutPortraits()}</div></section>
<section class="wrap sec" style="padding-top:34px"><div class="cur rv">${CUR.map(c => `<div><small>${c[0]}</small><b>${c[1]}</b></div>`).join('')}</div></section>
<section class="wrap sec"><div class="two"><div><div class="eb rv">A little background</div><p class="body rv">I study Mechanical Engineering at Dayalbagh Educational Institute in Agra and intern at Virtual Labs on campus. Most of my hands-on work sits where CAD modelling, heat transfer, and small electronics enclosures meet.</p><p class="body rv">Lately I've been focused on a current-staged hybrid liquid-and-Peltier EV battery cooler with two teammates (including our Form 1 design filing), a Fusion 360 handheld case for a YOLO distance meter, and a debounced Arduino relay controller.</p>
<div style="margin-top:38px"><div class="eb rv">Timeline</div><div style="margin-top:20px">${TL.map(t => `<div class="tl rv"><small>${t[0].split(' · ')[0]}</small><b>${t[0].split(' · ')[1]}</b><p>${t[1]}</p></div>`).join('')}</div></div></div>
<div><div class="eb rv">Quick details</div><div class="ab-card rv" style="margin-top:20px"><div class="ab-card-head"><div><small>Summary</small><b>Ankit Kumar</b></div><span class="ab-pill"><span class="dot"></span>Virtual Labs, DEI Agra</span></div>${[['Role', 'Virtual Labs Intern'], ['College', 'DEI, Agra'], ['Course', 'B.Tech Mechanical Engineering'], ['City', 'Agra, UP, India'], ['Email', `<a href="mailto:${EMAIL}">${EMAIL}</a>`], ['LinkedIn', `<a href="${LINKEDIN}" target="_blank" rel="noopener noreferrer">in/ankit-kumar-4b03b0372 ↗</a>`]].map(r => `<div class="crow"><span>${r[0]}</span><b>${r[1]}</b></div>`).join('')}<div class="ab-card-acts"><a class="btn" href="${LINKEDIN}" target="_blank" rel="noopener noreferrer">${ic('linkedin')} LinkedIn &nearr;</a><button class="btn g" type="button" onclick="copyE(this)">Copy email</button></div></div>
<div style="margin-top:38px"><div class="eb rv">Tools I use</div><div style="margin-top:20px">${SKG.map(g => `<div class="sk-group rv"><small>${g[0]}</small><div class="chips">${g[1].map(s => `<span>${s}</span>`).join('')}</div><span class="used">Used on: ${g[2]}</span></div>`).join('')}</div></div></div></div></section>
<section class="wrap sec"><div class="eb rv">A few notes</div><div class="facts" style="margin-top:20px">${FA.map((f, k) => `<div class="fact sheen rv" style="--i:${k}">${ic(f[0])}<p>${f[1]}</p></div>`).join('')}</div></section>`,

  contact: () => `<section class="hd wrap"><span class="sec-bg-word" data-scroll-y="0.07" aria-hidden="true">HELLO</span><div class="eb">Get in touch</div><h1 class="h2">Write me <em>a note.</em></h1><p class="lead">Whether it's an internship, a hardware project, or CAD work, send a quick message and I'll reply soon.</p></section>
<section class="wrap sec" style="padding-top:24px"><div class="two"><div class="rv"><div class="avail"><small>Right now</small><b>Open to mechanical design internships &amp; builds</b><span class="chip"><span class="dot"></span> Usually reply within a day</span></div>
${[['Email', `<a href="mailto:${EMAIL}">${EMAIL}</a>`], ['LinkedIn', `<a href="${LINKEDIN}" target="_blank" rel="noopener noreferrer">in/ankit-kumar-4b03b0372 ↗</a>`], ['Campus', 'Virtual Labs, DEI Agra'], ['City', 'Agra, Uttar Pradesh, India'], ['Looking for', 'Internships, R&D builds, CAD & FEA'], ['Software', 'SolidWorks, CATIA, ANSYS, Fusion 360']].map(r => `<div class="crow"><span>${r[0]}</span><b>${r[1]}</b></div>`).join('')}
<div class="ab-acts" style="margin-top:22px"><button class="btn g" onclick="copyE(this)">Copy email</button><a class="btn g" href="${LINKEDIN}" target="_blank" rel="noopener noreferrer">${ic('linkedin')} LinkedIn &nearr;</a></div></div>
<div class="rv"><form class="card-f" id="cf" novalidate>
<label for="cfName">Your name<input class="fi" id="cfName" data-err="eName" autocomplete="name" placeholder="Name or team"><span class="err" id="eName">Please enter your name.</span></label>
<label for="cfEmail">Email<input class="fi" id="cfEmail" data-err="eEmail" type="email" autocomplete="email" placeholder="you@example.com"><span class="err" id="eEmail">Please enter a valid email address.</span></label>
<label for="cfType">What's it about?<select class="fi" id="cfType"><option>Mechanical Design Internship</option><option>Team / Hardware Project</option><option>CAD Modelling or ANSYS Check</option><option>Just saying hello</option></select></label>
<label for="cfMsg">Message<textarea class="fi" id="cfMsg" data-err="eMsg" rows="4" placeholder="Tell me a bit about the role, part, or timeline."></textarea><span class="err" id="eMsg">Please write a short note (at least 10 characters).</span></label>
<button class="btn" type="submit" style="width:100%">Send message &rarr;</button>
<p class="note">Opens your default email app addressed to ${EMAIL} with your message filled in.</p></form>
<div class="card-f sent" id="cfDone" hidden>${ic('check')}<b>Draft ready</b><p>Your email app should open with your message, or you can copy my address below.</p><div class="row"><a class="btn" id="doneMail" href="mailto:${EMAIL}">Open Mail App</a><button class="btn g" id="cfCopy" type="button">Copy Email</button><button class="btn g" id="cfEdit" type="button">Edit</button></div></div></div></div></section>`
};

let curCasePhotos = [], curHeroIdx = 0;
const cs = p => {
  const i = P.indexOf(p), prev = P[(i + P.length - 1) % P.length], next = P[(i + 1) % P.length];
  curCasePhotos = (p.photos || []).map(x => ({ k: x.k, t: x.t, d: x.d, p: p.s }));
  curHeroIdx = 0;
  const heroArt = curCasePhotos.length
    ? `<div class="cs-art"><div class="cs-photo-box" onclick="openCaseLB(curHeroIdx)" role="button" tabindex="0" aria-label="Expand project photo"><img id="csHeroImg" src="${PH[curCasePhotos[0].k]}" alt="${curCasePhotos[0].t}"><span class="zoom-pill">${ic('zoom')} Zoom</span></div>${curCasePhotos.length > 1 ? `<div class="cs-thumbs" aria-label="Switch project preview">${curCasePhotos.map((ph, idx) => `<button type="button" class="cs-thumb${idx === 0 ? ' on' : ''}" onclick="swapCsHero(${idx})" aria-label="Preview ${ph.t}"><img src="${PH[ph.k]}" alt=""></button>`).join('')}</div>` : ''}<div class="fig-cap" id="csHeroCap"><b>Photo 01</b> &middot; ${curCasePhotos[0].t}</div></div>`
    : `<div class="cs-art">${ART[p.s]('rgba(255,255,255,.92)')}<div class="fig-cap"><b>Fig. 01</b> &middot; ${p.t} schematic</div></div>`;
  const photoSec = curCasePhotos.length
    ? `<section class="sec wrap" style="padding-top:0"><div class="eb rv">Photos &amp; CAD plates</div><h2 class="h2 rv" style="font-size:clamp(30px,4vw,48px)">Drawings &amp; <em>cutaways</em>.</h2><div class="pgal" style="--acc:${p.acc}">${p.photos.map((ph, idx) => `<button type="button" class="pitem sheen rv${ph.sz ? ' ' + ph.sz : ''}" style="--i:${idx % 6}" onclick="openCaseLB(${idx})"><div class="pitem-img"><img src="${PH[ph.k]}" alt="${ph.t}" loading="lazy"><span class="zoom-pill">${ic('zoom')} Zoom</span></div><div class="pitem-meta"><span class="pitem-tag">CAD 0${idx + 1}</span><b>${ph.t}</b><span>${ph.d}</span></div></button>`).join('')}</div></section>`
    : '';
  return `<section class="cs-hero" style="background:linear-gradient(135deg,${p.c})"><div class="wrap">
<div class="cs-grid"><div><a class="cs-back" href="#work">&larr; All projects</a><div class="eb">Project notes &middot; ${p.cat} &middot; ${p.y}</div><h1 class="cs-t">${p.t}</h1><p class="cs-hook">${p.hook}</p><div class="cs-hero-acts"><button type="button" class="btn w" onclick="document.getElementById('projectDocs')?.scrollIntoView({behavior: reduce ? 'auto' : 'smooth'})">Read Report &amp; Docs &darr;</button><button type="button" class="btn g cs-doc-btn" onclick="window.DocReader && window.DocReader.openModal('${p.s}', 0)">Fullscreen Reader &nearr;</button></div></div>
${heroArt}</div>
<dl class="meta">${[['Role', p.role], ['Context', p.time], ['Team', p.team], ['Tools', p.tools]].map(m => `<div><dt>${m[0]}</dt><dd>${m[1]}</dd></div>`).join('')}</dl></div></section>
<section class="sec wrap"><div class="two rv"><div><div class="eb">The problem</div><p class="body">${p.prob}</p></div><div><div class="eb">What we did</div><ul class="ul">${p.sol.map(s => `<li>${s}</li>`).join('')}</ul></div></div></section>
<section class="sec wrap" style="padding-top:0"><div class="eb rv">Key numbers</div><div class="res rv">${p.res.map(r => `<div><b>${r[0]}</b><span>${r[1]}</span></div>`).join('')}</div></section>
<section class="sec wrap" style="padding-top:0"><div class="eb rv">Step by step</div><div class="steps rv">${p.proc.map((s, k) => `<div><small>0${k + 1}</small><h4>${s[0]}</h4><p>${s[1]}</p></div>`).join('')}</div></section>
${photoSec}
${window.DocReader ? window.DocReader.renderCaseSection(p) : ''}
<section class="sec wrap" style="padding-top:0"><div class="eb rv">Interactive 3D &amp; schematics</div><h2 class="h2 rv" style="font-size:clamp(30px,4vw,48px)">How it <em>works</em>.</h2>
${simPanel(p)}
<div class="figs rv" style="--acc:${p.acc}">${FIGS[p.s].map((f, k) => `<figure class="fig">${f[1](p.acc)}<figcaption class="fig-cap"><b>Fig. 0${k + 2}</b> &middot; ${f[0]}</figcaption></figure>`).join('')}</div></section>
<section class="sec wrap" style="padding-top:0"><blockquote class="q rv">&ldquo;${p.q}&rdquo;</blockquote><p class="qa rv">&mdash; ${p.who}</p></section>
<nav class="pn" aria-label="More projects"><a href="#case-${prev.s}"><small>&larr; Previous</small><b>${prev.t}</b></a><a class="nx" href="#case-${next.s}"><small>Next &rarr;</small><b>${next.t}</b></a></nav>`;
};

/* ---------- core state & theme ---------- */
const main = document.getElementById('main');
const bar = document.getElementById('progress');
const siteNav = document.getElementById('siteNav');
const navLinks = document.getElementById('links');
const menuBtn = document.getElementById('menuBtn');
const themeToggle = document.getElementById('themeToggle');
const logoGear = document.querySelector('.logo-gear');
const curtainEl = document.getElementById('routeCurtain');
const curtainTag = document.getElementById('rcTag');
const curtainLbl = document.getElementById('rcLabel');
const toTopBtn = document.getElementById('toTop');
const toTopRing = document.getElementById('toTopRing');
const cmdBtn = document.getElementById('cmdBtn');
const cmdModal = document.getElementById('cmdModal');
const cmdInput = document.getElementById('cmdInput');
const cmdList = document.getElementById('cmdList');
const cmdClose = document.getElementById('cmdClose');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(pointer: fine)').matches;

const isDark = () => document.documentElement.dataset.theme !== 'light';
function paintTheme() {
  const dark = isDark();
  if (themeToggle) {
    themeToggle.setAttribute('aria-label', dark ? 'Switch to drafting paper light mode' : 'Switch to midnight dark mode');
    themeToggle.setAttribute('aria-pressed', String(!dark));
  }
  if (window.Sim3D) window.Sim3D.setTheme(dark);
}
function toggleTheme() {
  const next = isDark() ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('ak-theme', next); } catch (e) { }
  paintTheme();
  toast(next === 'dark' ? 'Midnight Dark' : 'Drafting Paper');
}
if (themeToggle) themeToggle.addEventListener('click', toggleTheme);
if (toTopBtn) {
  toTopBtn.addEventListener('click', () => {
    scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });
}

/* ---------- Quick-Jump Command Palette (Cmd+K / Ctrl+K) ---------- */
let cmdOpen = false, cmdIdx = 0, cmdMatches = [];
function getCmdItems() {
  const goHash = h => {
    if (location.hash === h) route();
    else location.hash = h;
  };
  const openSim = slug => {
    LAB_P = slug;
    if (curViewKey === 'home') {
      setLabProj(slug);
      document.getElementById('simLab')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    } else {
      location.hash = '#simLab';
    }
  };
  const openDoc = (slug, idx) => {
    if (window.DocReader) window.DocReader.openModal(slug, idx);
  };
  return [
    ...P.map(p => ({
      group: 'Projects',
      title: p.t,
      sub: `${p.cat} · ${p.tools}`,
      cat: 'Case Study',
      acc: p.acc,
      kw: `${p.t} ${p.cat} ${p.tools} ${p.y} project`,
      run: () => goHash('#case-' + p.s)
    })),
    ...P.map(p => ({
      group: 'Interactive 3D Lab',
      title: `3D Sim: ${p.t}`,
      sub: 'Orbit assembly and test controls in WebGL',
      cat: '3D Model',
      acc: p.acc,
      kw: `3d sim simulation model webgl ${p.t} ${p.cat}`,
      run: () => openSim(p.s)
    })),
    { group: 'Reports & Form 1', title: 'Hybrid Battery Cooling PMP Report & BOM', sub: 'EGC381 architecture, 8-step plan & ₹4,680 BOM', cat: 'Report', acc: '#0ea5e9', kw: 'report bom battery pmp egc381 cost', run: () => openDoc('battery', 0) },
    { group: 'Reports & Form 1', title: 'Indian Design Registration — Form 1 Dossier', sub: 'Statement of novelty & 7 representation sheets', cat: 'Form 1', acc: '#0ea5e9', kw: 'patent form 1 registration filing legal', run: () => openDoc('battery', 1) },
    { group: 'Reports & Form 1', title: 'Copper Cold Plate & Thermal Report', sub: '3×3 parallel 6 mm copper manifold & DFM', cat: 'Thermal', acc: '#0ea5e9', kw: 'cold plate copper thermal ansys', run: () => openDoc('battery', 2) },
    { group: 'Reports & Form 1', title: 'YOLO Enclosure Packaging Report', sub: 'Fusion 360 clearances across 7 orthographic views', cat: 'CAD Doc', acc: '#6366f1', kw: 'yolo enclosure oled fusion packaging', run: () => openDoc('yolo', 0) },
    { group: 'Reports & Form 1', title: 'Current-Window Relay Technical Report', sub: 'Arduino Nano 11-step firmware & 500 ms debounce', cat: 'Firmware', acc: '#10b981', kw: 'relay arduino acs712 firmware debounce', run: () => openDoc('relay', 0) },
    { group: 'Reports & Form 1', title: '24T Parametric Spur Gear Report', sub: 'Practice Problem 3.3 · 81,601 mm³ volume match', cat: 'CAD Doc', acc: '#f59e0b', kw: 'gear 24t spur fusion solidworks volume', run: () => openDoc('gear', 0) },
    { group: 'Pages', title: 'Home Overview', sub: 'Drafting stage, highlights & quick jump', cat: 'Page', acc: 'var(--a)', kw: 'home start top overview', run: () => goHash('#home') },
    { group: 'Pages', title: 'Selected Work', sub: 'Filter projects by Thermal, CAD & Mechatronics', cat: 'Page', acc: 'var(--a)', kw: 'work portfolio projects filter', run: () => goHash('#work') },
    { group: 'Pages', title: 'CAD Plates Gallery', sub: '12 section cuts, elevations & flowcharts', cat: 'Section', acc: 'var(--a)', kw: 'gallery cad plates photos drawings', run: () => goHash('#cadGallery') },
    { group: 'Pages', title: 'Services & Open Tracks', sub: 'Internships, team prototypes & CAD deliverables', cat: 'Page', acc: 'var(--a)', kw: 'services internship freelance pricing faq', run: () => goHash('#services') },
    { group: 'Pages', title: 'About Ankit Kumar', sub: 'DEI Agra, Virtual Labs timeline & tools', cat: 'Page', acc: 'var(--a)', kw: 'about bio resume education dei agra', run: () => goHash('#about') },
    { group: 'Pages', title: 'Contact & Write a Note', sub: 'Direct email form & LinkedIn', cat: 'Page', acc: 'var(--b)', kw: 'contact email hire message linkedin', run: () => goHash('#contact') },
    { group: 'Actions', title: `Switch to ${isDark() ? 'Drafting Paper (Light)' : 'Midnight Dark'} Mode`, sub: 'Toggle site & 3D lab color theme', cat: 'Theme', acc: 'var(--b)', kw: 'theme dark light mode color switch', run: () => toggleTheme() },
    { group: 'Actions', title: 'Copy Email Address', sub: EMAIL, cat: 'Action', acc: 'var(--ok)', kw: 'copy email mail address clipboard', run: () => copyText(EMAIL).then(ok => toast(ok ? 'Email copied' : EMAIL)) },
    { group: 'Actions', title: 'Open LinkedIn Profile', sub: 'in/ankit-kumar-4b03b0372', cat: 'External', acc: '#0ea5e9', kw: 'linkedin profile social external', run: () => window.open(LINKEDIN, '_blank', 'noopener,noreferrer') }
  ];
}
function paintCmdList(q = '') {
  if (!cmdList) return;
  const query = q.trim().toLowerCase();
  const all = getCmdItems();
  cmdMatches = query
    ? all.filter(it => `${it.title} ${it.sub} ${it.group} ${it.cat} ${it.kw}`.toLowerCase().includes(query))
    : all;
  if (cmdIdx >= cmdMatches.length) cmdIdx = 0;
  if (!cmdMatches.length) {
    cmdList.innerHTML = `<div class="cmd-empty">No matches for &ldquo;${q.replace(/[<>&"]/g, '')}&rdquo;</div>`;
    return;
  }
  let html = '', lastGroup = '';
  cmdMatches.forEach((it, i) => {
    if (it.group !== lastGroup) {
      lastGroup = it.group;
      html += `<div class="cmd-group">${it.group}</div>`;
    }
    html += `<button type="button" role="option" class="cmd-item${i === cmdIdx ? ' active' : ''}" data-ci="${i}" aria-selected="${i === cmdIdx}" style="--acc:${it.acc}"><span class="cmd-item-l"><span class="cmd-dot"></span><span class="cmd-item-txt"><b>${it.title}</b><small>${it.sub}</small></span></span><span class="cmd-cat">${it.cat}</span></button>`;
  });
  cmdList.innerHTML = html;
  cmdList.querySelectorAll('.cmd-item').forEach(btn => {
    btn.addEventListener('pointerenter', () => {
      const i = +btn.dataset.ci;
      if (i === cmdIdx) return;
      cmdIdx = i;
      cmdList.querySelectorAll('.cmd-item').forEach((el, idx) => {
        el.classList.toggle('active', idx === cmdIdx);
        el.setAttribute('aria-selected', String(idx === cmdIdx));
      });
    });
    btn.addEventListener('click', () => runCmd(+btn.dataset.ci));
  });
}
function runCmd(idx) {
  const item = cmdMatches[idx];
  if (!item) return;
  closeCmd();
  item.run();
}
function openCmd() {
  if (!cmdModal || cmdOpen) return;
  closeMenu();
  cmdOpen = true;
  cmdIdx = 0;
  if (cmdInput) cmdInput.value = '';
  paintCmdList('');
  cmdModal.classList.add('open');
  cmdModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  if (cmdInput) setTimeout(() => cmdInput.focus(), 10);
}
function closeCmd() {
  if (!cmdOpen || !cmdModal) return;
  cmdOpen = false;
  cmdModal.classList.remove('open');
  cmdModal.setAttribute('aria-hidden', 'true');
  if (!lbOpen && !(window.DocReader && window.DocReader.isOpen())) {
    document.body.style.overflow = '';
  }
}
if (cmdBtn) {
  const isMac = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || '');
  const kbd = cmdBtn.querySelector('kbd');
  if (kbd && !isMac) kbd.textContent = 'Ctrl K';
  cmdBtn.addEventListener('click', openCmd);
}
if (cmdClose) cmdClose.addEventListener('click', closeCmd);
if (cmdModal) cmdModal.addEventListener('click', e => { if (e.target === cmdModal) closeCmd(); });
if (cmdInput) {
  cmdInput.addEventListener('input', () => {
    cmdIdx = 0;
    paintCmdList(cmdInput.value);
  });
}

function closeMenu() {
  if (!navLinks || !menuBtn) return;
  navLinks.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
}
if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => {
    const o = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(o));
  });
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
}

addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    cmdOpen ? closeCmd() : openCmd();
    return;
  }
  if (cmdOpen) {
    if (e.key === 'Escape') { e.preventDefault(); closeCmd(); }
    else if (e.key === 'ArrowDown' && cmdMatches.length) {
      e.preventDefault();
      cmdIdx = (cmdIdx + 1) % cmdMatches.length;
      cmdList.querySelectorAll('.cmd-item').forEach((el, i) => {
        el.classList.toggle('active', i === cmdIdx);
        el.setAttribute('aria-selected', String(i === cmdIdx));
        if (i === cmdIdx) el.scrollIntoView({ block: 'nearest' });
      });
    } else if (e.key === 'ArrowUp' && cmdMatches.length) {
      e.preventDefault();
      cmdIdx = (cmdIdx - 1 + cmdMatches.length) % cmdMatches.length;
      cmdList.querySelectorAll('.cmd-item').forEach((el, i) => {
        el.classList.toggle('active', i === cmdIdx);
        el.setAttribute('aria-selected', String(i === cmdIdx));
        if (i === cmdIdx) el.scrollIntoView({ block: 'nearest' });
      });
    } else if (e.key === 'Enter' && cmdMatches.length) {
      e.preventDefault();
      runCmd(cmdIdx);
    }
    return;
  }
  if (lbOpen) {
    if (e.key === 'Escape') closeLB();
    else if (e.key === 'ArrowRight') stepLB(1);
    else if (e.key === 'ArrowLeft') stepLB(-1);
    return;
  }
  if (window.DocReader && window.DocReader.isOpen()) {
    if (e.key === 'Escape') window.DocReader.closeModal();
    return;
  }
  if (e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey) {
    const tag = (e.target && e.target.tagName) || '';
    if (tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT' && !(e.target && e.target.isContentEditable)) {
      e.preventDefault();
      openCmd();
      return;
    }
  }
  if (e.key === 'Escape') closeMenu();
});

document.addEventListener('click', e => {
  if (navLinks && menuBtn && navLinks.classList.contains('open') && !navLinks.contains(e.target) && !menuBtn.contains(e.target)) closeMenu();
});

let toastT;
function toast(m) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = m;
  el.classList.add('show');
  clearTimeout(toastT);
  toastT = setTimeout(() => el.classList.remove('show'), 2100);
}

async function copyText(t) {
  try { await navigator.clipboard.writeText(t); return true; } catch (e) { }
  try {
    const a = document.createElement('textarea');
    a.value = t;
    a.setAttribute('readonly', '');
    a.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
    document.body.appendChild(a);
    a.select();
    const ok = document.execCommand('copy');
    a.remove();
    return ok;
  } catch (e) { return false; }
}

function copyE(b) {
  copyText(EMAIL).then(ok => {
    toast(ok ? 'Email copied' : 'Copy blocked — ' + EMAIL);
    if (!ok) return;
    const o = b.textContent;
    b.textContent = 'Copied ✓';
    setTimeout(() => { b.textContent = o; }, 1900);
  });
}

function setF(f) {
  F = f;
  document.querySelectorAll('.f[data-f]').forEach(b => {
    const on = b.dataset.f === f;
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', String(on));
  });
  const g = document.getElementById('grid');
  if (g) { g.innerHTML = gridHTML(); observe(); initCardTilt(); initSimulations(); }
}

function setGF(cat) {
  GF = cat;
  document.querySelectorAll('.f[data-gf]').forEach(b => {
    const on = b.dataset.gf === cat;
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', String(on));
  });
  const g = document.getElementById('homeGal');
  if (g) { g.innerHTML = galHTML(); observe(); initCardTilt(); }
}

function setLabProj(slug) {
  const proj = P.find(x => x.s === slug);
  if (!proj) return;
  LAB_P = slug;
  document.querySelectorAll('.lab-tab[data-lab]').forEach(b => {
    const on = b.dataset.lab === slug;
    b.classList.toggle('on', on);
    b.setAttribute('aria-selected', String(on));
  });
  const hook = document.getElementById('labHook'), btn = document.getElementById('labCaseBtn'), top = document.getElementById('labCaseTop'), host = document.getElementById('homeSimHost');
  if (hook) hook.textContent = proj.hook;
  if (btn) btn.href = '#case-' + slug;
  if (top) top.href = '#case-' + slug;
  if (host) {
    stopSimulations();
    host.innerHTML = simPanel(proj);
    host.querySelectorAll('.rv').forEach(el => el.classList.add('on', 'instant'));
    initSimulations();
  }
}

function swapCsHero(idx) {
  if (!curCasePhotos[idx]) return;
  curHeroIdx = idx;
  const img = document.getElementById('csHeroImg'), cap = document.getElementById('csHeroCap');
  if (img) {
    img.src = PH[curCasePhotos[idx].k];
    img.alt = curCasePhotos[idx].t;
  }
  if (cap) cap.innerHTML = `<b>Photo 0${idx + 1}</b> &middot; ${curCasePhotos[idx].t}`;
  document.querySelectorAll('.cs-thumb').forEach((b, i) => b.classList.toggle('on', i === idx));
}

const lbEl = document.getElementById('lb'), lbImg = document.getElementById('lbImg'), lbTitle = document.getElementById('lbTitle'), lbDesc = document.getElementById('lbDesc'), lbCnt = document.getElementById('lbCnt'), lbLink = document.getElementById('lbLink');
let lbItems = [], lbIdx = 0, lbOpen = false;
function paintLB() {
  const it = lbItems[lbIdx]; if (!it) return;
  lbImg.src = PH[it.k]; lbImg.alt = it.t;
  lbTitle.textContent = it.t; lbDesc.textContent = it.d || '';
  const multi = lbItems.length > 1;
  lbCnt.textContent = `${lbIdx + 1} / ${lbItems.length}`;
  lbCnt.hidden = !multi;
  if (it.p && location.hash !== '#case-' + it.p) { lbLink.href = '#case-' + it.p; lbLink.hidden = false; } else { lbLink.hidden = true; }
  document.getElementById('lbPrev').hidden = !multi;
  document.getElementById('lbNext').hidden = !multi;
}
function openLB(items, idx = 0, opts = {}) {
  if (!items || !items.length) return;
  lbEl.classList.toggle('lb-portrait', !!opts.portrait);
  lbItems = items; lbIdx = idx; lbOpen = true;
  paintLB();
  lbEl.classList.add('open'); lbEl.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function openHomeLB(idx) { openLB(galItems(), idx); }
function openCaseLB(idx) { openLB(curCasePhotos, idx); }
function openPortraitLB(idx) {
  const i = typeof idx === 'number' ? idx : curPtIdx;
  if (PORTRAITS[i]) openLB([PORTRAITS[i]], 0, { portrait: true });
}
function setHeroPortrait(idx, e) {
  if (e) e.stopPropagation();
  if (!PORTRAITS[idx]) return;
  curPtIdx = idx;
  const cur = PORTRAITS[curPtIdx];
  const img = document.getElementById('heroPtImg'), lbl = document.getElementById('heroPtLbl');
  if (img) {
    img.style.opacity = reduce ? '1' : '0';
    const swap = () => {
      img.src = cur.src;
      img.alt = cur.t;
      img.style.objectPosition = cur.pos;
      img.style.opacity = '1';
    };
    reduce ? swap() : setTimeout(swap, 150);
  }
  if (lbl) lbl.textContent = `0${curPtIdx + 1}/0${PORTRAITS.length}`;
}
function cyclePortrait(e) {
  setHeroPortrait((curPtIdx + 1) % PORTRAITS.length, e);
}
if (!reduce) {
  setInterval(() => {
    if (document.getElementById('heroPtImg') && !lbOpen && !document.hidden) cyclePortrait();
  }, 20000);
}
function selectAboutPortrait(idx) {
  if (!PORTRAITS[idx]) return;
  abPtIdx = idx;
  const cur = PORTRAITS[idx];
  const img = document.getElementById('abPtMain');
  if (img) {
    img.src = cur.src;
    img.alt = cur.t;
    img.style.objectPosition = cur.pos;
  }
  document.querySelectorAll('.ab-thumb').forEach((b, i) => b.classList.toggle('on', i === idx));
}
function closeLB() {
  if (!lbOpen) return;
  lbOpen = false;
  lbEl.classList.remove('open'); lbEl.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
function stepLB(dir) { if (lbItems.length <= 1) return; lbIdx = (lbIdx + dir + lbItems.length) % lbItems.length; paintLB(); }
document.getElementById('lbClose').addEventListener('click', closeLB);
document.getElementById('lbPrev').addEventListener('click', () => stepLB(-1));
document.getElementById('lbNext').addEventListener('click', () => stepLB(1));
lbEl.addEventListener('click', e => { if (e.target === lbEl) closeLB(); });
lbLink.addEventListener('click', closeLB);

/* ---------- scroll reveal & counters ---------- */
function count(el) {
  const target = +el.dataset.n, dec = el.dataset.n.includes('.') ? 1 : 0, start = performance.now(), dur = 920;
  const step = now => {
    const k = Math.min(1, (now - start) / dur), e = 1 - Math.pow(1 - k, 3);
    el.textContent = (target * e).toFixed(dec);
    if (k < 1) requestAnimationFrame(step);
    else el.classList.add('counted');
  };
  requestAnimationFrame(step);
}

const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const el = e.target;
  el.classList.add('on');
  if (el.dataset.n && !el.dataset.done) {
    el.dataset.done = '1';
    reduce ? (el.textContent = el.dataset.n) : count(el);
  }
  io.unobserve(el);
}), { threshold: 0.06, rootMargin: '0px 0px 60px 0px' });

function revealInViewport(instant = false) {
  const vh = window.innerHeight || 900;
  document.querySelectorAll('.rv:not(.on),[data-n]:not([data-done])').forEach(el => {
    const r = el.getBoundingClientRect();
    if (r.top < vh * 1.08 && r.bottom >= -40) {
      if (instant) el.classList.add('instant');
      el.classList.add('on');
      if (el.dataset.n && !el.dataset.done) {
        el.dataset.done = '1';
        reduce ? (el.textContent = el.dataset.n) : count(el);
      }
      io.unobserve(el);
    }
  });
}

function observe() {
  const nodes = document.querySelectorAll('.rv:not(.on),[data-n]:not([data-done])');
  if (reduce) {
    nodes.forEach(el => {
      el.classList.add('on', 'instant');
      if (el.dataset.n) { el.dataset.done = '1'; el.textContent = el.dataset.n; }
    });
    return;
  }
  nodes.forEach(el => io.observe(el));
  revealInViewport(true);
}

/* ---------- layered parallax & restrained tactile card tilt ---------- */
let tx = 0, ty = 0, px = 0, py = 0, mxPx = -999, myPx = -999, layers = [], plxRaf = 0, plxTime = 0;

if (!reduce && finePointer) {
  addEventListener('pointermove', e => {
    tx = e.clientX / innerWidth - 0.5;
    ty = e.clientY / innerHeight - 0.5;
    mxPx = e.clientX;
    myPx = e.clientY;
  }, { passive: true });
}

function plxTick() {
  if (reduce || !layers.length) { plxRaf = 0; return; }
  if (!document.hidden && innerWidth > 860) {
    plxTime += 0.018;
    px += (tx - px) * 0.065;
    py += (ty - py) * 0.065;
    for (let i = 0; i < layers.length; i++) {
      const l = layers[i];
      const d = +l.dataset.d || 0;
      const waveY = Math.sin(plxTime + i * 0.9) * (d * 0.09);
      const waveX = Math.cos(plxTime * 0.7 + i * 0.6) * (d * 0.04);
      const rx = (px * d / 16).toFixed(2);
      const ry = (-py * d / 16).toFixed(2);
      const x = (-px * d * 0.72 + waveX).toFixed(2);
      const y = (-py * d * 0.72 + waveY).toFixed(2);
      l.style.transform = `perspective(1400px) translate3d(${x}px,${y}px,0) rotateY(${rx}deg) rotateX(${ry}deg)`;
    }
  } else if (innerWidth <= 860) {
    for (let i = 0; i < layers.length; i++) layers[i].style.transform = '';
  }
  plxRaf = requestAnimationFrame(plxTick);
}

function startParallax() {
  if (reduce || !finePointer) {
    layers.forEach(l => { l.style.transform = ''; });
    return;
  }
  if (!plxRaf && layers.length) plxRaf = requestAnimationFrame(plxTick);
}

function initCardTilt() {
  if (reduce || !finePointer) return;
  document.querySelectorAll('.pc, .sv, .price, .pitem, .qn-item, .doc-hub-card, .fact').forEach(c => {
    if (c.dataset.tiltBound) return;
    c.dataset.tiltBound = '1';
    c.addEventListener('pointerenter', () => {
      c.style.transition = 'transform 0.14s ease-out, box-shadow 0.25s ease, border-color 0.2s ease';
    });
    c.addEventListener('pointermove', e => {
      const r = c.getBoundingClientRect();
      const lx = e.clientX - r.left;
      const ly = e.clientY - r.top;
      c.style.setProperty('--mx', lx.toFixed(1) + 'px');
      c.style.setProperty('--my', ly.toFixed(1) + 'px');
      const nx = lx / r.width - 0.5;
      const ny = ly / r.height - 0.5;
      c.style.transform = `perspective(1000px) rotateY(${(nx * 3.4).toFixed(2)}deg) rotateX(${(-ny * 3.4).toFixed(2)}deg) translateY(-4px)`;
    }, { passive: true });
    c.addEventListener('pointerleave', () => {
      c.style.transition = '';
      c.style.transform = '';
    });
  });
}

function bindForm() {
  const f = document.getElementById('cf'); if (!f) return;
  const name = document.getElementById('cfName'), email = document.getElementById('cfEmail'), type = document.getElementById('cfType'), msg = document.getElementById('cfMsg'), done = document.getElementById('cfDone');
  const flag = (el, on) => { el.classList.toggle('bad', on); document.getElementById(el.dataset.err).classList.toggle('show', on); };
  [name, email, msg].forEach(el => el.addEventListener('input', () => flag(el, false)));
  f.addEventListener('submit', e => {
    e.preventDefault();
    const n = name.value.trim(), m = email.value.trim(), b = msg.value.trim();
    const eN = !n, eE = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m), eM = b.length < 10;
    flag(name, eN); flag(email, eE); flag(msg, eM);
    if (eN || eE || eM) { (eN ? name : eE ? email : msg).focus(); return; }
    const url = `mailto:${EMAIL}?subject=${encodeURIComponent(`Portfolio note — ${type.value} — ${n}`)}&body=${encodeURIComponent(`Name: ${n}\nEmail: ${m}\nTopic: ${type.value}\n\n${b}\n`)}`;
    document.getElementById('doneMail').href = url;
    f.hidden = true; done.hidden = false;
    window.location.href = url;
  });
  document.getElementById('cfCopy').addEventListener('click', () => copyText(EMAIL).then(ok => toast(ok ? 'Email copied' : 'Copy blocked — ' + EMAIL)));
  document.getElementById('cfEdit').addEventListener('click', () => { done.hidden = true; f.hidden = false; name.focus(); });
}

/* ---------- scroll progress, navbar gear spin, scroll parallax & scroll-spy ---------- */
const SPY_SECS = [
  { id: 'featuredWork', key: 'work' },
  { id: 'simLab', key: 'simLab' },
  { id: 'docsHub', key: 'docsHub' }
];
function updateScrollUI() {
  const h = document.documentElement.scrollHeight - innerHeight;
  const pct = h > 0 ? Math.min(1, Math.max(0, scrollY / h)) : 0;
  if (bar) bar.style.width = (pct * 100).toFixed(2) + '%';
  if (toTopRing) toTopRing.style.strokeDashoffset = (119.38 * (1 - pct)).toFixed(2);
  if (toTopBtn) toTopBtn.classList.toggle('show', scrollY > 360);
  if (siteNav) siteNav.classList.toggle('scrolled', scrollY > 14);
  if (logoGear && !reduce) logoGear.style.transform = `rotate(${(scrollY * 0.14).toFixed(1)}deg)`;
  revealInViewport();
  if (!reduce) {
    document.querySelectorAll('[data-scroll-y]').forEach(el => {
      const speed = parseFloat(el.dataset.scrollY) || 0.06;
      const rect = el.parentElement ? el.parentElement.getBoundingClientRect() : el.getBoundingClientRect();
      el.style.transform = `translate3d(0, ${(rect.top * speed).toFixed(1)}px, 0)`;
    });
  }
  if (curViewKey === 'home') {
    let activeKey = 'home';
    const probe = scrollY + 140;
    for (const s of SPY_SECS) {
      const el = document.getElementById(s.id);
      if (el && el.offsetTop <= probe) activeKey = s.key;
    }
    document.querySelectorAll('#links a').forEach(a => a.classList.toggle('on', a.dataset.h === activeKey));
  }
}
let pq = false;
addEventListener('scroll', () => {
  if (pq) return;
  pq = true;
  requestAnimationFrame(() => { pq = false; updateScrollUI(); });
}, { passive: true });
addEventListener('resize', updateScrollUI);

document.querySelector('.skip').addEventListener('click', e => {
  e.preventDefault();
  main.focus();
  main.scrollIntoView({ block: 'start' });
});

/* ---------- 2-Layer Tactile Drafting Sheet Route Transition ---------- */
const TITLES = { home: 'Ankit Kumar — Mechanical Design', work: 'Work — Ankit Kumar', services: 'Services — Ankit Kumar', about: 'About — Ankit Kumar', contact: 'Contact — Ankit Kumar' };
const SHEET_META = {
  home: ['Sheet 00', 'Overview'],
  work: ['Sheet 01', 'Selected Work'],
  services: ['Sheet 02', 'How I Help'],
  about: ['Sheet 03', 'About Ankit'],
  contact: ['Sheet 04', 'Write a Note']
};
const HOME_SECS = new Set(['featuredWork', 'simLab', 'cadGallery', 'docsHub']);
let curViewKey = '', curtainTimer = 0;

function renderView(p, key, viewId, isHomeSec, h, firstLoad) {
  if (typeof stopSimulations === 'function') stopSimulations();
  main.classList.remove('page-enter');
  main.innerHTML = p ? cs(p) : V[key]();
  void main.offsetWidth;
  if (!reduce && !firstLoad) main.classList.add('page-enter');
  curViewKey = viewId;
  document.title = p ? `${p.t} — Ankit Kumar` : TITLES[key];
  layers = [...main.querySelectorAll('.layer[data-d]')];
  startParallax();
  bindForm();
  initCardTilt();
  initSimulations();
  if (isHomeSec) {
    const secEl = document.getElementById(h);
    if (secEl && typeof secEl.scrollIntoView === 'function') {
      secEl.scrollIntoView({ behavior: (reduce || firstLoad) ? 'auto' : 'smooth', block: 'start' });
    }
  } else {
    scrollTo(0, 0);
  }
  observe();
  updateScrollUI();
}

function route() {
  closeCmd();
  closeLB();
  if (window.DocReader) window.DocReader.closeModal();
  const h = location.hash.slice(1) || 'home';
  const isHomeSec = HOME_SECS.has(h);
  const p = h.startsWith('case-') ? P.find(x => 'case-' + x.s === h) : null;
  const key = p ? 'work' : (isHomeSec ? 'home' : (V[h] ? h : 'home'));
  const viewId = p ? 'case-' + p.s : key;
  document.querySelectorAll('#links a').forEach(a => a.classList.toggle('on', a.dataset.h === (isHomeSec ? h : key)));
  closeMenu();

  const firstLoad = !curViewKey;
  const needsSwap = curViewKey !== viewId || !main.innerHTML;

  if (!needsSwap) {
    if (isHomeSec) {
      const secEl = document.getElementById(h);
      if (secEl && typeof secEl.scrollIntoView === 'function') {
        secEl.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      }
    } else {
      scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
    updateScrollUI();
    return;
  }

  if (firstLoad || reduce || !curtainEl) {
    renderView(p, key, viewId, isHomeSec, h, firstLoad);
    return;
  }

  clearTimeout(curtainTimer);
  const meta = p ? ['Project Notes', p.t] : (SHEET_META[key] || ['Sheet', 'Portfolio']);
  if (curtainTag) curtainTag.textContent = meta[0];
  if (curtainLbl) curtainLbl.textContent = meta[1];
  curtainEl.classList.remove('out', 'in', 'active');
  void curtainEl.offsetWidth;
  curtainEl.classList.add('active', 'in');

  curtainTimer = setTimeout(() => {
    renderView(p, key, viewId, isHomeSec, h, false);
    curtainEl.classList.remove('in');
    curtainEl.classList.add('out');
    curtainTimer = setTimeout(() => {
      curtainEl.classList.remove('active', 'out');
    }, 360);
  }, 260);
}

addEventListener('hashchange', route);
document.getElementById('ftEmail').innerHTML = `<a href="mailto:${EMAIL}">${EMAIL}</a> &middot; <a href="${LINKEDIN}" target="_blank" rel="noopener noreferrer">LinkedIn &nearr;</a> &middot; Agra, India`;
paintTheme();
if (window.DocReader) window.DocReader.init();
route();
