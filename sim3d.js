/* Real-time Three.js 3D CAD & engineering simulation engine for Battery Cooling, YOLO Distance Meter, Current Relay & 24T Gear */
(function () {
  'use strict';

  const DEFAULT_ACCENT = '#4b5cff';
  const PRESETS = {
    battery: {
      iso: { theta: 0.72, phi: 1.06, radius: 9.6 },
      front: { theta: 0.0, phi: 1.52, radius: 9.4 },
      top: { theta: 0.0, phi: 0.14, radius: 9.8 },
      side: { theta: -Math.PI / 2, phi: 1.48, radius: 9.2 },
      target: [0, 1.12, 0]
    },
    yolo: {
      iso: { theta: 0.56, phi: 1.02, radius: 8.8 },
      front: { theta: 0.0, phi: 1.46, radius: 8.6 },
      top: { theta: 0.0, phi: 0.14, radius: 9.2 },
      side: { theta: Math.PI / 2, phi: 1.46, radius: 8.6 },
      target: [0.85, 0.78, 0]
    },
    relay: {
      iso: { theta: 0.48, phi: 0.96, radius: 10.0 },
      front: { theta: 0.0, phi: 1.24, radius: 9.6 },
      top: { theta: 0.0, phi: 0.14, radius: 10.2 },
      side: { theta: Math.PI / 2, phi: 1.18, radius: 9.6 },
      target: [0.15, 0.75, 0]
    },
    gear: {
      iso: { theta: 0.44, phi: 1.20, radius: 10.4 },
      front: { theta: 0.0, phi: 1.52, radius: 10.0 },
      top: { theta: 0.0, phi: 0.14, radius: 10.6 },
      side: { theta: Math.PI / 2, phi: 1.42, radius: 10.0 },
      target: [0.15, 2.75, 0]
    }
  };

  let active = null;

  function isSupported() {
    if (typeof window === 'undefined' || typeof THREE === 'undefined') return false;
    try {
      const c = document.createElement('canvas');
      return !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl')));
    } catch (e) {
      return false;
    }
  }

  /* ---------- Color & CAD Geometry Helpers ---------- */
  function lerpColorHex(c1, c2, t) {
    const k = Math.max(0, Math.min(1, t));
    return c1.clone().lerp(c2, k);
  }

  const THERMAL_STOPS = [
    new THREE.Color('#0284c7'),
    new THREE.Color('#06b6d4'),
    new THREE.Color('#22c55e'),
    new THREE.Color('#f59e0b'),
    new THREE.Color('#ef4444')
  ];

  function thermalColor(t, out) {
    const k = Math.max(0, Math.min(1, t)) * (THERMAL_STOPS.length - 1);
    const i = Math.min(THERMAL_STOPS.length - 2, Math.floor(k));
    const f = k - i;
    return (out || new THREE.Color()).copy(THERMAL_STOPS[i]).lerp(THERMAL_STOPS[i + 1], f);
  }

  function addCadEdges(mesh, threshold = 24, color = 0x1e293b, opacity = 0.28) {
    if (!mesh || !mesh.geometry) return null;
    const eg = new THREE.EdgesGeometry(mesh.geometry, threshold);
    const mat = new THREE.LineBasicMaterial({ color, transparent: opacity < 1, opacity });
    mat._noWire = true;
    const lines = new THREE.LineSegments(eg, mat);
    lines.raycast = () => {};
    mesh.add(lines);
    return lines;
  }

  function makeBox(w, h, d, mat, opts = {}) {
    const g = new THREE.BoxGeometry(w, h, d);
    const m = new THREE.Mesh(g, mat);
    m.castShadow = opts.cast !== false;
    m.receiveShadow = opts.recv !== false;
    if (opts.pos) m.position.set(opts.pos[0], opts.pos[1], opts.pos[2]);
    if (opts.edges !== false) addCadEdges(m, opts.threshold || 24, opts.edgeCol || 0x1e293b, opts.edgeOp ?? 0.24);
    return m;
  }

  function makeCyl(rt, rb, len, segs, mat, opts = {}) {
    const g = new THREE.CylinderGeometry(rt, rb, len, segs);
    const m = new THREE.Mesh(g, mat);
    m.castShadow = opts.cast !== false;
    m.receiveShadow = opts.recv !== false;
    if (opts.rot) m.rotation.set(opts.rot[0], opts.rot[1], opts.rot[2]);
    if (opts.pos) m.position.set(opts.pos[0], opts.pos[1], opts.pos[2]);
    if (opts.edges) addCadEdges(m, opts.threshold || 32, opts.edgeCol || 0x1e293b, opts.edgeOp ?? 0.2);
    return m;
  }

  function makeRoundedRectShape(w, h, r) {
    const hw = w / 2, hh = h / 2, rr = Math.min(r, hw, hh);
    const s = new THREE.Shape();
    s.moveTo(-hw + rr, -hh);
    s.lineTo(hw - rr, -hh);
    s.quadraticCurveTo(hw, -hh, hw, -hh + rr);
    s.lineTo(hw, hh - rr);
    s.quadraticCurveTo(hw, hh, hw - rr, hh);
    s.lineTo(-hw + rr, hh);
    s.quadraticCurveTo(-hw, hh, -hw, hh - rr);
    s.lineTo(-hw, -hh + rr);
    s.quadraticCurveTo(-hw, -hh, -hw + rr, -hh);
    return s;
  }

  function makeGearShape(teeth, ro, ri, rp, boreR, holes, keyway) {
    const shape = new THREE.Shape();
    const step = (Math.PI * 2) / teeth;
    const rw = step * 0.48;
    const tw = step * 0.22;
    const pw = step * 0.35;
    for (let i = 0; i < teeth; i++) {
      const a = i * step;
      const pts = [
        [ri, a - rw / 2],
        [rp, a - pw / 2],
        [ro, a - tw / 2],
        [ro, a + tw / 2],
        [rp, a + pw / 2],
        [ri, a + rw / 2]
      ];
      pts.forEach(([r, ang], idx) => {
        const x = r * Math.cos(ang), y = r * Math.sin(ang);
        if (i === 0 && idx === 0) shape.moveTo(x, y);
        else shape.lineTo(x, y);
      });
    }
    shape.closePath();

    // Central bore with optional keyway notch at +Y (clockwise winding for Shape hole)
    const bore = new THREE.Path();
    if (keyway) {
      const kw = boreR * 0.28;
      const kh = boreR * 0.26;
      const startAng = Math.asin(Math.min(0.95, kw / boreR));
      bore.absarc(0, 0, boreR, Math.PI / 2 - startAng, Math.PI / 2 + startAng - Math.PI * 2, true);
      bore.lineTo(-kw, boreR + kh);
      bore.lineTo(kw, boreR + kh);
      bore.closePath();
    } else {
      bore.absarc(0, 0, boreR, 0, Math.PI * 2, true);
    }
    shape.holes.push(bore);

    if (holes && holes.count > 0) {
      for (let i = 0; i < holes.count; i++) {
        const a = (i * Math.PI * 2) / holes.count;
        const hp = new THREE.Path();
        hp.absarc(holes.orbit * Math.cos(a), holes.orbit * Math.sin(a), holes.radius, 0, Math.PI * 2, true);
        shape.holes.push(hp);
      }
    }
    return shape;
  }

  /* ---------- Scene 1: Battery Cooling System ---------- */
  function buildBatteryScene(ctx) {
    const root = new THREE.Group();
    const { registerExplode, trackMat } = ctx;

    // Materials
    const creamMat = trackMat(new THREE.MeshStandardMaterial({
      color: 0xe6e1d3, roughness: 0.45, metalness: 0.08, transparent: true, opacity: 0.26, depthWrite: false
    }));
    const glassMat = trackMat(new THREE.MeshPhysicalMaterial({
      color: 0xdbeafe, roughness: 0.12, metalness: 0.02, transparent: true, opacity: 0.12, depthWrite: false
    }));
    const darkMetalMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x3b3d42, roughness: 0.42, metalness: 0.65 }));
    const frameMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x57534e, roughness: 0.55, metalness: 0.35 }));
    const copperMat = trackMat(new THREE.MeshStandardMaterial({ color: 0xd97746, roughness: 0.25, metalness: 0.88 }));
    const tubeMat = trackMat(new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.38, metalness: 0.35 }));
    const pumpBodyMat = trackMat(new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35, metalness: 0.22 }));
    const pumpCapMat = trackMat(new THREE.MeshStandardMaterial({
      color: 0xbae6fd, roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.42
    }));
    const impellerMat = trackMat(new THREE.MeshStandardMaterial({
      color: 0x0ea5e9, emissive: 0x0284c7, emissiveIntensity: 0.35, roughness: 0.25, metalness: 0.4
    }));
    const coldBlockMat = trackMat(new THREE.MeshStandardMaterial({
      color: 0x94a3b8, emissive: 0x000000, emissiveIntensity: 0.2, roughness: 0.28, metalness: 0.72
    }));
    const peltierMat = trackMat(new THREE.MeshStandardMaterial({
      color: 0xf8fafc, emissive: 0x0ea5e9, emissiveIntensity: 0.05, roughness: 0.35, metalness: 0.1
    }));
    const finMat = trackMat(new THREE.MeshStandardMaterial({
      color: 0x4b5563, emissive: 0x000000, emissiveIntensity: 0.2, roughness: 0.35, metalness: 0.78
    }));
    const capMat = trackMat(new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.3, metalness: 0.85 }));

    // 1. Base tray (stationary)
    const base = makeBox(6.4, 0.10, 3.2, creamMat, { pos: [0, 0.05, 0], edgeCol: 0x475569, edgeOp: 0.38 });
    root.add(base);

    // Enclosure walls group (cutaway controlled)
    const shellWalls = [creamMat];
    const backWall = makeBox(6.4, 2.08, 0.08, creamMat, { pos: [0, 1.14, -1.56], edgeCol: 0x475569, edgeOp: 0.36 });
    const leftWall = makeBox(0.08, 2.08, 3.04, creamMat, { pos: [-3.16, 1.14, 0], edgeCol: 0x475569, edgeOp: 0.36 });
    const rightWall = makeBox(0.08, 2.08, 3.04, creamMat, { pos: [3.16, 1.14, 0], edgeCol: 0x475569, edgeOp: 0.36 });
    // Bulkhead circular connector on rear +X wall
    const bulkhead = new THREE.Group();
    bulkhead.position.set(0.06, 0.11, 0);
    bulkhead.add(makeCyl(0.28, 0.28, 0.12, 24, darkMetalMat, { rot: [0, 0, Math.PI / 2] }));
    bulkhead.add(makeCyl(0.14, 0.14, 0.16, 16, copperMat, { rot: [0, 0, Math.PI / 2], pos: [0.03, 0, 0] }));
    rightWall.add(bulkhead);
    root.add(backWall, leftWall, rightWall);

    const topLid = makeBox(6.4, 0.08, 3.2, creamMat, { pos: [0, 2.22, 0], edgeCol: 0x475569, edgeOp: 0.42 });
    root.add(topLid);
    registerExplode(topLid, [0, 1.55, 0]);

    const frontWindow = makeBox(6.24, 2.04, 0.04, glassMat, { pos: [0, 1.12, 1.57], cast: false, edgeCol: 0x38bdf8, edgeOp: 0.45 });
    root.add(frontWindow);
    registerExplode(frontWindow, [0, 0, 1.75]);

    // 2. 12-Cell Battery Pack (6 columns x 2 rows)
    const packGroup = new THREE.Group();
    const holderL = makeBox(0.08, 1.52, 2.04, frameMat, { pos: [-2.02, 1.11, 0] });
    const holderR = makeBox(0.08, 1.52, 2.04, frameMat, { pos: [2.02, 1.11, 0] });
    const holderTop = makeBox(4.12, 0.07, 2.04, frameMat, { pos: [0, 1.85, 0] });
    packGroup.add(holderL, holderR, holderTop);

    const cells = [];
    const cellXs = [-1.60, -0.96, -0.32, 0.32, 0.96, 1.60];
    const cellYs = [0.78, 1.44];
    cellYs.forEach((cy, rIdx) => {
      cellXs.forEach((cx, cIdx) => {
        const cMat = trackMat(new THREE.MeshStandardMaterial({
          color: 0x38bdf8, emissive: 0x0ea5e9, emissiveIntensity: 0.18, roughness: 0.32, metalness: 0.45
        }));
        const cellMesh = makeCyl(0.245, 0.245, 1.88, 24, cMat, { pos: [cx, cy, 0], rot: [Math.PI / 2, 0, 0], edges: true, edgeOp: 0.14 });
        const capF = makeCyl(0.14, 0.14, 0.04, 16, capMat, { pos: [cx, cy, 0.95], rot: [Math.PI / 2, 0, 0] });
        const capB = makeCyl(0.14, 0.14, 0.04, 16, capMat, { pos: [cx, cy, -0.95], rot: [Math.PI / 2, 0, 0] });
        packGroup.add(cellMesh, capF, capB);
        // Center cells have higher heat factor for realistic FEA gradient
        const heatFactor = 1.0 - Math.abs(cx) / 2.6 + (rIdx === 1 ? 0.08 : 0);
        cells.push({ mesh: cellMesh, mat: cMat, heatFactor, col: cIdx, row: rIdx });
      });
    });
    root.add(packGroup);

    // 3. 3x3 Parallel 6 mm Copper Cold Plate (9 channels) + Manifolds
    const pipeTiers = [1.76, 1.11, 0.46];
    const pipeZs = [-0.62, 0, 0.62];
    const topPipesGroup = new THREE.Group();
    const midPipesGroup = new THREE.Group();
    const botPipesGroup = new THREE.Group();
    const tierGroups = [topPipesGroup, midPipesGroup, botPipesGroup];

    pipeTiers.forEach((py, tIdx) => {
      const grp = tierGroups[tIdx];
      pipeZs.forEach(pz => {
        const pipe = makeCyl(0.045, 0.045, 4.52, 16, copperMat, {
          pos: [0, py, pz], rot: [0, 0, Math.PI / 2]
        });
        const colL = makeCyl(0.068, 0.068, 0.18, 14, tubeMat, { pos: [-2.18, py, pz], rot: [0, 0, Math.PI / 2] });
        const colR = makeCyl(0.068, 0.068, 0.18, 14, tubeMat, { pos: [2.18, py, pz], rot: [0, 0, Math.PI / 2] });
        grp.add(pipe, colL, colR);
      });
      // Cross headers at left & right ends
      grp.add(makeCyl(0.055, 0.055, 1.36, 14, tubeMat, { pos: [-2.35, py, 0], rot: [Math.PI / 2, 0, 0] }));
      grp.add(makeCyl(0.055, 0.055, 1.36, 14, tubeMat, { pos: [2.35, py, 0], rot: [Math.PI / 2, 0, 0] }));
      root.add(grp);
    });
    registerExplode(topPipesGroup, [0, 0.48, 0]);
    registerExplode(botPipesGroup, [0, -0.32, 0]);

    // Plumbing loops connecting manifolds, pump & cold block
    const plumbingGroup = new THREE.Group();
    const addTube = (pts, r, mat) => {
      const curve = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(p[0], p[1], p[2])), false, 'catmullrom', 0.22);
      const geo = new THREE.TubeGeometry(curve, 36, r, 12, false);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      plumbingGroup.add(mesh);
      return curve;
    };

    // Cold block -> bottom front line -> pump inlet
    const curveToPump = addTube([
      [-2.78, 0.48, 0.56],
      [-2.50, 0.36, 1.15],
      [-0.60, 0.36, 1.24],
      [0.52, 0.62, 1.24]
    ], 0.05, tubeMat);

    // Pump outlet -> top right manifold
    const curvePumpOut = addTube([
      [1.02, 0.88, 1.24],
      [1.02, 1.68, 1.24],
      [2.35, 1.76, 1.05],
      [2.35, 1.76, 0.62]
    ], 0.05, tubeMat);

    // Right vertical drop header linking tiers
    addTube([[2.35, 1.76, -0.62], [2.56, 1.44, -0.62], [2.56, 1.11, -0.62], [2.35, 1.11, -0.62]], 0.048, tubeMat);
    addTube([[2.35, 1.11, 0.62], [2.56, 0.78, 0.62], [2.56, 0.46, 0.62], [2.35, 0.46, 0.62]], 0.048, tubeMat);

    // Left return manifold -> Cold block
    const curveToCold = addTube([
      [-2.35, 1.76, 0.0],
      [-2.58, 1.76, 0.0],
      [-2.78, 1.62, 0.0]
    ], 0.05, tubeMat);
    addTube([[-2.35, 1.11, 0.0], [-2.58, 1.11, 0.0], [-2.78, 1.11, 0.0]], 0.05, tubeMat);
    addTube([[-2.35, 0.46, 0.0], [-2.58, 0.46, 0.0], [-2.78, 0.62, 0.0]], 0.05, tubeMat);

    root.add(plumbingGroup);

    // 4. Inline Cylindrical Liquid Pump (+Z front interior)
    const pumpGroup = new THREE.Group();
    pumpGroup.position.set(1.12, 0.62, 1.24);
    const pumpBody = makeCyl(0.25, 0.25, 0.96, 24, pumpBodyMat, { rot: [0, 0, Math.PI / 2], pos: [0.12, 0, 0], edges: true });
    const pumpInlet = makeCyl(0.25, 0.25, 0.26, 24, pumpCapMat, { rot: [0, 0, Math.PI / 2], pos: [-0.46, 0, 0] });
    const pumpNozzle = makeCyl(0.065, 0.065, 0.28, 14, pumpBodyMat, { pos: [-0.10, 0.28, 0] });
    const pumpMount = makeBox(0.74, 0.22, 0.34, frameMat, { pos: [0.12, -0.36, 0] });
    const impellerGroup = new THREE.Group();
    impellerGroup.position.set(-0.46, 0, 0);
    for (let i = 0; i < 4; i++) {
      const blade = makeBox(0.04, 0.32, 0.08, impellerMat, { cast: false, edges: false });
      blade.rotation.x = (i * Math.PI) / 4;
      impellerGroup.add(blade);
    }
    impellerGroup.add(makeCyl(0.06, 0.06, 0.14, 12, impellerMat, { rot: [0, 0, Math.PI / 2], cast: false }));
    pumpGroup.add(pumpBody, pumpInlet, pumpNozzle, pumpMount, impellerGroup);
    root.add(pumpGroup);
    registerExplode(pumpGroup, [0, 0, 1.25]);

    // 5. Peltier Cold Block + TEC + Finned Heatsink (-X end)
    const heatsinkGroup = new THREE.Group();
    const coldBlock = makeBox(0.32, 1.38, 1.56, coldBlockMat, { pos: [-2.92, 1.10, 0], edgeCol: 0x0f172a });
    const peltierWafer = makeBox(0.08, 1.08, 1.08, peltierMat, { pos: [-3.12, 1.10, 0] });
    const hsBase = makeBox(0.12, 1.38, 1.66, finMat, { pos: [-3.28, 1.10, 0] });
    heatsinkGroup.add(coldBlock, peltierWafer, hsBase);
    for (let i = 0; i < 11; i++) {
      const fz = -0.75 + i * 0.15;
      heatsinkGroup.add(makeBox(0.54, 1.34, 0.04, finMat, { pos: [-3.61, 1.10, fz], edgeOp: 0.18 }));
    }
    root.add(heatsinkGroup);
    registerExplode(heatsinkGroup, [-1.25, 0, 0]);

    // 6. Animated Coolant Flow Beads along full closed loops
    const coolantPaths = pipeZs.map((pz, idx) => new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.78, 1.62, 0),
      new THREE.Vector3(-2.35, 1.76, pz),
      new THREE.Vector3(0.0, 1.76, pz),
      new THREE.Vector3(2.35, 1.76, pz),
      new THREE.Vector3(2.54, 1.11, pz),
      new THREE.Vector3(2.35, 0.46, pz),
      new THREE.Vector3(0.0, 0.46, pz),
      new THREE.Vector3(-2.35, 0.46, pz),
      new THREE.Vector3(-2.50, 0.36, 1.15),
      new THREE.Vector3(0.55, 0.62, 1.24),
      new THREE.Vector3(1.02, 1.68, 1.24),
      new THREE.Vector3(-2.78, 1.62, 0)
    ], true, 'catmullrom', 0.25));

    const beads = [];
    const beadGeo = new THREE.SphereGeometry(0.068, 10, 10);
    const beadCool = new THREE.Color('#38bdf8');
    const beadWarm = new THREE.Color('#f97316');
    coolantPaths.forEach((curve, pIdx) => {
      const count = 20;
      for (let i = 0; i < count; i++) {
        const bMat = trackMat(new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
        bMat._noWire = true;
        const m = new THREE.Mesh(beadGeo, bMat);
        root.add(m);
        beads.push({ mesh: m, mat: bMat, curve, offset: (i / count + pIdx * 0.03) % 1 });
      }
    });

    // 7. Heat Dissipation Plume Particles above Heatsink
    const plumeParticles = [];
    const plumeGeo = new THREE.SphereGeometry(0.055, 8, 8);
    for (let i = 0; i < 18; i++) {
      const pMat = trackMat(new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.0 }));
      pMat._noWire = true;
      const pm = new THREE.Mesh(plumeGeo, pMat);
      heatsinkGroup.add(pm);
      plumeParticles.push({
        mesh: pm,
        mat: pMat,
        phase: Math.random(),
        x0: -3.45 - Math.random() * 0.42,
        z0: (Math.random() - 0.5) * 1.4
      });
    }

    let flowPhase = 0;
    let pulseT = 0;

    return {
      root,
      applyOptions(opts) {
        const cut = opts.cutaway !== false;
        creamMat.opacity = cut ? 0.18 : 0.94;
        creamMat.depthWrite = !cut;
        glassMat.opacity = cut ? 0.09 : 0.24;
        shellWalls.forEach(m => { m.needsUpdate = true; });
      },
      update(dt, state, opts) {
        const pumpRpm = state.pump ?? 1800;
        const zone = state.zone || 'low';
        const temp = state.temp ?? 34;
        const peltierOn = !!state.r2;
        const overCurrent = zone === 'over';
        pulseT += dt * 4.5;

        // Impeller rotation
        if (pumpRpm > 0) {
          const radPerSec = (pumpRpm / 60) * 0.38;
          impellerGroup.rotation.x += radPerSec * dt * 6.0;
          flowPhase = (flowPhase + dt * (zone === 'high' ? 0.34 : 0.20)) % 1;
        }

        // Beads along loops
        const showBeads = pumpRpm > 0 && !overCurrent;
        beads.forEach(b => {
          b.mesh.visible = showBeads;
          if (!showBeads) return;
          const u = (b.offset + flowPhase) % 1;
          b.curve.getPointAt(u, b.mesh.position);
          // Warm up as coolant travels across cells (u ~ 0.15 -> 0.65)
          const heatRatio = Math.max(0, Math.min(1, Math.sin(u * Math.PI * 1.2)));
          b.mat.color.copy(beadCool).lerp(beadWarm, peltierOn ? heatRatio * 0.85 : heatRatio * 0.6);
        });

        // Battery cells thermal / state color
        const isThermal = !!opts.thermal;
        const baseNormTemp = Math.max(0.08, Math.min(1, (temp - 25) / 32));
        cells.forEach(c => {
          if (overCurrent) {
            const blink = 0.55 + 0.45 * Math.sin(pulseT * 1.6);
            c.mat.color.setHex(0xef4444);
            c.mat.emissive.setHex(0xdc2626);
            c.mat.emissiveIntensity = 0.25 + blink * 0.55;
          } else if (isThermal) {
            const tCell = Math.max(0, Math.min(1, baseNormTemp * (0.68 + c.heatFactor * 0.36)));
            thermalColor(tCell, c.mat.color);
            c.mat.emissive.copy(c.mat.color);
            c.mat.emissiveIntensity = 0.38;
          } else {
            const cellHex = zone === 'idle' ? 0x38bdf8 : zone === 'low' ? 0xf59e0b : 0xf97316;
            c.mat.color.setHex(cellHex);
            c.mat.emissive.setHex(cellHex);
            c.mat.emissiveIntensity = 0.14;
          }
        });

        // Peltier + Cold Block + Heatsink thermal state
        if (peltierOn && !overCurrent) {
          coldBlockMat.color.setHex(isThermal ? 0x0284c7 : 0x7dd3fc);
          coldBlockMat.emissive.setHex(0x0ea5e9);
          coldBlockMat.emissiveIntensity = 0.36;
          peltierMat.emissive.setHex(0x38bdf8);
          peltierMat.emissiveIntensity = 0.45;
          finMat.color.setHex(isThermal ? 0xf97316 : 0x6b7280);
          finMat.emissive.setHex(0xea580c);
          finMat.emissiveIntensity = isThermal ? 0.52 : 0.24;
        } else {
          coldBlockMat.color.setHex(0x94a3b8);
          coldBlockMat.emissiveIntensity = 0;
          peltierMat.emissiveIntensity = 0.04;
          finMat.color.setHex(0x4b5563);
          finMat.emissiveIntensity = 0;
        }

        // Heat plume rising from heatsink fins
        const plumeStrength = peltierOn ? 1.0 : (pumpRpm > 0 ? 0.35 : 0);
        plumeParticles.forEach(p => {
          if (plumeStrength <= 0 || overCurrent) {
            p.mesh.visible = false;
            return;
          }
          p.mesh.visible = true;
          p.phase = (p.phase + dt * (peltierOn ? 0.72 : 0.36)) % 1;
          p.mesh.position.set(
            p.x0 + Math.sin(p.phase * 6 + p.z0) * 0.06,
            1.80 + p.phase * 1.15,
            p.z0
          );
          p.mesh.scale.setScalar(0.65 + p.phase * 0.65);
          p.mat.color.setHex(peltierOn ? 0xf97316 : 0xfbbf24);
          p.mat.opacity = Math.sin(p.phase * Math.PI) * 0.55 * plumeStrength;
        });
      }
    };
  }

  /* ---------- Scene 2: YOLO Distance Meter ---------- */
  function buildYoloScene(ctx) {
    const root = new THREE.Group();
    const { registerExplode, trackMat, trackTex } = ctx;

    const encGroup = new THREE.Group();
    encGroup.position.set(-1.35, 0, 0);
    root.add(encGroup);

    // Materials
    const housingMat = trackMat(new THREE.MeshStandardMaterial({
      color: 0xeae5d8, roughness: 0.45, metalness: 0.06, transparent: true, opacity: 1.0
    }));
    const darkPlasticMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x1e2024, roughness: 0.42, metalness: 0.15 }));
    const rubberMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.8, metalness: 0.05 }));
    const brassMat = trackMat(new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.25, metalness: 0.88 }));
    const battMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x44403c, roughness: 0.55, metalness: 0.18 }));
    const buckPcbMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x2541b2, roughness: 0.42, metalness: 0.22 }));
    const mcuPcbMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x171717, roughness: 0.45, metalness: 0.25 }));
    const metalMat = trackMat(new THREE.MeshStandardMaterial({ color: 0xd1d5db, roughness: 0.24, metalness: 0.85 }));
    const lensGlassMat = trackMat(new THREE.MeshPhysicalMaterial({
      color: 0x1e1b4b, emissive: 0x312e81, emissiveIntensity: 0.35, roughness: 0.08, metalness: 0.25
    }));

    // 1. Bottom rubber feet (y = 0 -> 0.06)
    const feetCoords = [[-1.25, -1.04], [1.25, -1.04], [-1.25, 1.04], [1.25, 1.04], [0, 0]];
    feetCoords.forEach(([fx, fz]) => {
      encGroup.add(makeCyl(0.16, 0.17, 0.06, 18, rubberMat, { pos: [fx, 0.03, fz] }));
    });

    // 2. Lower Enclosure Shell (hollow tray with walls so cutaway/explode looks genuine)
    const trayGroup = new THREE.Group();
    const W = 3.2, D = 2.75, H = 1.12, wall = 0.08;
    // Floor
    trayGroup.add(makeBox(W, wall, D, housingMat, { pos: [0, 0.10, 0], edgeCol: 0x64748b }));
    // Front (+Z), Back (-Z), Left (-X), Right (+X) walls
    trayGroup.add(makeBox(W, H, wall, housingMat, { pos: [0, 0.66, D / 2 - wall / 2], edgeCol: 0x64748b }));
    trayGroup.add(makeBox(W, H, wall, housingMat, { pos: [0, 0.66, -D / 2 + wall / 2], edgeCol: 0x64748b }));
    trayGroup.add(makeBox(wall, H, D - wall * 2, housingMat, { pos: [-W / 2 + wall / 2, 0.66, 0], edgeCol: 0x64748b }));
    trayGroup.add(makeBox(wall, H, D - wall * 2, housingMat, { pos: [W / 2 - wall / 2, 0.66, 0], edgeCol: 0x64748b }));

    // Front (+Z) features: circular grille, slide switch, USB-C port
    const grilleGroup = new THREE.Group();
    grilleGroup.position.set(-0.84, 0.68, D / 2 + 0.01);
    grilleGroup.add(makeCyl(0.46, 0.46, 0.025, 28, housingMat, { rot: [Math.PI / 2, 0, 0], edges: true, edgeCol: 0x475569 }));
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI * 2) / 10;
      grilleGroup.add(makeCyl(0.036, 0.036, 0.032, 10, darkPlasticMat, {
        pos: [Math.cos(a) * 0.21, Math.sin(a) * 0.21, 0.005], rot: [Math.PI / 2, 0, 0], cast: false
      }));
    }
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2 + Math.PI / 4;
      const slot = makeBox(0.22, 0.045, 0.03, darkPlasticMat, {
        pos: [Math.cos(a) * 0.35, Math.sin(a) * 0.35, 0.005], cast: false
      });
      slot.rotation.z = a + Math.PI / 2;
      grilleGroup.add(slot);
    }
    trayGroup.add(grilleGroup);

    // Slide switch + bezel
    trayGroup.add(makeBox(0.44, 0.20, 0.03, darkPlasticMat, { pos: [0.48, 0.94, D / 2 + 0.005] }));
    trayGroup.add(makeBox(0.18, 0.15, 0.14, darkPlasticMat, { pos: [0.54, 0.94, D / 2 + 0.07] }));

    // USB-C port bezel
    const usbcShape = makeRoundedRectShape(0.44, 0.16, 0.075);
    const usbcGeo = new THREE.ExtrudeGeometry(usbcShape, { depth: 0.04, bevelEnabled: false });
    const usbcBezel = new THREE.Mesh(usbcGeo, darkPlasticMat);
    usbcBezel.position.set(0.84, 0.36, D / 2 - 0.01);
    trayGroup.add(usbcBezel);
    trayGroup.add(makeBox(0.26, 0.035, 0.06, metalMat, { pos: [0.84, 0.36, D / 2 + 0.01], edges: false }));

    // Right (+X) wall: Camera lens bezel & optical glass
    const lensGroup = new THREE.Group();
    lensGroup.position.set(W / 2 + 0.02, 0.68, 0);
    lensGroup.add(makeCyl(0.32, 0.34, 0.14, 28, darkPlasticMat, { rot: [0, 0, Math.PI / 2] }));
    lensGroup.add(makeCyl(0.21, 0.21, 0.17, 24, metalMat, { rot: [0, 0, Math.PI / 2], pos: [0.01, 0, 0] }));
    lensGroup.add(makeCyl(0.16, 0.16, 0.19, 24, lensGlassMat, { rot: [0, 0, Math.PI / 2], pos: [0.02, 0, 0] }));
    trayGroup.add(lensGroup);

    // Left (-X) wall: Recessed 0.91" OLED Screen with Dynamic CanvasTexture
    const oledCanvas = document.createElement('canvas');
    oledCanvas.width = 256;
    oledCanvas.height = 128;
    const oledCtx = oledCanvas.getContext('2d');
    const oledTex = trackTex(new THREE.CanvasTexture(oledCanvas));
    oledTex.encoding = THREE.sRGBEncoding;
    const oledScreenMat = trackMat(new THREE.MeshBasicMaterial({ map: oledTex }));
    oledScreenMat._noWire = true;

    const oledBezel = makeBox(0.06, 0.56, 1.38, darkPlasticMat, { pos: [-W / 2 - 0.005, 0.68, 0] });
    const oledScreen = new THREE.Mesh(new THREE.PlaneGeometry(1.18, 0.44), oledScreenMat);
    oledScreen.rotation.y = -Math.PI / 2;
    oledScreen.position.set(-W / 2 - 0.038, 0.68, 0);
    trayGroup.add(oledBezel, oledScreen);

    function drawOled(dist, bandLabel, accentHex) {
      oledCtx.fillStyle = '#070b18';
      oledCtx.fillRect(0, 0, 256, 128);
      oledCtx.strokeStyle = accentHex;
      oledCtx.lineWidth = 3;
      oledCtx.strokeRect(5, 5, 246, 118);

      oledCtx.fillStyle = '#94a3b8';
      oledCtx.font = 'bold 16px Inter, sans-serif';
      oledCtx.fillText('YOLO VISION · 0.91"', 16, 28);

      oledCtx.fillStyle = '#ffffff';
      oledCtx.font = 'bold 44px Inter, sans-serif';
      oledCtx.fillText(`${dist.toFixed(2)} m`, 16, 82);

      oledCtx.fillStyle = accentHex;
      oledCtx.font = 'bold 17px Inter, sans-serif';
      oledCtx.fillText(bandLabel, 16, 109);

      // Mini target indicator bar
      const pct = Math.max(0.08, Math.min(1, 1 - (dist - 0.4) / 3.6));
      oledCtx.fillStyle = 'rgba(255,255,255,0.14)';
      oledCtx.fillRect(184, 42, 52, 64);
      oledCtx.strokeStyle = accentHex;
      oledCtx.strokeRect(184 + (1 - pct) * 16, 42 + (1 - pct) * 18, 20 + pct * 32, 24 + pct * 38);
      oledTex.needsUpdate = true;
    }
    drawOled(1.4, 'MID RANGE', '#6366f1');

    // 4 Corner Brass Threaded Bosses inside tray
    [[-1.36, -1.14], [1.36, -1.14], [-1.36, 1.14], [1.36, 1.14]].forEach(([bx, bz]) => {
      trayGroup.add(makeCyl(0.09, 0.09, 1.06, 14, brassMat, { pos: [bx, 0.67, bz] }));
    });
    encGroup.add(trayGroup);

    // 3. Top Cover Lid + 4 Socket-Head Hex Screws
    const lidGroup = new THREE.Group();
    lidGroup.add(makeBox(W, 0.16, D, housingMat, { pos: [0, 1.30, 0], edgeCol: 0x64748b }));
    encGroup.add(lidGroup);
    registerExplode(lidGroup, [0, 1.35, 0]);

    const screwsGroup = new THREE.Group();
    [[-1.36, -1.14], [1.36, -1.14], [-1.36, 1.14], [1.36, 1.14]].forEach(([sx, sz]) => {
      screwsGroup.add(makeCyl(0.11, 0.11, 0.07, 16, darkPlasticMat, { pos: [sx, 1.40, sz] }));
      screwsGroup.add(makeCyl(0.055, 0.055, 0.18, 6, darkPlasticMat, { pos: [sx, 1.32, sz] }));
    });
    encGroup.add(screwsGroup);
    registerExplode(screwsGroup, [0, 2.05, 0]);

    // 4. Internal Electronics Packaging (faithful to yolo_internal.jpg)
    const internalsGroup = new THREE.Group();
    // Li-Po battery pack along rear wall (-Z)
    const batGroup = new THREE.Group();
    batGroup.add(makeBox(1.44, 0.68, 0.94, battMat, { pos: [0.05, 0.50, -0.74] }));
    internalsGroup.add(batGroup);
    registerExplode(batGroup, [0, 0.62, -0.35]);

    // Blue Buck / Power Converter PCB
    const buckGroup = new THREE.Group();
    buckGroup.add(makeBox(1.56, 0.07, 0.72, buckPcbMat, { pos: [-0.24, 0.24, 0.18] }));
    buckGroup.add(makeCyl(0.17, 0.17, 0.22, 16, darkPlasticMat, { pos: [-0.54, 0.38, 0.20] }));
    buckGroup.add(makeBox(0.26, 0.24, 0.26, trackMat(new THREE.MeshStandardMaterial({ color: 0x2563eb })), { pos: [0.18, 0.39, 0.12] }));
    buckGroup.add(makeCyl(0.04, 0.04, 0.05, 10, brassMat, { pos: [0.24, 0.52, 0.06] }));
    internalsGroup.add(buckGroup);
    registerExplode(buckGroup, [0, 0.42, 0]);

    // Black XIAO/ESP32 MCU Board (+X, +Z corner aligned with USB-C)
    const mcuGroup = new THREE.Group();
    mcuGroup.add(makeBox(0.68, 0.07, 0.82, mcuPcbMat, { pos: [0.84, 0.26, 0.58] }));
    mcuGroup.add(makeBox(0.46, 0.12, 0.48, metalMat, { pos: [0.84, 0.34, 0.52] }));
    mcuGroup.add(makeBox(0.28, 0.12, 0.24, metalMat, { pos: [0.84, 0.34, 0.92] }));
    for (let i = 0; i < 6; i++) {
      const pz = 0.28 + i * 0.12;
      mcuGroup.add(makeCyl(0.03, 0.03, 0.09, 8, brassMat, { pos: [0.54, 0.27, pz], cast: false }));
      mcuGroup.add(makeCyl(0.03, 0.03, 0.09, 8, brassMat, { pos: [1.14, 0.27, pz], cast: false }));
    }
    internalsGroup.add(mcuGroup);
    registerExplode(mcuGroup, [0.25, 0.52, 0.2]);

    // Camera Module + L-bracket inside right wall (+X)
    const camModGroup = new THREE.Group();
    camModGroup.add(makeBox(0.07, 0.54, 0.72, mcuPcbMat, { pos: [1.34, 0.68, 0] }));
    camModGroup.add(makeCyl(0.20, 0.20, 0.22, 18, darkPlasticMat, { pos: [1.46, 0.68, 0], rot: [0, 0, Math.PI / 2] }));
    camModGroup.add(makeBox(0.28, 0.62, 0.06, metalMat, { pos: [1.20, 0.68, -0.34] }));
    internalsGroup.add(camModGroup);
    registerExplode(camModGroup, [0.55, 0.25, 0]);

    // OLED Internal PCB behind left wall (-X)
    const oledInt = makeBox(0.06, 0.56, 1.38, buckPcbMat, { pos: [-1.42, 0.68, 0] });
    internalsGroup.add(oledInt);
    registerExplode(oledInt, [-0.55, 0.25, 0]);

    encGroup.add(internalsGroup);

    // 5. Optical Distance Rail, Moving 3D Target, FOV Cone & YOLO Bounding Box
    const trackGroup = new THREE.Group();
    const railBase = makeBox(4.3, 0.05, 0.54, darkPlasticMat, { pos: [2.65, 0.025, 0], edgeCol: 0x6366f1, edgeOp: 0.35 });
    trackGroup.add(railBase);
    for (let i = 0; i <= 6; i++) {
      const rx = 0.75 + i * 0.62;
      trackGroup.add(makeBox(0.025, 0.06, 0.60, metalMat, { pos: [rx, 0.03, 0], cast: false, edges: false }));
    }
    root.add(trackGroup);

    // Target Object sliding along +X rail
    const targetGroup = new THREE.Group();
    targetGroup.position.set(2.0, 0, 0);
    const tSlider = makeBox(0.56, 0.10, 0.64, darkPlasticMat, { pos: [0, 0.08, 0] });
    const tStem = makeCyl(0.08, 0.11, 0.34, 14, metalMat, { pos: [0, 0.28, 0] });
    const tCube = makeBox(0.62, 0.74, 0.62, trackMat(new THREE.MeshStandardMaterial({
      color: 0x6366f1, roughness: 0.3, metalness: 0.38
    })), { pos: [0, 0.78, 0], edgeCol: 0xffffff, edgeOp: 0.3 });
    targetGroup.add(tSlider, tStem, tCube);

    // 3D YOLO Corner-Bracket Bounding Box around target cube
    const bboxMat = trackMat(new THREE.MeshBasicMaterial({ color: 0x6366f1 }));
    bboxMat._noWire = true;
    const bboxGroup = new THREE.Group();
    bboxGroup.position.set(0, 0.78, 0);
    const bw = 0.44, bh = 0.49, bd = 0.44, bl = 0.16, bt = 0.026;
    [[-1, -1, -1], [1, -1, -1], [-1, 1, -1], [1, 1, -1], [-1, -1, 1], [1, -1, 1], [-1, 1, 1], [1, 1, 1]].forEach(([sx, sy, sz]) => {
      const cx = sx * bw, cy = sy * bh, cz = sz * bd;
      const barX = new THREE.Mesh(new THREE.BoxGeometry(bl, bt, bt), bboxMat);
      barX.position.set(cx - sx * bl / 2, cy, cz);
      const barY = new THREE.Mesh(new THREE.BoxGeometry(bt, bl, bt), bboxMat);
      barY.position.set(cx, cy - sy * bl / 2, cz);
      const barZ = new THREE.Mesh(new THREE.BoxGeometry(bt, bt, bl), bboxMat);
      barZ.position.set(cx, cy, cz - sz * bl / 2);
      bboxGroup.add(barX, barY, barZ);
    });
    targetGroup.add(bboxGroup);
    root.add(targetGroup);

    // Translucent Camera FOV Frustum Cone
    const fovGeo = new THREE.ConeGeometry(0.62, 1.0, 4, 1, true);
    fovGeo.rotateZ(Math.PI / 2);
    fovGeo.rotateX(Math.PI / 4);
    const fovMat = trackMat(new THREE.MeshBasicMaterial({
      color: 0x6366f1, transparent: true, opacity: 0.11, side: THREE.DoubleSide, depthWrite: false
    }));
    fovMat._noWire = true;
    const fovCone = new THREE.Mesh(fovGeo, fovMat);
    root.add(fovCone);

    let lastDrawnDist = -1;

    return {
      root,
      applyOptions(opts) {
        const cut = !!opts.cutaway;
        housingMat.opacity = cut ? 0.24 : 1.0;
        housingMat.depthWrite = !cut;
        housingMat.needsUpdate = true;
      },
      update(dt, state) {
        const dist = state.dist ?? 1.4;
        const norm = Math.max(0, Math.min(1, (dist - 0.4) / 3.6));
        const tx = 0.90 + norm * 3.55; // maps 0.4m -> 4.0m along rail
        targetGroup.position.x += (tx - targetGroup.position.x) * Math.min(1, dt * 12);

        const colHex = dist < 1.0 ? 0xef4444 : dist <= 2.5 ? 0x6366f1 : 0xf59e0b;
        const colStr = dist < 1.0 ? '#ef4444' : dist <= 2.5 ? '#6366f1' : '#f59e0b';
        const bandLabel = dist < 1.0 ? 'CLOSE ALERT' : dist <= 2.5 ? 'MID RANGE' : 'FAR RANGE';

        bboxMat.color.setHex(colHex);
        fovMat.color.setHex(colHex);
        tCube.material.color.setHex(colHex);
        bboxGroup.rotation.y = Math.sin(performance.now() * 0.002) * 0.04;

        // Update cone connecting lens (x = 0.27, y = 0.68) to target center (tx, 0.72)
        const lensX = -1.35 + W / 2 + 0.14;
        const span = Math.max(0.4, targetGroup.position.x - lensX);
        fovCone.position.set(lensX + span / 2, 0.72, 0);
        const coneR = 0.35 + norm * 0.42;
        fovCone.scale.set(span, coneR, coneR);

        if (Math.abs(dist - lastDrawnDist) > 0.015) {
          lastDrawnDist = dist;
          drawOled(dist, bandLabel, colStr);
        }
      }
    };
  }

  /* ---------- Scene 3: Current-Window Relay Controller ---------- */
  function buildRelayScene(ctx) {
    const root = new THREE.Group();
    const { registerExplode, trackMat } = ctx;

    // Materials
    const boardMat = trackMat(new THREE.MeshStandardMaterial({
      color: 0xe2e8f0, roughness: 0.25, metalness: 0.12, transparent: true, opacity: 0.58
    }));
    const brassMat = trackMat(new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.25, metalness: 0.85 }));
    const pcbBlueMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.4, metalness: 0.2 }));
    const pcbTealMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.4, metalness: 0.22 }));
    const darkMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.25 }));
    const metalMat = trackMat(new THREE.MeshStandardMaterial({ color: 0xd1d5db, roughness: 0.25, metalness: 0.85 }));
    const greenTermMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.45, metalness: 0.1 }));
    const relayCapMat = trackMat(new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8, roughness: 0.15, metalness: 0.05, transparent: true, opacity: 0.36, depthWrite: false
    }));
    const copperCoilMat = trackMat(new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.28, metalness: 0.86 }));

    // 1. Acrylic Bench Baseplate + 4 Standoffs
    const bench = makeBox(7.8, 0.12, 4.5, boardMat, { pos: [0, 0.24, 0], edgeCol: 0x64748b });
    root.add(bench);
    [[-3.6, -2.0], [3.6, -2.0], [-3.6, 2.0], [3.6, 2.0]].forEach(([sx, sz]) => {
      root.add(makeCyl(0.10, 0.10, 0.20, 12, brassMat, { pos: [sx, 0.10, sz] }));
    });

    // 2. 12V Battery Pack (Back-Left)
    const batGroup = new THREE.Group();
    batGroup.position.set(-2.65, 0.30, -1.15);
    const batBodyMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.48, metalness: 0.2 }));
    batGroup.add(makeBox(1.55, 1.05, 1.05, batBodyMat, { pos: [0, 0.525, 0] }));
    batGroup.add(makeBox(1.40, 0.24, 0.04, trackMat(new THREE.MeshStandardMaterial({
      color: 0x10b981, emissive: 0x059669, emissiveIntensity: 0.25
    })), { pos: [0, 0.62, 0.53] }));
    batGroup.add(makeCyl(0.09, 0.09, 0.18, 14, trackMat(new THREE.MeshStandardMaterial({ color: 0xef4444 })), { pos: [-0.45, 1.12, 0.28] }));
    batGroup.add(makeCyl(0.09, 0.09, 0.18, 14, darkMat, { pos: [0.45, 1.12, 0.28] }));
    root.add(batGroup);
    registerExplode(batGroup, [-0.35, 0.65, -0.35]);

    // 3. ACS712-30A Current Sensor (Front-Left)
    const acsGroup = new THREE.Group();
    acsGroup.position.set(-2.55, 0.34, 1.05);
    acsGroup.add(makeBox(1.30, 0.08, 0.92, pcbBlueMat, { pos: [0, 0.04, 0] }));
    acsGroup.add(makeBox(0.56, 0.28, 0.42, greenTermMat, { pos: [-0.28, 0.22, -0.18] }));
    acsGroup.add(makeBox(0.24, 0.10, 0.22, darkMat, { pos: [0.16, 0.13, 0] }));
    for (let i = 0; i < 3; i++) {
      acsGroup.add(makeCyl(0.025, 0.025, 0.20, 8, brassMat, { pos: [0.54, 0.12, -0.18 + i * 0.18] }));
    }
    const faultGlowMat = trackMat(new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0 }));
    faultGlowMat._noWire = true;
    const faultRing = new THREE.Mesh(new THREE.TorusGeometry(0.65, 0.04, 10, 32), faultGlowMat);
    faultRing.rotation.x = Math.PI / 2;
    faultRing.position.set(0, 0.22, 0);
    acsGroup.add(faultRing);
    root.add(acsGroup);
    registerExplode(acsGroup, [-0.35, 0.95, 0.35]);

    // 4. Arduino Nano Controller (Center)
    const nanoGroup = new THREE.Group();
    nanoGroup.position.set(-0.25, 0.34, 0.08);
    nanoGroup.add(makeBox(1.98, 0.08, 0.86, pcbTealMat, { pos: [0, 0.04, 0] }));
    nanoGroup.add(makeBox(0.36, 0.16, 0.38, metalMat, { pos: [-0.88, 0.14, 0] }));
    const mcuChip = makeBox(0.34, 0.08, 0.34, darkMat, { pos: [0.05, 0.12, 0] });
    mcuChip.rotation.y = Math.PI / 4;
    nanoGroup.add(mcuChip);
    for (let i = 0; i < 12; i++) {
      const px = -0.68 + i * 0.13;
      nanoGroup.add(makeCyl(0.022, 0.022, 0.18, 6, brassMat, { pos: [px, 0.10, -0.35], cast: false }));
      nanoGroup.add(makeCyl(0.022, 0.022, 0.18, 6, brassMat, { pos: [px, 0.10, 0.35], cast: false }));
    }
    const nanoAdcLedMat = trackMat(new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
    nanoAdcLedMat._noWire = true;
    const nanoAdcLed = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 10), nanoAdcLedMat);
    nanoAdcLed.position.set(0.54, 0.13, 0.16);
    nanoGroup.add(nanoAdcLed);

    // 500ms Debounce Halo Ring above Arduino
    const dbRingMat = trackMat(new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0 }));
    dbRingMat._noWire = true;
    const dbRing = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.045, 10, 32, Math.PI * 1.4), dbRingMat);
    dbRing.rotation.x = Math.PI / 2;
    dbRing.position.set(0, 0.42, 0);
    nanoGroup.add(dbRing);
    root.add(nanoGroup);
    registerExplode(nanoGroup, [0, 1.25, 0]);

    // 5. 2-Channel Relay Module (Center-Right) with Pivoting 3D Armatures
    const relayMod = new THREE.Group();
    relayMod.position.set(1.65, 0.34, 0.08);
    relayMod.add(makeBox(1.52, 0.08, 2.15, pcbBlueMat, { pos: [0, 0.04, 0] }));
    relayMod.add(makeBox(0.32, 0.24, 0.54, greenTermMat, { pos: [0.58, 0.18, -0.50] }));
    relayMod.add(makeBox(0.32, 0.24, 0.54, greenTermMat, { pos: [0.58, 0.18, 0.50] }));

    function buildRelayCube(rz) {
      const rGrp = new THREE.Group();
      rGrp.position.set(-0.08, 0.08, rz);
      rGrp.add(makeBox(0.84, 0.64, 0.68, relayCapMat, { pos: [0, 0.32, 0], edgeCol: 0x0ea5e9, edgeOp: 0.48 }));
      rGrp.add(makeCyl(0.14, 0.14, 0.34, 16, copperCoilMat, { pos: [-0.14, 0.24, 0], rot: [0, 0, Math.PI / 2] }));
      // Stationary contact post
      rGrp.add(makeBox(0.06, 0.32, 0.10, brassMat, { pos: [0.26, 0.20, 0] }));
      // Hinged pivoting armature
      const pivot = new THREE.Group();
      pivot.position.set(-0.14, 0.46, 0);
      pivot.add(makeBox(0.44, 0.045, 0.14, metalMat, { pos: [0.22, 0, 0] }));
      rGrp.add(pivot);

      const ledMat = trackMat(new THREE.MeshBasicMaterial({ color: 0x10b981 }));
      ledMat._noWire = true;
      const led = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 10), ledMat);
      led.position.set(-0.56, 0.08, 0);
      rGrp.add(led);
      return { rGrp, pivot, ledMat };
    }
    const r1 = buildRelayCube(-0.50);
    const r2 = buildRelayCube(0.50);
    relayMod.add(r1.rGrp, r2.rGrp);
    root.add(relayMod);
    registerExplode(relayMod, [0.25, 0.95, 0]);

    // 6. Load 1: Pump + Axial Fan (Back-Right)
    const fanGroup = new THREE.Group();
    fanGroup.position.set(3.15, 0.34, -1.05);
    fanGroup.add(makeBox(0.92, 0.92, 0.34, darkMat, { pos: [0, 0.50, 0] }));
    fanGroup.add(makeCyl(0.38, 0.38, 0.36, 22, trackMat(new THREE.MeshStandardMaterial({
      color: 0x0f172a, roughness: 0.5
    })), { pos: [0, 0.50, 0], rot: [Math.PI / 2, 0, 0] }));
    const fanRotor = new THREE.Group();
    fanRotor.position.set(0, 0.50, 0.06);
    const bladeMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.3, metalness: 0.35 }));
    fanRotor.add(makeCyl(0.11, 0.11, 0.14, 14, metalMat, { rot: [Math.PI / 2, 0, 0] }));
    for (let i = 0; i < 7; i++) {
      const b = makeBox(0.09, 0.32, 0.03, bladeMat, { pos: [0, 0.19, 0], edges: false });
      const bHolder = new THREE.Group();
      bHolder.rotation.z = (i * Math.PI * 2) / 7;
      b.rotation.y = 0.42;
      bHolder.add(b);
      fanRotor.add(bHolder);
    }
    fanGroup.add(fanRotor);
    root.add(fanGroup);
    registerExplode(fanGroup, [0.65, 0.65, -0.35]);

    // 7. Load 2: Peltier + Finned Heatsink (Front-Right)
    const peltGroup = new THREE.Group();
    peltGroup.position.set(3.15, 0.34, 1.05);
    const peltPlateMat = trackMat(new THREE.MeshStandardMaterial({
      color: 0xf8fafc, emissive: 0x0ea5e9, emissiveIntensity: 0, roughness: 0.3
    }));
    const peltFinMat = trackMat(new THREE.MeshStandardMaterial({
      color: 0x475569, emissive: 0xea580c, emissiveIntensity: 0, roughness: 0.35, metalness: 0.72
    }));
    peltGroup.add(makeBox(0.95, 0.14, 0.95, darkMat, { pos: [0, 0.07, 0] }));
    peltGroup.add(makeBox(0.76, 0.09, 0.76, peltPlateMat, { pos: [0, 0.18, 0] }));
    peltGroup.add(makeBox(0.92, 0.08, 0.92, peltFinMat, { pos: [0, 0.27, 0] }));
    for (let i = 0; i < 8; i++) {
      peltGroup.add(makeBox(0.90, 0.44, 0.04, peltFinMat, { pos: [0, 0.52, -0.40 + i * 0.114], edgeOp: 0.2 }));
    }
    root.add(peltGroup);
    registerExplode(peltGroup, [0.65, 0.65, 0.35]);

    // 8. 3D Wire Harness + Animated Current Flow Pulses
    const wireGroup = new THREE.Group();
    function addWire(pts, colorHex) {
      const curve = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(p[0], p[1], p[2])));
      const mat = trackMat(new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.4, metalness: 0.15 }));
      const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 28, 0.036, 8, false), mat);
      mesh.castShadow = true;
      wireGroup.add(mesh);
      return { curve, mat, mesh };
    }

    // Power path: Battery(+) -> ACS712 -> Relay COM
    const wPower1 = addWire([[-3.10, 1.42, -0.87], [-3.22, 0.85, 0.10], [-2.85, 0.60, 0.85]], 0xef4444);
    const wPower2 = addWire([[-2.68, 0.60, 0.85], [-1.35, 0.54, 1.45], [0.85, 0.52, 1.45], [2.15, 0.52, 0.58]], 0xf97316);
    // Signal ACS712 -> Arduino A0
    const wSigA0 = addWire([[-2.00, 0.48, 1.05], [-1.35, 0.56, 0.82], [-0.70, 0.50, 0.42]], 0x0ea5e9);
    // Arduino D2 -> R1 & D3 -> R2
    const wCtrl1 = addWire([[0.32, 0.50, -0.27], [0.76, 0.62, -0.42], [1.04, 0.48, -0.42]], 0x10b981);
    const wCtrl2 = addWire([[0.32, 0.50, 0.43], [0.76, 0.62, 0.58], [1.04, 0.48, 0.58]], 0x10b981);
    // Relay NO1 -> Fan & NO2 -> Peltier
    const wLoad1 = addWire([[2.23, 0.52, -0.42], [2.62, 0.72, -0.78], [2.85, 0.72, -1.05]], 0x10b981);
    const wLoad2 = addWire([[2.23, 0.52, 0.58], [2.65, 0.62, 0.85], [2.85, 0.50, 1.05]], 0xf59e0b);
    root.add(wireGroup);
    registerExplode(wireGroup, [0, 0.55, 0]);

    // Pulse beads on power loop + active control lines
    const pulseGeo = new THREE.SphereGeometry(0.065, 10, 10);
    const powerPulses = [];
    const mainLoop = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-3.10, 1.42, -0.87),
      new THREE.Vector3(-3.22, 0.85, 0.10),
      new THREE.Vector3(-2.78, 0.60, 0.85),
      new THREE.Vector3(-1.35, 0.54, 1.45),
      new THREE.Vector3(0.85, 0.52, 1.45),
      new THREE.Vector3(2.15, 0.52, 0.58)
    ]);
    for (let i = 0; i < 12; i++) {
      const m = trackMat(new THREE.MeshBasicMaterial({ color: 0xfef08a }));
      m._noWire = true;
      const p = new THREE.Mesh(pulseGeo, m);
      wireGroup.add(p);
      powerPulses.push({ mesh: p, mat: m, offset: i / 12 });
    }

    const ctrlPulses1 = [], ctrlPulses2 = [];
    for (let i = 0; i < 4; i++) {
      const m1 = trackMat(new THREE.MeshBasicMaterial({ color: 0x34d399 }));
      m1._noWire = true;
      const p1 = new THREE.Mesh(pulseGeo, m1);
      wireGroup.add(p1);
      ctrlPulses1.push({ mesh: p1, offset: i / 4 });

      const m2 = trackMat(new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
      m2._noWire = true;
      const p2 = new THREE.Mesh(pulseGeo, m2);
      wireGroup.add(p2);
      ctrlPulses2.push({ mesh: p2, offset: i / 4 });
    }

    let powerPhase = 0;
    let ctrlPhase = 0;
    let fanSpeed = 0;
    let r1Angle = 0;
    let r2Angle = 0;
    let blinkT = 0;

    return {
      root,
      applyOptions() {},
      update(dt, state) {
        const amps = state.amps ?? 1.8;
        const r1On = !!state.r1;
        const r2On = !!state.r2;
        const charging = !!state.charging;
        const settling = !!state.settling;
        const over = state.zone === 'over';

        blinkT += dt * 6;
        // Blink Arduino ADC sampling LED
        nanoAdcLedMat.color.setHex(Math.sin(blinkT) > 0 ? 0x38bdf8 : 0x0c4a6e);

        // 500ms Debounce Ring animation while settling
        if (settling) {
          dbRing.visible = true;
          dbRing.rotation.z += dt * 9.5;
          dbRingMat.opacity = 0.75 + 0.25 * Math.sin(blinkT * 2);
        } else {
          dbRing.visible = false;
        }

        // Over-current ring
        if (over) {
          faultRing.visible = true;
          faultGlowMat.opacity = 0.45 + 0.45 * Math.sin(blinkT * 2.2);
        } else {
          faultRing.visible = false;
        }

        // Relay armature snap + LEDs
        const r1Target = r1On ? -0.32 : 0.08;
        const r2Target = r2On ? -0.32 : 0.08;
        r1Angle += (r1Target - r1Angle) * Math.min(1, dt * 16);
        r2Angle += (r2Target - r2Angle) * Math.min(1, dt * 16);
        r1.pivot.rotation.z = r1Angle;
        r2.pivot.rotation.z = r2Angle;
        r1.ledMat.color.setHex(r1On ? 0x22c55e : 0x1e293b);
        r2.ledMat.color.setHex(r2On ? 0x22c55e : 0x1e293b);

        // Fan spin (Load 1)
        const targetFan = r1On ? 11.5 : 0;
        fanSpeed += (targetFan - fanSpeed) * Math.min(1, dt * 5);
        fanRotor.rotation.z -= fanSpeed * dt;

        // Peltier + Heatsink glow (Load 2)
        peltPlateMat.emissiveIntensity += ((r2On ? 0.65 : 0) - peltPlateMat.emissiveIntensity) * Math.min(1, dt * 6);
        peltFinMat.emissiveIntensity += ((r2On ? 0.55 : 0) - peltFinMat.emissiveIntensity) * Math.min(1, dt * 6);

        // Power loop pulses (reverse direction on Charging vs Discharging)
        const dirSign = charging ? -1 : 1;
        const flowSpd = Math.min(1.6, 0.12 + amps * 0.22);
        powerPhase = (powerPhase + dirSign * flowSpd * dt + 10) % 1;
        powerPulses.forEach(p => {
          p.mesh.visible = amps > 0.05;
          if (!p.mesh.visible) return;
          const u = (p.offset + powerPhase) % 1;
          mainLoop.getPointAt(u, p.mesh.position);
          p.mat.color.setHex(over ? 0xef4444 : charging ? 0x38bdf8 : 0xfde047);
        });

        // Control & Load pulses
        ctrlPhase = (ctrlPhase + dt * 0.9) % 1;
        ctrlPulses1.forEach(p => {
          p.mesh.visible = r1On;
          if (r1On) wLoad1.curve.getPointAt((p.offset + ctrlPhase) % 1, p.mesh.position);
        });
        ctrlPulses2.forEach(p => {
          p.mesh.visible = r2On;
          if (r2On) wLoad2.curve.getPointAt((p.offset + ctrlPhase) % 1, p.mesh.position);
        });
      }
    };
  }

  /* ---------- Scene 4: 24T : 16T Parametric Spur Gear Mesh ---------- */
  function buildGearScene(ctx) {
    const root = new THREE.Group();
    const { registerExplode, trackMat } = ctx;

    // Materials
    const baseMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x262932, roughness: 0.45, metalness: 0.55 }));
    const blockMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x3f4451, roughness: 0.4, metalness: 0.62 }));
    const shaftMat = trackMat(new THREE.MeshStandardMaterial({ color: 0xd1d5db, roughness: 0.22, metalness: 0.9 }));
    const keyMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.25, metalness: 0.85 }));
    const gear24Mat = trackMat(new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.28, metalness: 0.78 }));
    const gear16Mat = trackMat(new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.26, metalness: 0.84 }));
    const pitchMat = trackMat(new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.35 }));
    pitchMat._noWire = true;

    const axisY = 2.95;
    const x24 = -1.60;
    const x16 = 2.40; // Center distance = 4.00 = Rp1(2.40) + Rp2(1.60)

    // 1. Machined Baseplate & Pillow-Block Bearing Pedestals
    const basePlate = makeBox(8.8, 0.24, 3.0, baseMat, { pos: [0.35, 0.12, 0], edgeCol: 0x64748b });
    root.add(basePlate);

    function addPedestals(px) {
      const frontBlock = new THREE.Group();
      frontBlock.add(makeBox(1.15, axisY - 0.12, 0.36, blockMat, { pos: [px, (axisY + 0.12) / 2, 0.88] }));
      frontBlock.add(makeCyl(0.68, 0.68, 0.38, 24, shaftMat, { pos: [px, axisY, 0.88], rot: [Math.PI / 2, 0, 0] }));
      root.add(frontBlock);
      registerExplode(frontBlock, [0, 0, 0.95]);

      const rearBlock = new THREE.Group();
      rearBlock.add(makeBox(1.15, axisY - 0.12, 0.36, blockMat, { pos: [px, (axisY + 0.12) / 2, -0.88] }));
      rearBlock.add(makeCyl(0.68, 0.68, 0.38, 24, shaftMat, { pos: [px, axisY, -0.88], rot: [Math.PI / 2, 0, 0] }));
      root.add(rearBlock);
      registerExplode(rearBlock, [0, 0, -0.95]);
    }
    addPedestals(x24);
    addPedestals(x16);

    // 2. 24T Driver Gear Assembly (Rp = 2.40, Ro = 2.58, Rr = 2.17)
    const driverGroup = new THREE.Group();
    driverGroup.position.set(x24, axisY, 0);

    const shape24 = makeGearShape(24, 2.58, 2.17, 2.40, 0.56, { count: 6, orbit: 1.48, radius: 0.29 }, true);
    const geo24 = new THREE.ExtrudeGeometry(shape24, {
      depth: 0.54, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.03, bevelSegments: 2, curveSegments: 8
    });
    geo24.translate(0, 0, -0.27);
    const mesh24 = new THREE.Mesh(geo24, gear24Mat);
    mesh24.castShadow = true;
    mesh24.receiveShadow = true;
    addCadEdges(mesh24, 28, 0x451a03, 0.25);

    const hub24 = makeCyl(0.86, 0.86, 0.72, 24, gear24Mat, { rot: [Math.PI / 2, 0, 0] });
    const shaft24 = makeCyl(0.55, 0.55, 2.45, 24, shaftMat, { rot: [Math.PI / 2, 0, 0] });
    const key24 = makeBox(0.28, 0.22, 0.86, keyMat, { pos: [0, 0.58, 0] });
    driverGroup.add(mesh24, hub24, shaft24, key24);
    root.add(driverGroup);
    registerExplode(driverGroup, [-0.55, 0, 0.38]);

    // 3. 16T Driven Pinion Assembly (Rp = 1.60, Ro = 1.78, Rr = 1.37)
    const drivenGroup = new THREE.Group();
    drivenGroup.position.set(x16, axisY, 0);

    const shape16 = makeGearShape(16, 1.78, 1.37, 1.60, 0.42, null, false);
    const geo16 = new THREE.ExtrudeGeometry(shape16, {
      depth: 0.54, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.03, bevelSegments: 2, curveSegments: 8
    });
    geo16.translate(0, 0, -0.27);
    const mesh16 = new THREE.Mesh(geo16, gear16Mat);
    mesh16.castShadow = true;
    mesh16.receiveShadow = true;
    addCadEdges(mesh16, 28, 0x1e293b, 0.25);

    const hub16 = makeCyl(0.64, 0.64, 0.72, 24, gear16Mat, { rot: [Math.PI / 2, 0, 0] });
    const shaft16 = makeCyl(0.41, 0.41, 2.45, 24, shaftMat, { rot: [Math.PI / 2, 0, 0] });
    drivenGroup.add(mesh16, hub16, shaft16);
    root.add(drivenGroup);
    registerExplode(drivenGroup, [0.55, 0, -0.38]);

    // 4. Pitch Circles & FEA Contact Stress Glow at Pitch Point (x = +0.80, y = axisY)
    const pitchRing24 = new THREE.Mesh(new THREE.RingGeometry(2.385, 2.415, 64), pitchMat);
    pitchRing24.position.set(x24, axisY, 0.36);
    const pitchRing16 = new THREE.Mesh(new THREE.RingGeometry(1.585, 1.615, 48), pitchMat);
    pitchRing16.position.set(x16, axisY, 0.36);
    root.add(pitchRing24, pitchRing16);

    const stressCoreMat = trackMat(new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0 }));
    stressCoreMat._noWire = true;
    const stressHaloMat = trackMat(new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0 }));
    stressHaloMat._noWire = true;
    const stressCore = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 16), stressCoreMat);
    stressCore.scale.set(0.65, 1.45, 1.55);
    stressCore.position.set(0.80, axisY, 0);
    const stressHalo = new THREE.Mesh(new THREE.SphereGeometry(0.44, 16, 16), stressHaloMat);
    stressHalo.scale.set(0.75, 1.55, 1.45);
    stressHalo.position.set(0.80, axisY, 0);
    root.add(stressCore, stressHalo);

    let theta = 0;
    const phase16 = Math.PI / 16;

    return {
      root,
      applyOptions(opts) {
        const fea = !!opts.thermal;
        pitchRing24.visible = !fea;
        pitchRing16.visible = !fea;
        if (fea) {
          gear24Mat.color.setHex(0x2563eb);
          gear24Mat.emissive.setHex(0x1d4ed8);
          gear24Mat.emissiveIntensity = 0.22;
          gear16Mat.color.setHex(0x0ea5e9);
          gear16Mat.emissive.setHex(0x0284c7);
          gear16Mat.emissiveIntensity = 0.22;
        } else {
          gear24Mat.color.setHex(0xf59e0b);
          gear24Mat.emissiveIntensity = 0;
          gear16Mat.color.setHex(0xe2e8f0);
          gear16Mat.emissiveIntensity = 0;
        }
      },
      update(dt, state, opts) {
        const rpm = state.rpm ?? 24;
        const dir = state.dir ?? 1;
        const running = state.running !== false;

        if (running && rpm > 0) {
          const radPerSec = (rpm / 60) * Math.PI * 2;
          theta = (theta - dir * radPerSec * dt) % (Math.PI * 200);
        }
        driverGroup.rotation.z = theta;
        drivenGroup.rotation.z = phase16 - 1.5 * theta;

        const fea = !!opts.thermal;
        if (fea) {
          const loadRatio = running && rpm > 0 ? Math.min(1, 0.25 + rpm / 90) : 0.12;
          const pulse = 0.85 + 0.15 * Math.sin(performance.now() * 0.012);
          stressCore.visible = true;
          stressHalo.visible = true;
          stressCoreMat.opacity = loadRatio * 0.88 * pulse;
          stressHaloMat.opacity = loadRatio * 0.36 * pulse;
          stressCoreMat.color.setHex(loadRatio > 0.65 ? 0xef4444 : 0xf59e0b);
        } else {
          stressCore.visible = false;
          stressHalo.visible = false;
        }
      }
    };
  }

  const BUILDERS = {
    battery: buildBatteryScene,
    yolo: buildYoloScene,
    relay: buildRelayScene,
    gear: buildGearScene
  };

  /* ---------- Mount, Orbit Camera & Lifecycle ---------- */
  function disposeActive() {
    if (!active) return;
    if (active.ro) active.ro.disconnect();
    active.cleanupListeners();

    active.scene.traverse(obj => {
      if (obj.geometry) obj.geometry.dispose();
    });
    active.materials.forEach(m => m.dispose());
    active.textures.forEach(t => t.dispose());
    active.renderer.dispose();
    active = null;
  }

  function applyThemeToContext(ctx, isDark) {
    if (!ctx) return;
    ctx.dark = isDark;
    const bgHex = isDark ? 0x11131b : 0xf4f0e8;
    ctx.renderer.setClearColor(bgHex, 0.92);
  }

  function mount(canvas, type, opts = {}) {
    disposeActive();
    if (!canvas || !isSupported() || !BUILDERS[type]) return false;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 16 / 9, 0.1, 100);

    // 3-point CAD lighting
    const hemi = new THREE.HemisphereLight(0xffffff, 0x64748b, 0.95);
    const keyLight = new THREE.DirectionalLight(0xfffbeb, 1.35);
    keyLight.position.set(7.5, 11.5, 8.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 35;
    keyLight.shadow.camera.left = -7;
    keyLight.shadow.camera.right = 7;
    keyLight.shadow.camera.top = 7;
    keyLight.shadow.camera.bottom = -7;
    keyLight.shadow.bias = -0.0005;

    const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.62);
    rimLight.position.set(-8, 6, -7);
    const fillLight = new THREE.DirectionalLight(0xfde68a, 0.35);
    fillLight.position.set(0, -4, 6);
    scene.add(hemi, keyLight, rimLight, fillLight);

    // Soft shadow floor keeps the model grounded without a grid backdrop.
    const shadowMat = new THREE.ShadowMaterial({ opacity: 0.18 });
    shadowMat._noWire = true;
    const shadowFloor = new THREE.Mesh(new THREE.PlaneGeometry(24, 24), shadowMat);
    shadowFloor.rotation.x = -Math.PI / 2;
    shadowFloor.position.y = -0.015;
    shadowFloor.receiveShadow = true;
    scene.add(shadowFloor);

    const materials = [shadowMat];
    const textures = [];
    const explodeables = [];
    const trackMat = m => { materials.push(m); return m; };
    const trackTex = t => { textures.push(t); return t; };
    const registerExplode = (obj, offset) => {
      explodeables.push({
        obj,
        base: obj.position.clone(),
        offset: new THREE.Vector3(offset[0], offset[1], offset[2])
      });
    };

    const builderCtx = {
      accent: opts.accent || DEFAULT_ACCENT,
      registerExplode,
      trackMat,
      trackTex
    };
    const sim = BUILDERS[type](builderCtx);
    scene.add(sim.root);

    const preset = PRESETS[type];
    const target = new THREE.Vector3(...preset.target);
    const camState = {
      theta: preset.iso.theta,
      phi: preset.iso.phi,
      radius: preset.iso.radius,
      tTheta: preset.iso.theta,
      tPhi: preset.iso.phi,
      tRadius: preset.iso.radius
    };

    const options = {
      cutaway: type === 'battery',
      explode: false,
      thermal: false,
      wireframe: false,
      orbit: !opts.reduce
    };
    let explodeT = 0;
    let simState = {};

    const ctx = {
      type,
      canvas,
      renderer,
      scene,
      camera,
      materials,
      textures,
      explodeables,
      sim,
      target,
      camState,
      options,
      get explodeT() { return explodeT; },
      set explodeT(v) { explodeT = v; },
      get simState() { return simState; },
      set simState(v) { simState = v; },
      dark: !!opts.dark,
      ro: null,
      cleanupListeners: () => {}
    };

    applyThemeToContext(ctx, !!opts.dark);
    sim.applyOptions(options);

    // Resize handling
    function doResize() {
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      if (w <= 0 || h <= 0) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    doResize();
    if (typeof ResizeObserver !== 'undefined') {
      ctx.ro = new ResizeObserver(doResize);
      ctx.ro.observe(canvas.parentElement);
    }

    // Orbit + Pinch + Wheel interactions
    let dragging = false, lastX = 0, lastY = 0, pinchDist = 0;
    const pointers = new Map();

    const onPtrDown = e => {
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size === 1) {
        dragging = true;
        lastX = e.clientX;
        lastY = e.clientY;
        options.orbit = false;
        canvas.dispatchEvent(new CustomEvent('sim3d:orbitstop', { bubbles: true }));
      } else if (pointers.size === 2) {
        dragging = false;
        const pts = [...pointers.values()];
        pinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      }
      if (canvas.setPointerCapture) {
        try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
      }
    };
    const onPtrMove = e => {
      if (!pointers.has(e.pointerId)) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size === 2) {
        const pts = [...pointers.values()];
        const nd = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        if (pinchDist > 0) {
          camState.tRadius = Math.max(4.5, Math.min(18, camState.tRadius * (pinchDist / nd)));
        }
        pinchDist = nd;
        return;
      }
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      camState.tTheta -= dx * 0.0085;
      camState.tPhi = Math.max(0.12, Math.min(Math.PI * 0.48, camState.tPhi - dy * 0.0075));
    };
    const onPtrUp = e => {
      pointers.delete(e.pointerId);
      if (pointers.size < 2) pinchDist = 0;
      if (pointers.size === 0) dragging = false;
    };
    const onWheel = e => {
      e.preventDefault();
      const factor = e.deltaY > 0 ? 1.08 : 0.92;
      camState.tRadius = Math.max(4.5, Math.min(18, camState.tRadius * factor));
    };

    canvas.addEventListener('pointerdown', onPtrDown);
    canvas.addEventListener('pointermove', onPtrMove);
    canvas.addEventListener('pointerup', onPtrUp);
    canvas.addEventListener('pointercancel', onPtrUp);
    canvas.addEventListener('wheel', onWheel, { passive: false });

    ctx.cleanupListeners = () => {
      canvas.removeEventListener('pointerdown', onPtrDown);
      canvas.removeEventListener('pointermove', onPtrMove);
      canvas.removeEventListener('pointerup', onPtrUp);
      canvas.removeEventListener('pointercancel', onPtrUp);
      canvas.removeEventListener('wheel', onWheel);
    };

    active = ctx;
    render(0.016);
    return true;
  }

  function setState(nextState) {
    if (!active || !nextState) return;
    active.simState = Object.assign({}, active.simState, nextState);
  }

  function setOption(key, val) {
    if (!active) return;
    active.options[key] = !!val;
    if (key === 'wireframe') {
      active.materials.forEach(m => {
        if ('wireframe' in m && !m._noWire) m.wireframe = !!val;
      });
    }
    active.sim.applyOptions(active.options);
  }

  function setCameraPreset(presetName) {
    if (!active) return;
    const pset = PRESETS[active.type];
    const p = pset[presetName === 'reset' ? 'iso' : presetName];
    if (!p) return;
    active.camState.tTheta = p.theta;
    active.camState.tPhi = p.phi;
    active.camState.tRadius = p.radius;
    if (presetName === 'reset') {
      active.options.orbit = false;
      active.canvas.dispatchEvent(new CustomEvent('sim3d:orbitstop', { bubbles: true }));
    }
  }

  function zoomBy(factor) {
    if (!active) return;
    active.camState.tRadius = Math.max(4.5, Math.min(18, active.camState.tRadius * factor));
  }

  function setTheme(dark) {
    applyThemeToContext(active, !!dark);
  }

  function resize() {
    if (!active) return;
    const parent = active.canvas.parentElement;
    if (!parent) return;
    const w = parent.clientWidth, h = parent.clientHeight;
    if (w <= 0 || h <= 0) return;
    active.renderer.setSize(w, h, false);
    active.camera.aspect = w / h;
    active.camera.updateProjectionMatrix();
  }

  function render(dt) {
    if (!active) return;
    const safeDt = Math.min(0.05, Math.max(0.001, dt || 0.016));

    // Smooth camera orbit damping + optional auto-orbit
    const c = active.camState;
    if (active.options.orbit) {
      c.tTheta += safeDt * 0.22;
    }
    const damp = Math.min(1, safeDt * 9);
    c.theta += (c.tTheta - c.theta) * damp;
    c.phi += (c.tPhi - c.phi) * damp;
    c.radius += (c.tRadius - c.radius) * damp;

    const sinPhi = Math.sin(c.phi);
    active.camera.position.set(
      active.target.x + c.radius * sinPhi * Math.sin(c.theta),
      active.target.y + c.radius * Math.cos(c.phi),
      active.target.z + c.radius * sinPhi * Math.cos(c.theta)
    );
    active.camera.lookAt(active.target);

    // Smoothly interpolate explode offsets
    const expTarget = active.options.explode ? 1 : 0;
    active.explodeT += (expTarget - active.explodeT) * Math.min(1, safeDt * 7.5);
    const eT = active.explodeT;
    for (let i = 0; i < active.explodeables.length; i++) {
      const item = active.explodeables[i];
      item.obj.position.set(
        item.base.x + item.offset.x * eT,
        item.base.y + item.offset.y * eT,
        item.base.z + item.offset.z * eT
      );
    }

    active.sim.update(safeDt, active.simState, active.options);
    active.renderer.render(active.scene, active.camera);
  }

  window.Sim3D = {
    isSupported,
    mount,
    setState,
    setOption,
    setCameraPreset,
    zoomBy,
    setTheme,
    render,
    resize,
    dispose: disposeActive
  };
})();
