/* Interactive 3D WebGL CAD simulations + hero gear background motion */
/* ---------- engineering simulations ---------- */
let simRaf = 0, simTimers = [], simCleanup = [];
function stopSimulations() {
  if (simRaf) { cancelAnimationFrame(simRaf); simRaf = 0 }
  simTimers.forEach(id => { clearInterval(id); clearTimeout(id) });
  simTimers = [];
  simCleanup.forEach(fn => { try { fn() } catch (e) { } });
  simCleanup = [];
  if (window.Sim3D) window.Sim3D.dispose();
}
function classifyAmps(a) {
  if (a < 0.3) return { id: 'idle', name: 'IDLE', r1: false, r2: false, pill: '', stage: 'Natural Only', pump: 0, flow: 0, temp: 28, cell: '#38bdf8', win: '< 0.3 A' };
  if (a <= 3.0) return { id: 'low', name: 'LOW', r1: true, r2: false, pill: 'ok', stage: 'Pump + Fan', pump: 1800, flow: 1.05, temp: Math.round(31 + a * 1.4), cell: '#f59e0b', win: '0.3 – 3.0 A' };
  if (a <= 5.0) return { id: 'high', name: 'HIGH', r1: true, r2: true, pill: 'warn', stage: 'Pump + Fan + Peltier', pump: 3200, flow: 0.52, temp: Math.round(35 + (a - 3) * 2.1), cell: '#f97316', win: '3.0 – 5.0 A' };
  return { id: 'over', name: 'OVER-CURRENT', r1: false, r2: false, pill: 'danger', stage: 'BMS Cut-Off', pump: 0, flow: 0, temp: 54, cell: '#ef4444', win: '> 5.0 A' };
}
function paintBatterySvg(svgEl, st, charging) {
  if (!svgEl) return;
  const hot = svgEl.querySelector('[data-bat-hot]'), cold = svgEl.querySelector('[data-bat-cold]');
  const stTxt = svgEl.querySelector('[data-bat-stage]'), rad = svgEl.querySelector('[data-bat-rad]');
  if (stTxt) stTxt.textContent = `${st.name} · ${st.stage.toUpperCase()}${charging ? ' (CHG)' : ''}`;
  [hot, cold].forEach(p => {
    if (p) p.classList.toggle('paused', !st.flow);
  });
  svgEl.querySelectorAll('[data-bat-air]').forEach(a => {
    a.classList.toggle('paused', !st.flow);
  });
  svgEl.querySelectorAll('[data-bat-cell]').forEach(c => { c.setAttribute('fill', st.cell); c.setAttribute('stroke', st.cell) });
  if (rad) rad.setAttribute('stroke', st.r2 ? '#0ea5e9' : 'currentColor');
}
function paintRelaySvg(svgEl, amps, st, charging, settling) {
  if (!svgEl) return;
  const acc = svgEl.dataset.acc || '#10b981';
  const aTxt = svgEl.querySelector('[data-rel-amps]'), zTxt = svgEl.querySelector('[data-rel-zone]'), dbTxt = svgEl.querySelector('[data-rel-db]');
  const w1 = svgEl.querySelector('[data-rel-w1]'), w2 = svgEl.querySelector('[data-rel-w2]');
  const b1 = svgEl.querySelector('[data-rel-b1]'), b2 = svgEl.querySelector('[data-rel-b2]');
  const l1 = svgEl.querySelector('[data-rel-l1]'), l2 = svgEl.querySelector('[data-rel-l2]');
  if (aTxt) aTxt.textContent = `${amps.toFixed(1)} A`;
  if (zTxt) zTxt.textContent = `${st.name} · ${amps.toFixed(1)} A · ${st.r1 && st.r2 ? 'R1 + R2 ON' : st.r1 ? 'R1 ON' : 'BOTH OFF'}`;
  if (dbTxt) dbTxt.textContent = settling ? 'DEBOUNCING 500 ms' : `${charging ? 'CHARGING' : 'DISCHARGING'} · OK`;
  if (w1) w1.classList.toggle('paused', !st.r1);
  if (w2) w2.classList.toggle('paused', !st.r2);
  if (b1) {
    b1.style.opacity = st.r1 ? '1' : '.45';
    b1.setAttribute('stroke', st.r1 ? acc : 'currentColor');
    b1.setAttribute('fill-opacity', st.r1 ? '.18' : '0');
  }
  if (b2) {
    b2.style.opacity = st.r2 ? '1' : '.45';
    b2.setAttribute('stroke', st.r2 ? acc : 'currentColor');
    b2.setAttribute('fill-opacity', st.r2 ? '.18' : '0');
  }
  if (l1) l1.classList.toggle('lit', st.r1);
  if (l2) l2.classList.toggle('lit', st.r2);
}
function initSimulations() {
  stopSimulations();

  // 1) Synchronized interlocking gear pairs (Hero decorative background only)
  const gearSystems = [...main.querySelectorAll('svg[data-hero-gear="1"]')].map(svgEl => {
    const els = [...svgEl.querySelectorAll('[data-gear]')].map(el => ({
      el, cx: +el.dataset.cx, cy: +el.dataset.cy, ratio: +el.dataset.ratio
    }));
    const isHero = true;
    const baseSpeed = +(svgEl.dataset.baseSpeed) || 20;
    const initDir = +(svgEl.dataset.dir) || 1;
    const startAngle = typeof svgEl._gearAngle === 'number' ? svgEl._gearAngle : 0;
    if (startAngle) {
      for (const item of els) {
        item.el.setAttribute('transform', `rotate(${(startAngle * item.ratio).toFixed(2)} ${item.cx} ${item.cy})`);
      }
    }
    return { svgEl, els, angle: startAngle, speed: baseSpeed, targetSpeed: baseSpeed, dir: initDir, running: !reduce, isHero };
  });
  const heroGearList = gearSystems.filter(g => g.isHero);
  if (heroGearList.length && !reduce) {
    let lastHeroScroll = window.scrollY || 0;
    const onHeroScroll = () => {
      const sy = window.scrollY || 0;
      const dy = sy - lastHeroScroll;
      lastHeroScroll = sy;
      if (!dy) return;
      const kick = Math.max(-55, Math.min(55, dy * 0.55));
      for (const g of heroGearList) {
        g.speed = Math.max(-110, Math.min(140, g.speed + kick));
      }
    };
    window.addEventListener('scroll', onHeroScroll, { passive: true });
    simCleanup.push(() => window.removeEventListener('scroll', onHeroScroll));
  }

  // Static initial state for Battery Cooling card schematics outside widget
  [...main.querySelectorAll('svg[data-bat-sim]')].filter(s => !s.closest('#simWidget')).forEach(svgEl => {
    paintBatterySvg(svgEl, classifyAmps(1.8), false);
  });

  // Static initial state for Relay card schematics outside widget
  [...main.querySelectorAll('svg[data-rel-sim]')].filter(s => !s.closest('#simWidget')).forEach(svgEl => {
    const st = classifyAmps(1.8);
    paintRelaySvg(svgEl, 1.8, st, false, false);
  });

  // Interactive Case Study Simulator Widget (#simWidget — 3D WebGL CAD only)
  const wid = document.getElementById('simWidget');
  let widYoloAuto = false, widYoloRange = null;
  let can3D = false, yoloAutoT = 0, lastT = performance.now();

  const hasActiveGears = () => gearSystems.some(g => g.running);
  const needsRaf = () => hasActiveGears() || (can3D && !!window.Sim3D);
  const stopSimRaf = () => {
    if (simRaf && !needsRaf()) { cancelAnimationFrame(simRaf); simRaf = 0; }
  };
  const startSimRaf = () => {
    if (!simRaf && needsRaf()) {
      lastT = performance.now();
      simRaf = requestAnimationFrame(simStep);
    }
  };

  function simStep(now) {
    if (!needsRaf()) {
      simRaf = 0;
      return;
    }
    const dt = Math.min(0.05, (now - lastT) / 1000);
    lastT = now;
    for (const g of gearSystems) {
      if (g.running) {
        g.speed += (g.targetSpeed - g.speed) * 0.08;
        g.angle = (g.angle + g.dir * g.speed * dt) % 36000;
        g.svgEl._gearAngle = g.angle;
        for (const item of g.els) {
          item.el.setAttribute('transform', `rotate(${(g.angle * item.ratio).toFixed(2)} ${item.cx} ${item.cy})`);
        }
      }
    }
    if (can3D && window.Sim3D) {
      if (widYoloAuto && wid && wid._updateYolo) {
        yoloAutoT += dt * 0.85;
        const scanDist = 2.0 + Math.sin(yoloAutoT) * 1.45;
        widYoloRange.value = scanDist.toFixed(2);
        wid._updateYolo(scanDist);
      }
      window.Sim3D.render(dt, now);
    }
    simRaf = requestAnimationFrame(simStep);
  }

  if (wid) {
    const type = wid.dataset.simType;
    const range = document.getElementById('simRange'), valEl = document.getElementById('simVal'), badge = document.getElementById('simBadge');
    const sm1 = document.getElementById('sm1'), sm2 = document.getElementById('sm2'), sm3 = document.getElementById('sm3'), sm4 = document.getElementById('sm4');

    // Initialize 3D WebGL stage
    const wrap3d = document.getElementById('sim3dWrap');
    const canvas3d = document.getElementById('sim3dCanvas');
    const legend3d = document.getElementById('sim3dLegend');
    const fallback3d = document.getElementById('sim3dFallback');
    const darkOn = typeof isDark === 'function' ? isDark() : false;
    const accent = wid.style.getPropertyValue('--acc').trim() || '#4b5cff';

    can3D = !!(window.Sim3D && window.Sim3D.isSupported() && canvas3d && window.Sim3D.mount(canvas3d, type, { accent, dark: darkOn, reduce }));
    if (!can3D) {
      if (fallback3d) fallback3d.hidden = false;
      if (wrap3d) {
        wrap3d.querySelectorAll('.sim-3d-cam, .sim-3d-opts, .sim-3d-hint, .sim-3d-hud').forEach(el => {
          el.hidden = true;
        });
      }
      stopSimRaf();
    } else {
      window.Sim3D.resize();
      // Sync auto-orbit UI button if user drags canvas manually
      canvas3d.addEventListener('sim3d:orbitstop', () => {
        const ob = wid.querySelector('[data-opt="orbit"]');
        if (ob) { ob.classList.remove('on'); ob.setAttribute('aria-pressed', 'false'); }
      });
      if (reduce) {
        const ob = wid.querySelector('[data-opt="orbit"]');
        if (ob) { ob.classList.remove('on'); ob.setAttribute('aria-pressed', 'false'); }
      }
      // Camera presets & zoom controls
      wid.querySelectorAll('[data-cam]').forEach(b => {
        b.addEventListener('click', () => {
          const p = b.dataset.cam;
          window.Sim3D.setCameraPreset(p);
          if (p !== 'reset') {
            wid.querySelectorAll('[data-cam]').forEach(x => {
              if (x.dataset.cam !== 'reset') x.classList.toggle('on', x === b);
            });
          } else {
            wid.querySelectorAll('[data-cam]').forEach(x => x.classList.toggle('on', x.dataset.cam === 'iso'));
          }
        });
      });
      wid.querySelectorAll('[data-zoom]').forEach(b => {
        b.addEventListener('click', () => window.Sim3D.zoomBy(b.dataset.zoom === 'in' ? 0.84 : 1.18));
      });
      // Inspection option buttons (Cutaway, Explode, Thermal/FEA, Wireframe, Auto-Orbit)
      wid.querySelectorAll('[data-opt]').forEach(b => {
        b.addEventListener('click', () => {
          const k = b.dataset.opt;
          const nextOn = !b.classList.contains('on');
          b.classList.toggle('on', nextOn);
          b.setAttribute('aria-pressed', String(nextOn));
          window.Sim3D.setOption(k, nextOn);
          if (k === 'thermal' && legend3d) legend3d.hidden = !nextOn;
        });
      });
    }

    if (type === 'battery' || type === 'relay') {
      const autoBtn = document.getElementById('simAuto'), modeBtn = document.getElementById('simMode');
      let autoOn = !reduce && can3D, charging = false, dbTimer = 0, pendingZone = null;
      let committedSt = classifyAmps(+range.value), latestAmps = +range.value, latestSt = committedSt;
      autoBtn.classList.toggle('on', autoOn);
      const push3D = (amps, st, settling) => {
        if (can3D) window.Sim3D.setState({
          amps, zone: st.id, r1: st.r1, r2: st.r2, pump: st.pump, temp: st.temp, charging, settling: !!settling
        });
      };
      const commit = () => {
        const st = committedSt, amps = latestAmps;
        if (type === 'battery') {
          badge.className = 'sim-pill ' + st.pill;
          badge.textContent = `${st.name} · ${st.r1 && st.r2 ? 'RELAYS 1 + 2 ON' : st.r1 ? 'RELAY 1 ON' : 'BOTH RELAYS OFF'}`;
          sm1.textContent = st.stage;
          sm2.textContent = `R1 ${st.r1 ? 'ON' : 'OFF'} · R2 ${st.r2 ? 'ON' : 'OFF'}`;
          sm3.textContent = st.pump ? st.pump.toLocaleString() + ' RPM' : '0 RPM (Stopped)';
          sm4.textContent = st.temp + ' °C';
        } else {
          badge.className = 'sim-pill ' + st.pill;
          badge.textContent = `${st.name} · ${st.r1 && st.r2 ? 'R1 + R2 ON' : st.r1 ? 'R1 ON' : 'BOTH OFF'}`;
          sm1.textContent = st.win;
          sm2.textContent = st.r1 ? 'ON (Pin LOW)' : 'OFF (Pin HIGH)';
          sm3.textContent = st.r2 ? 'ON (Pin LOW)' : 'OFF (Pin HIGH)';
          sm4.textContent = `Settled (${charging ? 'CHG' : 'DSG'})`;
        }
        push3D(amps, st, false);
      };
      const update = (amps, instant = false) => {
        latestAmps = amps;
        latestSt = classifyAmps(amps);
        valEl.textContent = amps.toFixed(1) + ' A';
        if (instant || type !== 'relay' || latestSt.id === committedSt.id) {
          clearTimeout(dbTimer);
          pendingZone = null;
          committedSt = latestSt;
          commit();
          return;
        }
        // Hold current relay outputs while 500 ms hardware debounce settles
        push3D(latestAmps, committedSt, true);
        sm4.textContent = 'Debouncing 500 ms…';
        if (pendingZone !== latestSt.id) {
          clearTimeout(dbTimer);
          pendingZone = latestSt.id;
          dbTimer = setTimeout(() => {
            pendingZone = null;
            committedSt = latestSt;
            commit();
          }, 500);
          simTimers.push(dbTimer);
        }
      };
      range.addEventListener('input', () => {
        autoOn = false; autoBtn.classList.remove('on');
        update(+range.value, false);
      });
      autoBtn.addEventListener('click', () => {
        autoOn = can3D && !autoOn;
        autoBtn.classList.toggle('on', autoOn);
      });
      modeBtn.addEventListener('click', () => {
        charging = !charging;
        modeBtn.textContent = charging ? 'Charging' : 'Discharging';
        modeBtn.classList.toggle('on', charging);
        update(+range.value, true);
      });
      update(+range.value, true);
      const demoSeq = [0.2, 1.8, 4.2, 5.5];
      let seqI = 1;
      if (can3D) {
        simTimers.push(setInterval(() => {
          if (!autoOn) return;
          const a = demoSeq[seqI % demoSeq.length];
          seqI++;
          range.value = a;
          update(a, false);
        }, 2600));
      }
    }

    if (type === 'gear') {
      let gearDir = 1, gearRunning = !reduce;
      const dirBtn = document.getElementById('simDir'), playBtn = document.getElementById('simPlay');
      playBtn.textContent = gearRunning ? 'Running' : 'Paused';
      playBtn.classList.toggle('on', gearRunning);
      const updateGear = () => {
        const rpm = +range.value;
        valEl.textContent = rpm + ' RPM';
        const dStr = gearDir < 0 ? 'CCW' : 'CW';
        badge.className = 'sim-pill ' + (gearRunning && rpm > 0 ? 'ok' : '');
        badge.textContent = gearRunning && rpm > 0 ? `SYNCHRONIZED · ${dStr}` : 'PAUSED · LOCKED';
        sm1.textContent = rpm.toFixed(1) + ' RPM';
        sm2.textContent = (rpm * 1.5).toFixed(1) + ' RPM';
        sm3.textContent = '1.50 : 1';
        sm4.textContent = `Interlocked (${dStr})`;
        if (can3D) window.Sim3D.setState({ rpm, dir: gearDir, running: gearRunning });
      };
      range.addEventListener('input', updateGear);
      dirBtn.addEventListener('click', () => {
        gearDir *= -1;
        dirBtn.textContent = gearDir > 0 ? 'Reverse (CW)' : 'Reverse (CCW)';
        dirBtn.classList.toggle('on', gearDir < 0);
        updateGear();
      });
      playBtn.addEventListener('click', () => {
        gearRunning = !gearRunning;
        playBtn.textContent = gearRunning ? 'Running' : 'Paused';
        playBtn.classList.toggle('on', gearRunning);
        updateGear();
      });
      updateGear();
    }

    if (type === 'yolo') {
      widYoloRange = range;
      const autoBtn = document.getElementById('simAuto');
      widYoloAuto = !reduce && can3D;
      autoBtn.classList.toggle('on', widYoloAuto);
      const updateYolo = dist => {
        valEl.textContent = dist.toFixed(2) + ' m';
        const norm = Math.max(0, Math.min(1, 1 - (dist - 0.4) / 3.6));
        const scalePct = Math.round(25 + norm * 75);
        const band = dist < 1.0 ? ['CLOSE ALERT', 'danger', 'Close (< 1.0 m)'] : dist <= 2.5 ? ['TARGET LOCKED · MID', 'ok', 'Mid (1.0–2.5 m)'] : ['FAR RANGE', 'warn', 'Far (> 2.5 m)'];
        badge.className = 'sim-pill ' + band[1];
        badge.textContent = band[0];
        sm1.textContent = dist.toFixed(2) + ' m';
        sm2.textContent = band[2];
        sm3.textContent = scalePct + '%';
        sm4.textContent = '0.91″ OLED Active';
        if (can3D) window.Sim3D.setState({ dist, band: band[2], scalePct });
      };
      wid._updateYolo = updateYolo;
      range.addEventListener('input', () => {
        widYoloAuto = false; autoBtn.classList.remove('on');
        updateYolo(+range.value);
      });
      autoBtn.addEventListener('click', () => {
        widYoloAuto = can3D && !widYoloAuto;
        autoBtn.classList.toggle('on', widYoloAuto);
      });
      updateYolo(+range.value);
    }
  }
  startSimRaf();
}

