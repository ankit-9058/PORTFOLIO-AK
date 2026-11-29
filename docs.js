/* Project Engineering Documentation Reader: Project Reports, Indian Design Registration (Form 1), Design Reports & Specs */
(function () {
  'use strict';

  const PROJECT_DOCS = {
    battery: {
      title: 'Hybrid Battery Cooling System',
      acc: '#0ea5e9',
      docs: [
        {
          id: 'report',
          tab: 'Project Report',
          badge: 'PMP · EGC381',
          status: 'Completed Prototype Plan',
          title: 'Product Manufacturing Project Report — Hybrid Battery Cooling System',
          subtitle: 'Current-responsive hybrid liquid + Peltier cooling system for EV battery packs (Course Code EGC381 · 2026).',
          meta: [
            ['Course / Year', 'EGC381 · PMP 2026'],
            ['Team', 'Ankit Kumar (2501538) · Anil Kumar (2501537) · Gaurav Sharma (2501553)'],
            ['Institution', 'B.Tech Second Year · Mechanical Engineering · DEI Agra'],
            ['Prototype BOM', '₹4,680 (Estimated)']
          ],
          sections: [
            {
              h: '01 · Problem & Design Concept',
              p: [
                'Lithium-ion EV battery packs generate significant heat during fast charging and high-discharge driving. Excessive temperature accelerates cell degradation and raises thermal-runaway risk.',
                'Instead of running full active cooling continuously, our team designed a current-driven two-stage hybrid system: battery current is measured continuously via an ACS712-30A sensor and classified by an Arduino Nano to stage cooling loads automatically.'
              ]
            },
            {
              h: '02 · System Signal & Power Architecture',
              bullets: [
                'Sensing Path: 12-Cell Battery Pack → ACS712-30A Hall-effect current sensor on analog pin A0.',
                'Decision Controller: Arduino Nano averages 16 ADC samples after a 200-reading zero-offset calibration at startup.',
                'Relay Stage 1 (Pin D2): Activates inline liquid circulation pump and radiator fan for moderate thermal loads (0.3–3.0 A).',
                'Relay Stage 2 (Pin D3): Engages the Peltier thermoelectric module + finned aluminum heatsink alongside Stage 1 for heavy loads (3.0–5.0 A).',
                'Over-Current Protection (> 5.0 A): Opens both relays immediately; fuse and external BMS remain in circuit for protection.'
              ]
            },
            {
              h: '03 · Current-Window Cooling Stages',
              table: {
                headers: ['Zone', 'Current Window', 'Relay 1 (D2)', 'Relay 2 (D3)', 'Active Cooling Loads'],
                rows: [
                  ['IDLE', 'Below 0.3 A', 'OFF', 'OFF', 'Natural passive cooling only'],
                  ['LOW', '0.3 – 3.0 A', 'ON', 'OFF', 'Liquid pump + radiator fan'],
                  ['HIGH', '3.0 – 5.0 A', 'ON', 'ON', 'Liquid pump + fan + Peltier TEC'],
                  ['OVER-CURRENT', 'Above 5.0 A', 'OFF', 'OFF', 'Relays disabled · Fuse + BMS protect']
                ]
              },
              note: 'Same current thresholds apply during both charging and discharging modes, protected by 0.1 A hysteresis and a 500 ms per-relay debounce hold.'
            },
            {
              h: '04 · 8-Step Prototype Build Plan',
              steps: [
                'Measure the battery contact area and lay out the 3×3 parallel copper channel grid.',
                'Fabricate a 3D enclosure housing the 12-cell pack, copper tubes, pump and bulkhead port.',
                'Cut 6 mm copper pipes to length and assemble manifold headers across all three vertical tiers.',
                'Mount the Peltier module between the internal coolant cold block and external finned heatsink.',
                'Wire the ACS712-30A in series on Battery (+), with Relay COM wired ahead of the sensor and IN1 → D2, IN2 → D3.',
                'Fit the enclosure cover, install the rear circular connector port, seal joints and pressure/leak-check.',
                'Connect the inline pump, silicone tubing, reservoir and return line into the cold-block loop.',
                'Verify startup zero-offset calibration and test CHARGING / DISCHARGING switching across every current band.'
              ]
            },
            {
              h: '05 · Prototype Cost Estimate (BOM)',
              table: {
                headers: ['Subsystem / Component', 'Est. Cost (₹)'],
                rows: [
                  ['Arduino Nano + ACS712-30A Current Sensor', '₹830'],
                  ['2-Channel Relay Module, Fuse & Wiring Harness', '₹600'],
                  ['Peltier Module + Finned Heatsink & Fan', '₹850'],
                  ['Inline Liquid Pump, Reservoir & Rubber Pipes', '₹450'],
                  ['6 mm Copper Cold-Plate Pipes (3×3 Array)', '₹400'],
                  ['12 V Power Supply + 5 V Buck Converter', '₹400'],
                  ['Thermal Paste, Insulation & Liquid Coolant', '₹300'],
                  ['Prototype Board, Acrylic Window & 3D Frame', '₹850'],
                  ['Total Prototype Build Estimate', '₹4,680', 'total']
                ]
              }
            },
            {
              h: '06 · Testing & Safety Protocol',
              p: [
                'All switching zones, hysteresis bands and charging/discharging direction flags are validated on a current-limited test load with surface temperature recorded via an independent thermometer. The prototype cooling controller is an auxiliary thermal loop and does not replace the Battery Management System (BMS).'
              ]
            }
          ],
          figs: ['bat_poster', 'bat_iso', 'bat_coldplate']
        },
        {
          id: 'patent',
          tab: 'Patent / Form 1',
          badge: 'FORM 1 · IN PROGRESS',
          status: 'Indian Design Registration',
          title: 'Industrial Design Registration Dossier — Form 1 (In Progress)',
          subtitle: 'Representation sheets and novelty summary prepared for Indian Design Registration under the Designs Act.',
          meta: [
            ['Filing Type', 'Indian Design Application — Form 1'],
            ['Application Status', 'In Progress'],
            ['Designers / Applicants', 'Ankit Kumar · Anil Kumar · Gaurav Sharma (DEI Agra)'],
            ['Article Title', 'Hybrid Liquid-Plus-Peltier Battery Cooling Enclosure']
          ],
          sections: [
            {
              h: '01 · Subject of Design Registration',
              p: [
                'Protection is sought for the ornamental and structural external-internal configuration of a compact, modular hybrid EV battery cooling unit combining a finned front heatsink module, side-mounted inline pump bay, cutaway observation housing, and recessed rear bulkhead connector.'
              ]
            },
            {
              h: '02 · Statement of Novelty & Distinguishing Features',
              bullets: [
                'External 11-fin vertical aluminum heatsink protruding from the front bulkhead face with a clean stepped thermal interface block.',
                'Compact rectangular chassis featuring a transparent side inspection window framing a symmetric 6×2 cylindrical cell matrix.',
                'Multi-tier 3×3 parallel 6 mm copper cold-plate pipe manifold routing symmetrically across upper, mid and lower cell interfaces.',
                'Integrated front-lower inline cylindrical pump mount coupled directly between the lower manifold return and Peltier cold block.',
                'Recessed circular rear bulkhead power/signal port centered on the opposite end wall.'
              ]
            },
            {
              h: '03 · Representation Sheet Index',
              table: {
                headers: ['Sheet', 'CAD View', 'Design Feature Documented'],
                rows: [
                  ['Sheet 01', 'Perspective / Isometric View', 'Overall housing silhouette, external fins, window & internal pump'],
                  ['Sheet 02', 'Front Orthographic Elevation', 'External vertical heatsink fin array & mounting footprint'],
                  ['Sheet 03', 'Rear Orthographic Elevation', 'Recessed circular connector bulkhead alignment'],
                  ['Sheet 04', 'Left Interior Cutaway', 'Inline pump mounting & cold-block elbow routing'],
                  ['Sheet 05', 'Right Interior Cutaway', 'Symmetric 3-tier copper return manifold headers'],
                  ['Sheet 06', 'Side Cross-Section Cut', '6×2 cell stack & 9 copper channel vertical clearance'],
                  ['Sheet 07', 'Top Cross-Section Cut', 'Horizontal cell pitch, parallel coolant lines & heatsink junction']
                ]
              },
              note: 'Click any CAD representation sheet below to inspect full-resolution orthographic and cross-section views in the lightbox.'
            }
          ],
          figs: ['bat_iso', 'bat_front', 'bat_rear', 'bat_left', 'bat_right', 'bat_coldplate', 'bat_topsec']
        },
        {
          id: 'design',
          tab: 'Design Report',
          badge: 'CAD & THERMAL',
          status: 'Mechanical CAD & ANSYS',
          title: 'Mechanical CAD & Thermal Design Report — Cold Plate & Packaging',
          subtitle: 'Detailed geometry breakdown of the 9-channel 6 mm copper cold plate, air-liquid hybrid paths and DFM checks.',
          meta: [
            ['CAD Tools', 'SolidWorks / Fusion 360 / ANSYS'],
            ['Channel Array', '3×3 Parallel (9 Copper Pipes · Ø 6 mm)'],
            ['Cell Layout', '12 Cylindrical Cells (6 Columns × 2 Rows)'],
            ['Co-Designer', 'Ankit Kumar']
          ],
          sections: [
            {
              h: '01 · Dual Air & Liquid Heat Rejection Paths',
              p: [
                'Heat generated inside the 6×2 cell array conducts directly into 9 parallel 6 mm copper pipes arranged across three horizontal planes (above the top row, along the central interstitial gap, and beneath the bottom row).',
                'Circulating liquid carries heat to the Peltier cold block, where the TEC1-12706 element pumps thermal energy into the external 11-fin aluminum heatsink for forced-air rejection.'
              ]
            },
            {
              h: '02 · Manufacturing & Assembly Clearances',
              bullets: [
                'Standard 6 mm outer-diameter copper tubing avoids custom CNC serpentine plates and keeps manifold cost at ₹400.',
                'Symmetric left/right elbow headers equalize hydraulic path resistance across all three tiers.',
                'Dedicated inline pump saddle clears the front window and cell holder plate while keeping tubing bends generous.'
              ]
            }
          ],
          figs: ['bat_coldplate', 'bat_topsec', 'bat_left', 'bat_right']
        }
      ]
    },
    yolo: {
      title: 'YOLO Distance Meter Enclosure',
      acc: '#6366f1',
      docs: [
        {
          id: 'design',
          tab: 'Design Report',
          badge: 'FUSION 360 CAD',
          status: 'Fabrication Ready',
          title: 'Enclosure & Internal Packaging Design Report — YOLO Distance Meter',
          subtitle: 'Inside-out Fusion 360 mechanical housing engineered around battery, power PCB, MCU, camera optics and 0.91″ OLED.',
          meta: [
            ['CAD Software', 'Autodesk Fusion 360'],
            ['Primary I/O', '0.91″ OLED · Camera Lens · USB-C · Slide Switch'],
            ['Fastening', '4× Corner Socket-Head Cap Screws'],
            ['Role', 'CAD & Enclosure Designer — Ankit Kumar']
          ],
          sections: [
            {
              h: '01 · Inside-Out Packaging Strategy',
              p: [
                'Handheld vision instruments pack high component density into minimal envelope volume. Rather than styling an outer shell first, all internal modules were modelled and arranged in Fusion 360 top-section studies before offsetting enclosure walls and boss locations.'
              ],
              bullets: [
                'Rear Bay: Li-Po battery pack isolated cleanly along the rear internal wall.',
                'Central Floor: Buck power converter PCB positioned for short DC leads to MCU and optics.',
                'Front-Right Corner: Microcontroller board aligned directly behind the USB-C wall cutout and slide power switch.',
                'Right Wall: Camera module seated on an L-bracket coaxial with the circular optical bezel.',
                'Left Wall: 0.91″ OLED module framed behind a stepped rectangular recess.'
              ]
            },
            {
              h: '02 · Wall Cutouts, Fasteners & Orthographic Verification',
              p: [
                'Every external interface—circular acoustic/vent grille pattern, slide-switch pocket, pill-shaped USB-C slot, camera lens collar, OLED viewing bezel, 4 counterbored corner screw seats, and 5 bottom support pads—was verified across six orthographic sheets and an internal top cross-section.'
              ]
            }
          ],
          figs: ['yolo_iso', 'yolo_internal', 'yolo_front', 'yolo_right', 'yolo_left', 'yolo_top', 'yolo_bottom']
        },
        {
          id: 'spec',
          tab: 'Specification Sheet',
          badge: 'CAD VERIFICATION',
          status: '7 CAD Views Checked',
          title: 'Mechanical Interface & Fabrication Specification',
          subtitle: 'Wall cutout tolerances, fastener layout and assembly view checklist.',
          meta: [
            ['Document Type', 'Enclosure Spec Sheet'],
            ['Views Verified', 'Isometric, Top Section + 6 Orthographic'],
            ['Display Frame', '0.91″ OLED Recessed Bezel'],
            ['Author', 'Ankit Kumar']
          ],
          sections: [
            {
              h: '01 · Interface & Hardware Checklist',
              table: {
                headers: ['Feature / Zone', 'Mechanical Implementation', 'Verified View'],
                rows: [
                  ['Enclosure Lid', 'Removable top cover with 4 counterbored corner seats', 'Top & Isometric'],
                  ['Fasteners', '4× corner hex socket cap screws into corner bosses', 'Top Section'],
                  ['Display Window', 'Flush rectangular bezel for 0.91″ OLED module', 'Left Elevation'],
                  ['Optical Port', 'Centered circular stepped bezel for YOLO camera lens', 'Right Elevation'],
                  ['Front Controls', 'Circular radial vent grille, slide power switch & USB-C', 'Front Elevation'],
                  ['Base Support', '4 corner + 1 center raised mounting pads', 'Bottom Elevation']
                ]
              }
            }
          ],
          figs: ['yolo_iso', 'yolo_internal']
        }
      ]
    },
    relay: {
      title: 'Current-Window Relay Controller',
      acc: '#10b981',
      docs: [
        {
          id: 'report',
          tab: 'Technical Report',
          badge: 'ARDUINO · ACS712',
          status: 'Firmware & Wiring Spec',
          title: 'Technical Report — Current-Window Relay Controller',
          subtitle: 'Arduino Nano + ACS712-30A firmware state machine with startup auto-zero, hysteresis and 500 ms debounce.',
          meta: [
            ['Controller', 'Arduino Nano (ATmega328P)'],
            ['Sensor', 'ACS712-30A on Analog Pin A0'],
            ['Outputs', '2-Ch Active-LOW Relays (D2, D3)'],
            ['Integration', 'Personal & EV Cooling PMP Subsystem']
          ],
          sections: [
            {
              h: '01 · Control Problem & Hardware Architecture',
              p: [
                'Switching high-draw DC cooling loads directly from noisy Hall-effect sensor readings causes rapid relay chatter around threshold boundaries. This controller stabilizes current measurements in firmware and distinguishes charging from discharging regimes.'
              ],
              bullets: [
                'Sensor: ACS712-30A wired in series on the 12 V Battery (+) rail; analog output routed to A0.',
                'Relay Module: Active-LOW dual-channel relay driven by digital pins D2 (Relay 1) and D3 (Relay 2).',
                'Safety Wiring: Relay COM sits ahead of the current sensor so load switching remains clean and predictable.'
              ]
            },
            {
              h: '02 · Firmware Control Flow (11-Step Loop)',
              steps: [
                'Power on and initialize relay pins D2 & D3 in the OFF state.',
                'Run startup auto-zero routine (relays OFF) to capture baseline 0 A ADC offset.',
                'Acquire and average 16 consecutive ADC samples from pin A0.',
                'Convert averaged reading into current magnitude plus charging/discharging direction sign.',
                'Classify operating zone (Idle, Low, High, Over) using 0.1 A hysteresis around transitions.',
                'Determine target relay intent: Both OFF (Idle), R1 wants ON (Low), R1+R2 want ON (High), Both OFF (Over).',
                'Apply per-relay charging / discharging permission flags.',
                'Enforce a 500 ms stability debounce timer per relay before allowing state change.',
                'Drive physical relay output pins (LOW = ON, HIGH = OFF).',
                'Print operating mode, measured current (A) and relay states over Serial.',
                'Wait 100 ms and repeat continuous monitoring loop.'
              ]
            }
          ],
          figs: ['relay_flow', 'bat_poster']
        },
        {
          id: 'spec',
          tab: 'Control & Safety Spec',
          badge: 'STATE MATRIX',
          status: 'Chatter Protected',
          title: 'Relay Switching Matrix & Debounce Specification',
          subtitle: 'Threshold windows, active-LOW logic truth table and transient protection rules.',
          meta: [
            ['ADC Filtering', '16-Sample Moving Average'],
            ['Hysteresis', '0.1 A Boundary Margin'],
            ['Debounce Hold', '500 ms Per Relay'],
            ['Loop Cadence', '100 ms Cycle']
          ],
          sections: [
            {
              h: '01 · State Truth Table',
              table: {
                headers: ['Band', 'Current Range', 'Pin D2 (R1)', 'Pin D3 (R2)', 'System Action'],
                rows: [
                  ['Idle', '< 0.3 A', 'HIGH (OFF)', 'HIGH (OFF)', 'No auxiliary loads energized'],
                  ['Low', '0.3 – 3.0 A', 'LOW (ON)', 'HIGH (OFF)', 'Device 1 (Pump + Fan) active'],
                  ['High', '3.0 – 5.0 A', 'LOW (ON)', 'LOW (ON)', 'Devices 1 + 2 (Peltier added) active'],
                  ['Over-Current', '> 5.0 A', 'HIGH (OFF)', 'HIGH (OFF)', 'Auxiliary cut-off · Fuse + BMS guard']
                ]
              }
            }
          ],
          figs: ['relay_flow']
        }
      ]
    },
    gear: {
      title: '24T Parametric Spur Gear',
      acc: '#f59e0b',
      docs: [
        {
          id: 'report',
          tab: 'Design Report',
          badge: 'PARAMETRIC CAD',
          status: 'Volume Matched',
          title: 'Parametric Gear Modelling Report — SolidWorks Practice Problem 3.3',
          subtitle: 'Exact-volume 24-tooth spur gear rebuilt in Autodesk Fusion 360 with parametric tooth constraints.',
          meta: [
            ['Reference', 'SolidWorks Practice Problem 3.3'],
            ['Target Volume', '81,601 mm³ (Matched)'],
            ['Tooth Count', '24 Teeth (Meshed 1.50 : 1 with 16T)'],
            ['Modelled In', 'Fusion 360 (Parametric Sketch)']
          ],
          sections: [
            {
              h: '01 · Modelling Objective & Volume Verification',
              p: [
                'Engineering practice problems verify dimensional fidelity through exact solid mass/volume targets rather than visual appearance alone. SolidWorks Practice Problem 3.3 specifies a 24-tooth gear whose finished solid volume must match 81,601 mm³.',
                'The gear was reconstructed from scratch in Fusion 360 using fully constrained parametric sketches so pitch diameter, addendum, dedendum, keyway bore and lightening holes remain editable without breaking downstream extrusions.'
              ]
            },
            {
              h: '02 · Gear Geometry & Meshing Parameters',
              bullets: [
                'Pitch Diameter Relationship: Pitch radius = m · z / 2, keeping tip (addendum a) and root (dedendum b) concentric.',
                'Weight Reduction & Drive: 6 circular lightening holes and a keyed central bore reduce inertia while transmitting torque cleanly.',
                'Kinematic Pair Check: Paired at exact center distance with a 16-tooth pinion (24 : 16 = 1.50 : 1 speed ratio) for zero-clipping tooth engagement.'
              ]
            }
          ],
          figs: []
        },
        {
          id: 'spec',
          tab: 'Specification Sheet',
          badge: 'CAD BENCHMARK',
          status: 'Verified',
          title: '24T Gear CAD Benchmark & Deliverables',
          subtitle: 'Verified dimensional parameters and native/exchange deliverables.',
          meta: [
            ['Tooth Count', '24T Driver / 16T Driven'],
            ['Ratio', '1.50 : 1'],
            ['Solid Volume', '81,601 mm³'],
            ['Deliverables', 'Native CAD · STEP · Manufacturing PDF']
          ],
          sections: [
            {
              h: '01 · Specification Summary',
              table: {
                headers: ['Parameter', 'Value', 'Status'],
                rows: [
                  ['Tooth Count', '24 Teeth', 'Verified'],
                  ['Reference Benchmark', 'SolidWorks Practice Problem 3.3', 'Matched'],
                  ['Solid Volume Target', '81,601 mm³', 'Matched Target'],
                  ['CAD Environment', 'Fusion 360 Parametric Assembly', 'Editable'],
                  ['Paired Pinion Ratio', '1.50 : 1 (with 16T Pinion)', 'Interlocked']
                ]
              }
            }
          ],
          figs: []
        }
      ]
    }
  };

  let modalEl = null, printHostEl = null;
  let activeCaseIdx = { battery: 0, yolo: 0, relay: 0, gear: 0 };
  let modalSlug = 'battery', modalIdx = 0, modalOpen = false;
  let hubFilter = 'all';

  const HUB_CARDS = [
    {
      slug: 'battery', idx: 1, code: 'DOC-01', featured: true,
      tag: 'Patent · Form 1',
      title: 'Indian Design Registration Dossier',
      desc: 'Statement of novelty, applicant details, and all 7 orthographic and cross-section CAD representation sheets prepared for Form 1 filing under the Designs Act.',
      meta: 'Form 1 · In Progress',
      thumbs: ['bat_iso', 'bat_front', 'bat_coldplate'],
      chips: ['7 CAD Sheets', 'Designs Act Form 1', '3 Co-Applicants · DEI Agra']
    },
    {
      slug: 'battery', idx: 0, code: 'DOC-02',
      tag: 'PMP Report · EGC381',
      title: 'Hybrid Battery Cooling Report & BOM',
      desc: 'Current-driven 2-stage liquid + Peltier architecture, 8-step workshop build plan, and full ₹4,680 prototype BOM.',
      meta: '6 Sections · ₹4,680 BOM',
      thumb: 'bat_poster'
    },
    {
      slug: 'battery', idx: 2, code: 'DOC-03',
      tag: 'CAD & Thermal',
      title: 'Copper Cold Plate & Thermal Report',
      desc: '3×3 parallel 6 mm copper manifold geometry, air-liquid heat rejection paths, and workshop assembly clearances.',
      meta: '9 × Ø6 mm · ANSYS',
      thumb: 'bat_coldplate'
    },
    {
      slug: 'yolo', idx: 0, code: 'DOC-04',
      tag: 'Fusion 360 CAD',
      title: 'YOLO Enclosure Packaging Report',
      desc: 'Inside-out PCB, battery, camera L-bracket, and 0.91″ OLED fit verification across isometric and 6 orthographic views.',
      meta: '7 CAD Views Checked',
      thumb: 'yolo_iso'
    },
    {
      slug: 'relay', idx: 0, code: 'DOC-05',
      tag: 'Embedded · Firmware',
      title: 'Current-Window Relay Controller',
      desc: 'Arduino Nano 11-step control loop, ACS712-30A startup zero-offset calibration, 0.1 A hysteresis, and 500 ms debounce.',
      meta: '11-Step Loop · Truth Table',
      thumb: 'relay_flow'
    },
    {
      slug: 'gear', idx: 0, code: 'DOC-06',
      tag: 'Parametric CAD',
      title: '24T Parametric Spur Gear Report',
      desc: 'SolidWorks Practice Problem 3.3 rebuilt from scratch in Fusion 360 matching the exact 81,601 mm³ solid volume and 1.50:1 pinion mesh.',
      meta: '81,601 mm³ · 24T / 16T',
      specVisual: ['81,601', 'mm³ solid volume', '24T : 16T (1.50:1)']
    }
  ];

  function fmtBullet(b) {
    const idx = b.indexOf(':');
    if (idx > 0 && idx < 38) {
      return `<strong class="doc-lead">${b.slice(0, idx + 1)}</strong>${b.slice(idx + 1)}`;
    }
    return b;
  }

  function renderDocContent(slug, docIdx, mode) {
    const bundle = PROJECT_DOCS[slug];
    if (!bundle) return '';
    const doc = bundle.docs[docIdx] || bundle.docs[0];
    const acc = bundle.acc;
    const docNum = String(docIdx + 1).padStart(2, '0');
    const docTotal = String(bundle.docs.length).padStart(2, '0');

    const metaHtml = doc.meta
      ? `<div class="doc-meta-grid">${doc.meta.map(([k, v]) => `<div class="doc-meta-cell"><small>${k}</small><b>${v}</b></div>`).join('')}</div>`
      : '';

    const tocItems = [];
    const secsHtml = doc.sections.map((s, si) => {
      const secId = `doc-sec-${mode}-${si}`;
      tocItems.push({ id: secId, label: s.h });
      let body = '';
      if (s.p) body += s.p.map(para => `<p>${para}</p>`).join('');
      if (s.bullets) body += `<ul class="doc-ul">${s.bullets.map(b => `<li>${fmtBullet(b)}</li>`).join('')}</ul>`;
      if (s.steps) body += `<ol class="doc-steps">${s.steps.map(st => `<li><span>${st}</span></li>`).join('')}</ol>`;
      if (s.table) {
        body += `<div class="doc-table-wrap"><table class="doc-table"><thead><tr>${s.table.headers.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${
          s.table.rows.map(r => {
            const cls = r[r.length - 1] === 'total' ? ' class="doc-bom-total"' : '';
            const cells = r[r.length - 1] === 'total' ? r.slice(0, -1) : r;
            return `<tr${cls}>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
          }).join('')
        }</tbody></table></div>`;
      }
      if (s.note) body += `<div class="doc-note">${s.note}</div>`;
      return `<div class="doc-sec" id="${secId}"><h4>${s.h}</h4>${body}</div>`;
    }).join('');

    let figsHtml = '';
    if (doc.figs && doc.figs.length && typeof PH !== 'undefined') {
      const thumbs = doc.figs.map((k, fi) => {
        const src = PH[k];
        if (!src) return '';
        const label = k.replace('_', ' ').toUpperCase();
        return `<button type="button" class="doc-fig-btn" onclick="window.DocReader.openFig('${slug}','${k}')" title="Zoom ${label}"><div class="doc-fig-plate"><img src="${src}" alt="${label}" loading="lazy"><span class="doc-fig-zm">⤢</span></div><span class="doc-fig-lbl"><b>FIG 0${fi + 1}</b> · ${label}</span></button>`;
      }).join('');
      if (thumbs) {
        const figSecId = `doc-sec-${mode}-figs`;
        tocItems.push({ id: figSecId, label: `CAD Plates (${doc.figs.length})` });
        figsHtml = `<div class="doc-sec" id="${figSecId}"><h4>Referenced CAD &amp; Representation Plates</h4><div class="doc-figs">${thumbs}</div></div>`;
      }
    }

    let nextFoot = '';
    if (mode !== 'print' && bundle.docs.length > 1) {
      const nextIdx = (docIdx + 1) % bundle.docs.length;
      const nextDoc = bundle.docs[nextIdx];
      const fn = mode === 'modal' ? 'switchModalTab' : 'switchCaseTab';
      nextFoot = `<div class="doc-sheet-foot">
        <span class="doc-sheet-idx">SHEET ${docNum} / ${docTotal} &middot; ${bundle.title.toUpperCase()}</span>
        <button type="button" class="doc-next-btn" onclick="window.DocReader.${fn}('${slug}',${nextIdx})">Next: ${nextDoc.tab} &rarr;</button>
      </div>`;
    }

    const sheetHtml = `<div class="doc-sheet" style="--acc:${acc}">
      <div class="doc-banner">
        <div class="doc-banner-top">
          <div class="doc-banner-tags">
            <span class="doc-badge">${doc.badge}</span>
            <span class="doc-status">${doc.status}</span>
          </div>
          <span class="doc-stamp">REV 01 &middot; ${docNum}/${docTotal}</span>
        </div>
        <h3>${doc.title}</h3>
        <p>${doc.subtitle}</p>
      </div>
      ${metaHtml}
      <div class="doc-body">${secsHtml}${figsHtml}</div>
      ${nextFoot}
    </div>`;

    if (mode === 'modal') {
      const tocHtml = `<aside class="doc-toc" aria-label="Document sections">
        <div class="doc-toc-title"><span class="doc-toc-dot"></span><span>Contents</span></div>
        <nav class="doc-toc-nav">
          ${tocItems.map((it, idx) => `<button type="button" class="doc-toc-link${idx === 0 ? ' on' : ''}" data-toc="${it.id}" onclick="window.DocReader.scrollToSec('${it.id}')">${it.label}</button>`).join('')}
        </nav>
        <div class="doc-toc-meta">
          <div><small>Document</small><b>${doc.tab}</b></div>
          <div><small>Sections</small><b>${doc.sections.length}${doc.figs && doc.figs.length ? ` + ${doc.figs.length} Plates` : ''}</b></div>
        </div>
      </aside>`;
      return `<div class="doc-reader-layout" style="--acc:${acc}">${tocHtml}${sheetHtml}</div>`;
    }

    return sheetHtml;
  }

  function renderCaseSection(p) {
    const bundle = PROJECT_DOCS[p.s];
    if (!bundle) return '';
    const idx = activeCaseIdx[p.s] || 0;
    const tabsHtml = bundle.docs.map((d, i) =>
      `<button type="button" role="tab" class="doc-tab${i === idx ? ' on' : ''}" aria-selected="${i === idx}" onclick="window.DocReader.switchCaseTab('${p.s}',${i})">${d.tab}<small>${d.badge}</small></button>`
    ).join('');

    return `<section class="sec wrap" id="projectDocs" style="padding-top:0;--acc:${bundle.acc}">
      <div class="eb rv">Reports, Patent &amp; Design Docs</div>
      <h2 class="h2 rv" style="font-size:clamp(30px,4vw,48px)">Read the <em>project documents</em>.</h2>
      <div class="doc-panel rv">
        <div class="doc-topbar">
          <div class="doc-tabs" role="tablist" aria-label="Project documents">${tabsHtml}</div>
          <div class="doc-acts">
            <button type="button" class="sim-btn" onclick="window.DocReader.openModal('${p.s}', window.DocReader._getCaseIdx('${p.s}'))">Fullscreen ⤢</button>
            <button type="button" class="sim-btn" onclick="window.DocReader.printDoc('${p.s}', window.DocReader._getCaseIdx('${p.s}'))">Print / PDF</button>
          </div>
        </div>
        <div id="docCaseBody">${renderDocContent(p.s, idx, 'case')}</div>
      </div>
    </section>`;
  }

  function renderHubCards() {
    const filtered = hubFilter === 'all' ? HUB_CARDS : HUB_CARDS.filter(c => c.slug === hubFilter);
    return filtered.map((c, i) => {
      const b = PROJECT_DOCS[c.slug];
      const isFeat = c.featured && hubFilter === 'all';
      if (isFeat) {
        const strip = (c.thumbs || []).map((k, ti) => {
          const src = typeof PH !== 'undefined' ? PH[k] : '';
          return src ? `<div class="doc-fplate"><img src="${src}" alt="Sheet 0${ti + 1}" loading="lazy"><span>S-0${ti + 1}</span></div>` : '';
        }).join('');
        const chips = (c.chips || []).map(ch => `<span>${ch}</span>`).join('');
        return `<button type="button" class="doc-hub-card doc-hub-featured sheen rv" style="--i:${i};--acc:${b.acc}" onclick="window.DocReader.openModal('${c.slug}',${c.idx})">
          <div class="doc-feat-copy">
            <div class="doc-hub-top">
              <span class="doc-code">${c.code}</span>
              <span class="doc-badge">${c.tag}</span>
              <small>${c.meta}</small>
            </div>
            <h3>${c.title}</h3>
            <p>${c.desc}</p>
            <div class="doc-feat-chips">${chips}</div>
            <div class="doc-hub-foot"><span class="doc-hub-go">Inspect Form 1 Dossier &rarr;</span><span class="doc-feat-seal">DESIGNS ACT &middot; FORM 1</span></div>
          </div>
          <div class="doc-feat-preview" aria-hidden="true">
            <div class="doc-fstrip-head"><span>REPRESENTATION PLATES</span><b>07 SHEETS</b></div>
            <div class="doc-fstrip">${strip}</div>
          </div>
        </button>`;
      }

      const preview = c.thumb && typeof PH !== 'undefined' && PH[c.thumb]
        ? `<div class="doc-card-thumb" aria-hidden="true"><img src="${PH[c.thumb]}" alt="" loading="lazy"></div>`
        : c.specVisual
          ? `<div class="doc-card-spec" aria-hidden="true"><b>${c.specVisual[0]}</b><span>${c.specVisual[1]}</span><small>${c.specVisual[2]}</small></div>`
          : '';

      return `<button type="button" class="doc-hub-card sheen rv" style="--i:${i};--acc:${b.acc}" onclick="window.DocReader.openModal('${c.slug}',${c.idx})">
        <div class="doc-hub-top">
          <span class="doc-code">${c.code}</span>
          <span class="doc-badge">${c.tag}</span>
        </div>
        <div class="doc-card-main">
          <div class="doc-card-copy">
            <h3>${c.title}</h3>
            <p>${c.desc}</p>
          </div>
          ${preview}
        </div>
        <div class="doc-hub-foot">
          <small>${c.meta}</small>
          <span class="doc-hub-go">Open dossier &rarr;</span>
        </div>
      </button>`;
    }).join('');
  }

  function renderHomeHub() {
    const filters = [
      ['all', 'All Dossiers', HUB_CARDS.length],
      ['battery', 'Battery Cooling', HUB_CARDS.filter(x => x.slug === 'battery').length],
      ['yolo', 'YOLO Unit', HUB_CARDS.filter(x => x.slug === 'yolo').length],
      ['relay', 'Current Relay', HUB_CARDS.filter(x => x.slug === 'relay').length],
      ['gear', '24T Gear', HUB_CARDS.filter(x => x.slug === 'gear').length]
    ];
    return `<section class="wrap sec" id="docsHub" style="padding-top:10px">
      <span class="sec-bg-word" data-scroll-y="0.05" aria-hidden="true">DOSSIER</span>
      <div class="head rv">
        <div>
          <div class="eb">Reports &amp; Form 1</div>
          <h2 class="h2">Engineering <em>dossiers &amp; filing</em>.</h2>
        </div>
        <div class="doc-hub-summary">
          <span><b>6</b> Technical docs</span>
          <span><b>1</b> Form 1 filing</span>
          <span><b>PDF</b> Print-ready</span>
        </div>
      </div>
      <div class="filters rv" role="group" aria-label="Filter documents by project">
        ${filters.map(([k, lbl, cnt]) => `<button type="button" class="f doc-f${hubFilter === k ? ' on' : ''}" data-df="${k}" aria-pressed="${hubFilter === k}" onclick="window.DocReader.setHubFilter('${k}')">${lbl}<small>${cnt}</small></button>`).join('')}
      </div>
      <div class="doc-hub-grid" id="docHubGrid">${renderHubCards()}</div>
    </section>`;
  }

  function setHubFilter(filter) {
    hubFilter = filter;
    document.querySelectorAll('.doc-f[data-df]').forEach(b => {
      const on = b.dataset.df === filter;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', String(on));
    });
    const host = document.getElementById('docHubGrid');
    if (host) {
      host.innerHTML = renderHubCards();
      host.querySelectorAll('.rv').forEach(el => el.classList.add('on', 'instant'));
      if (typeof initCardTilt === 'function') initCardTilt();
    }
  }

  function switchCaseTab(slug, idx) {
    activeCaseIdx[slug] = idx;
    const panel = document.getElementById('projectDocs');
    const body = document.getElementById('docCaseBody');
    if (panel) {
      panel.querySelectorAll('.doc-tab').forEach((b, i) => {
        const on = i === idx;
        b.classList.toggle('on', on);
        b.setAttribute('aria-selected', String(on));
      });
    }
    if (body) body.innerHTML = renderDocContent(slug, idx, 'case');
  }

  function updateModalProgress() {
    const bodyEl = document.getElementById('docModalBody');
    const progEl = document.getElementById('docModalProg');
    if (!bodyEl || !progEl) return;
    const max = bodyEl.scrollHeight - bodyEl.clientHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, (bodyEl.scrollTop / max) * 100)) : 0;
    progEl.style.width = pct.toFixed(1) + '%';

    const secs = bodyEl.querySelectorAll('.doc-sec[id]');
    let activeId = secs.length ? secs[0].id : '';
    const topRef = bodyEl.getBoundingClientRect().top + 90;
    secs.forEach(s => {
      if (s.getBoundingClientRect().top <= topRef) activeId = s.id;
    });
    bodyEl.querySelectorAll('.doc-toc-link').forEach(btn => {
      btn.classList.toggle('on', btn.dataset.toc === activeId);
    });
  }

  function scrollToSec(secId) {
    const target = document.getElementById(secId);
    if (!target) return;
    const noMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: noMotion ? 'auto' : 'smooth', block: 'start' });
  }

  function ensureModal() {
    if (!modalEl) {
      modalEl = document.getElementById('docModal');
      if (!modalEl) {
        modalEl = document.createElement('div');
        modalEl.id = 'docModal';
        modalEl.className = 'doc-modal';
        modalEl.setAttribute('role', 'dialog');
        modalEl.setAttribute('aria-modal', 'true');
        modalEl.setAttribute('aria-label', 'Project documentation reader');
        modalEl.setAttribute('aria-hidden', 'true');
        modalEl.innerHTML =
          '<div class="doc-modal-box" id="docModalBox">' +
            '<div class="doc-modal-bar">' +
              '<div class="doc-modal-head"><small id="docModalProj"></small><div class="doc-tabs" id="docModalTabs" role="tablist"></div></div>' +
              '<div class="doc-acts">' +
                '<button type="button" class="sim-btn" id="docModalCaseBtn">Open Case Study →</button>' +
                '<button type="button" class="sim-btn" id="docModalPrint">Print / PDF</button>' +
                '<button type="button" class="doc-close" id="docModalClose" aria-label="Close document reader">✕</button>' +
              '</div>' +
            '</div>' +
            '<div class="doc-modal-prog" aria-hidden="true"><span id="docModalProg"></span></div>' +
            '<div class="doc-modal-scroll" id="docModalBody"></div>' +
          '</div>';
        document.body.appendChild(modalEl);
      }
      modalEl.addEventListener('click', e => { if (e.target === modalEl) closeModal(); });
      const closeBtn = document.getElementById('docModalClose');
      const printBtn = document.getElementById('docModalPrint');
      const caseBtn = document.getElementById('docModalCaseBtn');
      const bodyEl = document.getElementById('docModalBody');
      if (closeBtn) closeBtn.addEventListener('click', closeModal);
      if (printBtn) printBtn.addEventListener('click', () => printDoc(modalSlug, modalIdx));
      if (caseBtn) caseBtn.addEventListener('click', () => {
        const target = '#case-' + modalSlug;
        closeModal();
        if (location.hash !== target) location.hash = target;
      });
      if (bodyEl) bodyEl.addEventListener('scroll', updateModalProgress, { passive: true });
    }
    if (!printHostEl) {
      printHostEl = document.getElementById('docPrintHost');
      if (!printHostEl) {
        printHostEl = document.createElement('div');
        printHostEl.id = 'docPrintHost';
        printHostEl.className = 'doc-print-host';
        printHostEl.setAttribute('aria-hidden', 'true');
        document.body.appendChild(printHostEl);
      }
    }
  }

  function paintModal() {
    const bundle = PROJECT_DOCS[modalSlug];
    if (!bundle || !modalEl) return;
    const boxEl = document.getElementById('docModalBox');
    const projEl = document.getElementById('docModalProj');
    const tabsEl = document.getElementById('docModalTabs');
    const bodyEl = document.getElementById('docModalBody');
    const caseBtn = document.getElementById('docModalCaseBtn');
    if (boxEl) boxEl.style.setProperty('--acc', bundle.acc);
    if (projEl) projEl.textContent = bundle.title;
    if (caseBtn) caseBtn.hidden = (location.hash === '#case-' + modalSlug);
    if (tabsEl) {
      tabsEl.innerHTML = bundle.docs.map((d, i) =>
        `<button type="button" role="tab" class="doc-tab${i === modalIdx ? ' on' : ''}" aria-selected="${i === modalIdx}" onclick="window.DocReader.switchModalTab('${modalSlug}',${i})">${d.tab}</button>`
      ).join('');
    }
    if (bodyEl) {
      bodyEl.innerHTML = renderDocContent(modalSlug, modalIdx, 'modal');
      bodyEl.scrollTop = 0;
      updateModalProgress();
    }
  }

  function openModal(slug, docIdx = 0) {
    if (!PROJECT_DOCS[slug]) return;
    ensureModal();
    modalSlug = slug;
    modalIdx = docIdx;
    modalOpen = true;
    paintModal();
    modalEl.classList.add('open');
    modalEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function switchModalTab(slug, idx) {
    modalSlug = slug;
    modalIdx = idx;
    paintModal();
  }

  function closeModal() {
    if (!modalOpen || !modalEl) return;
    modalOpen = false;
    modalEl.classList.remove('open');
    modalEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function printDoc(slug, docIdx = 0) {
    ensureModal();
    if (!printHostEl || !PROJECT_DOCS[slug]) return;
    printHostEl.innerHTML = renderDocContent(slug, docIdx, 'print');
    document.body.classList.add('doc-printing');
    const cleanup = () => document.body.classList.remove('doc-printing');
    if (typeof window.addEventListener === 'function') {
      window.addEventListener('afterprint', cleanup, { once: true });
    }
    if (typeof window.print === 'function') window.print();
    setTimeout(cleanup, 1200);
  }

  function openFig(slug, photoKey) {
    if (typeof openLB !== 'function' || typeof P === 'undefined') return;
    const proj = P.find(x => x.s === slug);
    if (!proj || !proj.photos) return;
    const items = proj.photos.map(x => ({ k: x.k, t: x.t, d: x.d, p: slug }));
    const idx = Math.max(0, items.findIndex(x => x.k === photoKey));
    openLB(items, idx);
  }

  function init() {
    ensureModal();
  }

  window.DocReader = {
    init,
    renderCaseSection,
    renderHomeHub,
    setHubFilter,
    scrollToSec,
    openModal,
    closeModal,
    isOpen: () => modalOpen,
    switchCaseTab,
    switchModalTab,
    printDoc,
    openFig,
    _getCaseIdx: slug => activeCaseIdx[slug] || 0
  };
})();
