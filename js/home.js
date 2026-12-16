const GD={"q":["2022Q1","2022Q2","2022Q3","2022Q4","2023Q1","2023Q2","2023Q3","2023Q4"],"us":{"California":[34.05,-118.24],"Texas":[30.3,-97.7],"Arizona":[33.45,-112.07],"Georgia":[33.75,-84.39],"Illinois":[41.88,-87.63],"Florida":[27.9,-81.8],"New York":[40.71,-74.0],"North Carolina":[35.6,-79.4]},"mx":{"Sinaloa":[24.81,-107.57],"Chiapas":[16.27,-92.52],"Hidalgo":[20.37,-98.84],"Veracruz":[19.17,-96.49],"Tamaulipas":[24.7,-98.52],"San Luis Potosí":[22.32,-100.41],"Puebla":[18.93,-98.04],"Guerrero":[17.58,-99.51],"Michoacán":[19.65,-101.71],"Jalisco":[20.61,-103.28],"Oaxaca":[16.96,-97.01],"Sonora":[29.89,-111.23],"Guanajuato":[20.69,-101.11],"Chihuahua":[29.55,-106.32]},"flows":[["California","Michoacán",[711.0,819.5,840.3,865.3,795.9,895.0,786.0,862.6]],["California","Jalisco",[591.8,682.2,699.5,720.3,662.5,745.1,654.3,718.1]],["California","Oaxaca",[442.5,510.1,523.0,538.6,495.4,557.1,489.2,536.9]],["Texas","Guanajuato",[248.7,289.4,294.5,294.9,265.4,308.5,271.3,270.3]],["Texas","San Luis Potosí",[247.8,288.4,293.5,293.8,264.4,307.4,270.3,269.4]],["Texas","Tamaulipas",[231.0,268.9,273.7,274.0,246.6,286.7,252.0,251.2]],["Arizona","Sonora",[114.6,129.5,127.4,132.9,122.0,140.5,68.0,64.7]],["Arizona","Sinaloa",[52.6,59.4,58.4,61.0,56.0,64.5,31.2,29.7]],["Arizona","Chihuahua",[37.9,42.9,42.2,44.0,40.4,46.5,22.5,21.4]],["Georgia","Guerrero",[48.5,59.1,75.5,60.0,68.0,80.7,100.4,89.6]],["Georgia","Michoacán",[39.3,47.8,61.1,48.6,55.1,65.4,81.3,72.6]],["Georgia","Guanajuato",[29.4,35.8,45.7,36.3,41.2,48.9,60.8,54.2]],["Illinois","Michoacán",[62.2,69.3,75.3,76.1,65.5,77.5,93.2,84.5]],["Illinois","Guerrero",[51.2,57.0,61.9,62.6,53.9,63.8,76.7,69.5]],["Illinois","Guanajuato",[38.6,43.0,46.7,47.2,40.7,48.1,57.9,52.5]],["Florida","Chiapas",[50.2,54.4,52.6,57.7,39.1,40.4,62.7,62.4]],["Florida","Hidalgo",[49.7,53.8,52.0,57.1,38.7,40.0,62.0,61.8]],["Florida","Guerrero",[44.2,47.9,46.3,50.9,34.5,35.6,55.2,55.0]],["New York","Puebla",[120.7,156.2,173.7,179.1,125.7,159.0,235.8,203.6]],["New York","Guerrero",[38.6,49.9,55.5,57.2,40.2,50.8,75.4,65.1]],["New York","Oaxaca",[19.4,25.1,27.9,28.8,20.2,25.6,37.9,32.7]],["North Carolina","Guerrero",[36.2,47.6,51.9,50.0,36.2,44.4,77.9,63.8]],["North Carolina","Veracruz",[26.7,35.2,38.4,36.9,26.8,32.8,57.6,47.2]],["North Carolina","Oaxaca",[18.3,24.2,26.4,25.3,18.4,22.5,39.5,32.4]]],"fl":[455.2,492.9,476.6,523.6,354.5,366.3,568.5,566.0]};
const LAND={"s":1.6,"la0":-59.2,"r":[[115,115],[120,120],[125,125],[130,40,1,89],[136,40,2,94],[140,41,2,97],[145,43,2,55,1,44],[150,44,4,102],[155,45,3,102,1,4],[159,47,3,103,2,4],[164,49,3,96,1,11,1,3],[168,50,4,98,1,11,1,3],[172,51,5,114,1,1],[176,52,8,98,2,13,2,1],[180,53,9,98,5,15],[183,55,7,100,6,15],[187,56,10,37,4,46,5,6,8,15],[190,57,10,38,5,46,7,2,11,14],[194,58,11,37,8,45,21,14],[197,59,13,36,8,45,22,14],[200,61,12,35,10,45,22,15],[202,61,13,35,10,46,22,15],[205,62,14,35,12,4,3,37,22,16],[208,63,17,32,13,4,3,38,20,18],[210,64,17,32,12,6,2,40,19,18],[212,65,18,30,14,5,3,43,14,20],[214,65,19,30,15,4,3,44,10,1,3,18,1,1],[216,64,21,30,17,3,3,45,7,3,2,21],[217,63,22,31,17,4,2,45,6,4,2,21],[219,63,23,31,17,5,1,49,4,3,1,22],[220,63,24,31,17,85],[221,62,27,30,16,51,1,14,1,19],[222,62,28,29,16,44,3,14,4,1,1,20],[223,62,28,29,17,41,2,18,6,20],[224,61,28,30,17,40,2,8,1,1,1,8,6,3,1,17],[224,62,26,31,18,38,3,4,2,2,2,2,1,1,1,2,6,5,1,17],[224,62,17,1,1,1,2,34,20,35,1,1,2,3,4,2,2,3,1,2,1,29],[225,62,20,36,21,36,2,4,5,1,1,37],[224,63,18,37,22,33,4,3,6,5,1,32],[224,64,16,38,23,32,1,1,1,6,3,39],[224,64,16,27,1,7,27,29,2,2,1,7,3,38],[223,64,12,29,37,19,1,12,1,13,1,34],[222,63,12,28,39,18,1,11,1,13,3,33],[221,59,1,4,2,1,6,29,40,15,2,16,1,11,1,33],[220,58,1,6,1,1,1,33,36,2,2,15,3,11,1,2,3,44],[219,56,3,40,38,18,3,13,5,8,1,34],[217,53,5,40,35,1,4,15,4,11,6,7,1,35],[216,49,2,1,3,1,1,41,34,2,5,13,5,10,6,7,1,35],[214,47,8,42,33,2,8,10,6,7,7,9,1,34],[212,44,5,3,2,9,2,31,32,2,10,9,7,5,7,2,1,41],[210,13,1,29,5,4,2,5,2,34,32,1,11,7,1,1,8,3,8,43],[208,43,4,8,1,1,1,36,31,2,12,5,26,38],[205,39,1,2,5,47,29,1,11,6,29,1,1,33],[202,38,1,1,6,9,1,37,27,2,7,3,1,1,34,34],[200,36,2,1,7,8,1,38,26,1,7,2,38,33],[197,36,10,7,1,39,23,2,7,1,39,32],[194,36,17,39,15,1,15,1,38,32],[190,33,19,38,13,3,2,5,45,32],[187,32,20,38,9,13,44,5,2,24],[183,30,23,35,2,1,6,7,1,3,1,1,42,4,1,2,4,20],[180,29,23,35,2,3,4,1,1,3,1,1,2,1,9,2,34,2,2,3,2,20],[176,28,23,33,4,10,2,1,11,2,32,3,2,5,1,19],[172,27,24,31,4,4,1,2,1,1,2,2,11,1,32,1,3,6,1,18],[168,26,25,29,5,5,1,2,4,2,2,2,4,2,36,4,1,18],[164,25,25,28,5,4,1,1,6,5,4,1,38,3,2,16],[159,25,25,1,1,27,6,1,6,2,1,1,4,2,38,2,1,16],[155,24,27,26,16,1,5,1,37,18],[150,23,24,3,3,20,60,17],[145,23,22,4,2,22,56,1,1,14],[140,20,27,21,58,14],[136,20,27,17,5,1,51,6,1,8],[130,18,17,1,8,18,1,1,1,3,1,2,43,7,2,7],[125,6,1,10,15,4,5,20,1,3,1,1,1,2,40,7,2,6],[120,7,1,7,14,5,5,18,2,5,2,1,40,5,2,6],[115,6,2,5,14,6,2,24,4,2,38,6,1,5],[109,5,21,5,2,8,1,14,4,1,41,2,2,3],[104,4,21,4,1,2,1,5,2,14,3,1,45,1],[98,5,22,2,2,4,3,5,2,7,46],[92,3,21,3,3,2,5,3,2,50],[87,4,13,1,6,2,2,2,5,52],[81,3,7,1,6,1,4,2,1,4,6,16,1,29],[75,4,3,7,2,1,1,1,4,3,6,10,2,8,19,4],[69,10,1,1,2,1,1,1,3,4,6,14,1,4,10,2,2,6],[63,10,1,3,4,4,6,13,1,4,4,6,1,6],[57,10,2,1,3,3,6,12,1,4,4,4,1,6],[51,8,1,4,1,2,7,17,1,10],[45,8,3,1,8,15,1,9],[45,10,10,5,1,8,1,10],[45,11,3,1,6,24],[45,17,2,26]]};
const KF={"a":[1.06,1.73,2.26,0.59,-0.54,0.85,-0.7,0.07,-0.86,-0.51,-1.23,0.98,1.19,1.39,2.13,0.75,0.57,0.78,1.27,1.94,1.8,0.13,0.28,3.82,1.23,1.03,0.26,0.19,0.69,0.27,-0.87,-2.02,-0.16,1.7,1.97,-0.75,1.21,-1.03,-1.57,0.41,-0.34,0.18,1.52,2.21,2.13,2.06,1.95,1.65,1.03,0.87,0.97,0.94,1.44,0.8,0.8,0.47,0.94,0.57,0.77,1.06,0.94,1.67,0.63,1.23,0.6,1.26,1.03,0.78,0.7,0.3,1.06,0.42,0.0,-0.84,-0.16,0.18,0.52,0.4,1.13,1.07,1.03,0.99,0.25,0.54,0.53,1.35,0.98,1.29,0.66,1.07,0.45,0.34,0.75,0.69,0.95,1.61,0.98,1.02,0.74,1.58,1.28,0.89,1.0,0.97,1.26,1.56,0.99,0.87,1.3,1.52,0.53,1.64,0.25,0.53,-0.22,0.51,-0.32,0.3,0.84,0.62,0.43,0.16,0.46,0.91,1.59,1.21,0.59,0.75,0.96,1.01,1.13,0.57,0.75,0.62,1.25,0.38,0.18,0.83,0.36,0.59,0.56,0.52,-0.29,0.48,-0.25,-2.21,-1.25,-0.28,0.34,0.92,0.58,0.9,0.79,0.52,-0.11,0.66,0.08,1.02,0.85,0.51,0.2,0.15,0.89,0.36,0.75,0.85,-0.16,1.31,1.19,0.59,0.84,0.66,0.43,0.22,0.56,0.33,0.66,0.62,0.5,0.55,0.75,1.09,0.85,0.57,0.62,0.24,0.55,0.82,1.13,0.78,-0.72,-8.2,7.5,1.12,1.34,1.64,1.04,1.57,-0.26,0.08,0.62,0.7,0.73,0.66,1.04,0.9,0.34,0.78,0.84,0.55],"f":[1.39,2.27,1.76,0.81,0.85,1.19,0.15,0.31,0.23,-2.0,-3.0,0.26,1.65,1.56,1.85,1.2,1.09,1.15,1.64,1.76,1.1,1.06,0.8,2.02,1.05,1.28,0.71,0.41,0.39,0.45,0.48,-1.67,-0.46,2.46,0.62,0.57,0.29,-0.72,-0.45,0.24,-0.17,-0.31,1.26,1.72,1.99,1.89,1.82,1.21,0.92,0.8,0.58,0.64,0.58,0.8,0.9,0.59,0.82,0.99,0.99,1.18,1.24,1.5,0.91,1.04,0.71,1.0,0.75,0.23,0.24,0.58,0.91,0.74,0.42,-0.41,-0.44,0.59,1.08,0.57,0.67,1.21,0.93,0.86,0.93,0.63,0.71,1.2,1.08,1.45,1.2,1.49,1.01,0.57,0.85,0.97,0.8,1.39,1.25,1.12,1.42,1.26,1.51,1.53,1.19,0.84,0.89,1.3,1.13,0.98,0.89,1.29,1.01,0.95,0.52,0.28,0.02,-0.16,-0.18,0.1,0.69,0.96,0.71,0.42,0.56,0.36,0.82,0.91,0.71,0.84,0.86,1.09,1.07,0.81,0.56,1.04,0.99,0.61,0.58,0.71,0.96,0.98,0.61,0.61,0.16,-0.41,-1.12,-1.99,-2.47,-1.33,1.13,1.06,1.12,1.5,0.99,0.71,0.87,0.52,0.89,0.88,1.1,0.71,0.39,0.71,0.7,0.52,0.5,0.71,0.48,0.94,0.75,0.66,0.36,0.47,0.57,0.34,0.45,0.41,0.51,0.57,0.58,0.75,0.47,0.89,0.59,0.71,0.7,0.43,0.16,0.15,0.38,0.25,-0.16,-6.63,5.79,1.43,0.75,1.13,0.78,0.85,0.48,0.37,0.41,0.25,0.58,0.54,0.55,0.52,0.34,0.52,0.4,0.38]};

// Shared helpers ---------------------------------------------------------
const MF = (() => {
  const probe = document.createElement('span');
  probe.style.display = 'none';
  document.body.appendChild(probe);
  const read = v => { probe.style.color = `var(${v})`; return getComputedStyle(probe).color; };
  const pal = {};
  const listeners = [];
  const refresh = () => {
    for (const k of ['bg', 'surface', 'ink', 'soft', 'rule', 'red', 'blue']) pal[k] = read('--mf-' + k);
    listeners.forEach(f => f());
  };
  refresh();
  new MutationObserver(refresh).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  return { pal, onTheme: f => listeners.push(f), still };
})();

// Thesis globe -----------------------------------------------------------
(() => {
  const cv = document.getElementById('mf-globe');
  if (!cv) return;
  const c = cv.getContext('2d'), rad = Math.PI / 180, P = MF.pal;
  let S = 0, R = 0, CY = 0, dpr = 1;
  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = cv.clientWidth;
    S = Math.round(w * dpr); cv.width = S; cv.height = S; R = S * 0.66; CY = S * 0.62;
  }

  // Land dots: rows of run lengths, alternating sea and land.
  const land = [];
  LAND.r.forEach((row, i) => {
    const la = LAND.la0 + i * LAND.s, n = row[0], st = 360 / n;
    let k = 0, on = false;
    for (let j = 1; j < row.length; j++) {
      if (on) for (let m = 0; m < row[j]; m++) land.push(v3(la, -180 + (k + m + 0.5) * st));
      k += row[j]; on = !on;
    }
  });
  function v3(la, lo) { const a = la * rad, b = lo * rad; return [Math.cos(a) * Math.cos(b), Math.cos(a) * Math.sin(b), Math.sin(a)]; }

  // View state.
  let lo0 = -94, la0 = 30, drag = null, offset = 0;
  let cl, sl, cb, sb;
  function view() { cl = Math.cos(lo0 * rad); sl = Math.sin(lo0 * rad); cb = Math.cos(la0 * rad); sb = Math.sin(la0 * rad); }
  function proj(p, h = 1) {
    const x1 = p[0] * cl + p[1] * sl, y1 = -p[0] * sl + p[1] * cl, z = p[2];
    return [S / 2 + y1 * R * h, CY - (cb * z - sb * x1) * R * h, sb * z + cb * x1];
  }

  // Arcs from US states to Mexican states.
  const arcs = GD.flows.map(([u, m, v]) => {
    const A = v3(...GD.us[u]), B = v3(...GD.mx[m]), pts = [];
    const d = Math.acos(Math.min(1, A[0] * B[0] + A[1] * B[1] + A[2] * B[2]));
    for (let i = 0; i <= 28; i++) {
      const f = i / 28, s = Math.sin(d), wa = Math.sin((1 - f) * d) / s, wb = Math.sin(f * d) / s;
      pts.push([[A[0] * wa + B[0] * wb, A[1] * wa + B[1] * wb, A[2] * wa + B[2] * wb], 1 + 0.5 * d * Math.sin(Math.PI * f)]);
    }
    return { u, v, pts, fl: u === 'Florida', ph: Math.random() };
  });
  const VMAX = 900;

  // Hurricane Ian, approximate NHC best track, 23 Sep to 1 Oct 2022.
  const IAN = [[13.9, -68.5], [14.6, -75], [16.4, -79.4], [19, -82], [22.4, -83.6], [24.6, -82.9], [26.6, -82.2], [28.6, -80.5], [31, -79.2], [33.2, -79.2], [36.5, -79.6]].map(p => v3(...p));
  function ianAt(f) {
    const x = f * (IAN.length - 1), i = Math.min(IAN.length - 2, Math.floor(x)), g = x - i, a = IAN[i], b = IAN[i + 1];
    return [a[0] + (b[0] - a[0]) * g, a[1] + (b[1] - a[1]) * g, a[2] + (b[2] - a[2]) * g];
  }

  // Timeline: eight quarters, 2 seconds each.
  const QMS = 2000, NQ = GD.q.length, LOOP = QMS * NQ;
  const qEl = document.getElementById('mf-gq'), vEl = document.getElementById('mf-gv'), ticks = [...document.querySelectorAll('#mf-gt button')];
  let pinned = null, shownQ = -1;
  ticks.forEach((b, i) => b.addEventListener('click', () => { pinned = pinned === i ? null : i; ticks.forEach((t, j) => t.setAttribute('aria-pressed', pinned === j)); if (!running) frame(performance.now()); }));
  const fmtQ = q => q.slice(0, 4) + ' Q' + q.slice(5);
  function setReadout(i) {
    if (i === shownQ) return; shownQ = i;
    qEl.textContent = fmtQ(GD.q[i]);
    vEl.textContent = '$' + Math.round(GD.fl[i]) + 'M';
    ticks.forEach((t, j) => t.classList.toggle('on', j === i));
  }

  function draw(t) {
    // Position in the loop.
    let qi, mix;
    if (pinned !== null) { qi = pinned; mix = 0; }
    else if (MF.still.matches) { qi = 4; mix = 0; }
    else { const x = (t % LOOP) / QMS; qi = Math.floor(x); const g = x - qi; mix = g > 0.7 ? (g - 0.7) / 0.3 : 0; mix = mix * mix * (3 - 2 * mix); }
    const qn = (qi + 1) % NQ;
    setReadout(mix > 0.5 ? qn : qi);

    if (!drag && !MF.still.matches) lo0 = -94 + offset + 14 * Math.sin(t * 0.00011);
    view();
    c.clearRect(0, 0, S, S);

    // Sphere.
    c.globalAlpha = 1; c.fillStyle = P.surface; c.beginPath(); c.arc(S / 2, CY, R, 0, 7); c.fill();
    c.strokeStyle = P.rule; c.lineWidth = dpr; c.stroke();

    // Land.
    const ds = 2 * dpr;
    c.fillStyle = P.soft; c.globalAlpha = 0.5; c.beginPath();
    for (const p of land) { const q = proj(p); if (q[2] > 0) c.rect(q[0] - ds / 2, q[1] - ds / 2, ds, ds); }
    c.fill();

    // Arcs.
    c.lineCap = 'round';
    for (const a of arcs) {
      const v = a.v[qi] * (1 - mix) + a.v[qn] * mix, w = (0.7 + 5 * Math.sqrt(v / VMAX)) * dpr;
      const ps = a.pts.map(([p, h]) => proj(p, h));
      c.strokeStyle = a.fl ? P.red : P.blue; c.globalAlpha = a.fl ? 0.95 : 0.45; c.lineWidth = w;
      c.beginPath(); let pen = false;
      for (const q of ps) { if (q[2] < -0.05) { pen = false; continue; } pen ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); pen = true; }
      c.stroke();
      if (!MF.still.matches) {
        const f = ((t * 0.00018) + a.ph) % 1, q = ps[Math.round(f * 28)];
        if (q[2] > -0.05) { c.globalAlpha = a.fl ? 1 : 0.8; c.fillStyle = a.fl ? P.red : P.blue; c.beginPath(); c.arc(q[0], q[1], w * 0.55 + 1.6 * dpr, 0, 7); c.fill(); }
      }
    }

    // Hurricane: crosses during 2022 Q3 and fades early in Q4.
    let hf = null, ha = 0;
    if (pinned === null && !MF.still.matches) {
      const x = (t % LOOP) / QMS;
      if (x >= 2.15 && x < 3.35) { hf = Math.min(1, (x - 2.15) / 0.9); ha = x < 2.3 ? (x - 2.15) / 0.15 : x > 3.05 ? (3.35 - x) / 0.3 : 1; }
    } else if (pinned === 2) { hf = 0.6; ha = 1; }
    if (hf !== null) {
      // Track so far.
      c.globalAlpha = 0.6 * ha; c.strokeStyle = P.ink; c.lineWidth = 1.2 * dpr; c.setLineDash([3 * dpr, 4 * dpr]);
      c.beginPath();
      for (let i = 0; i <= 40; i++) { const f = hf * i / 40, q = proj(ianAt(f)); i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); }
      c.stroke(); c.setLineDash([]);
      const q = proj(ianAt(hf)), r = S * 0.045, spin = -t * 0.006;
      c.save(); c.translate(q[0], q[1]); c.rotate(spin); c.globalAlpha = 0.9 * ha; c.strokeStyle = P.ink; c.lineWidth = 2.2 * dpr;
      for (let k = 0; k < 2; k++) {
        c.rotate(Math.PI); c.beginPath();
        for (let i = 0; i <= 20; i++) { const g = i / 20, rr = r * (0.28 + 0.9 * g), an = g * 2.4; i ? c.lineTo(rr * Math.cos(an), rr * Math.sin(an)) : c.moveTo(rr * Math.cos(an), rr * Math.sin(an)); }
        c.stroke();
      }
      c.beginPath(); c.arc(0, 0, r * 0.22, 0, 7); c.stroke();
      c.restore();
      c.globalAlpha = ha; c.font = `600 ${13 * dpr}px Figtree, sans-serif`; c.fillStyle = P.ink; c.textAlign = 'left';
      c.fillText('Hurricane Ian', q[0] + r * 1.3, q[1] + 4 * dpr);
    }

    // State labels.
    c.font = `500 ${13 * dpr}px Figtree, sans-serif`; c.lineJoin = 'round';
    for (const [name, ll] of Object.entries(GD.us)) {
      const q = proj(v3(...ll)); if (q[2] < 0.1) continue;
      const fl = name === 'Florida';
      c.globalAlpha = 1; c.fillStyle = fl ? P.red : P.ink; c.beginPath(); c.arc(q[0], q[1], (fl ? 4 : 2.6) * dpr, 0, 7); c.fill();
      if (!['California', 'Texas', 'Florida', 'Illinois', 'New York'].includes(name)) continue;
      c.textAlign = name === 'California' ? 'right' : 'left';
      const dx = (name === 'California' ? -7 : 7) * dpr;
      c.strokeStyle = P.surface; c.lineWidth = 4 * dpr; c.strokeText(name, q[0] + dx, q[1] - 5 * dpr);
      c.fillStyle = fl ? P.red : P.soft; c.fillText(name, q[0] + dx, q[1] - 5 * dpr);
    }
    const mxq = proj(v3(21.5, -102)); if (mxq[2] > 0.1) {
      c.textAlign = 'center'; c.strokeStyle = P.surface; c.lineWidth = 4 * dpr; c.strokeText('Mexico', mxq[0], mxq[1]); c.fillStyle = P.soft; c.fillText('Mexico', mxq[0], mxq[1]);
    }
  }

  // Loop: about 30 fps, only while visible.
  let running = false, visible = true, last = 0;
  function frame(t) { draw(t); }
  function loop(t) {
    if (!running) return;
    if (t - last > 32) { last = t; draw(t); }
    requestAnimationFrame(loop);
  }
  function update() {
    const go = visible && !document.hidden && !MF.still.matches;
    if (go && !running) { running = true; requestAnimationFrame(loop); }
    if (!go) { running = false; draw(performance.now()); }
  }
  new IntersectionObserver(e => { visible = e[0].isIntersecting; update(); }).observe(cv);
  document.addEventListener('visibilitychange', update);
  MF.still.addEventListener('change', update);
  MF.onTheme(() => { if (!running) draw(performance.now()); });
  new ResizeObserver(() => { size(); if (!running) draw(performance.now()); }).observe(cv);

  // Drag to turn.
  cv.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, lo: lo0, la: la0 }; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => {
    if (!drag) return;
    const k = 180 / (cv.clientWidth * 1.6);
    lo0 = drag.lo - (e.clientX - drag.x) * k; la0 = Math.max(-10, Math.min(60, drag.la + (e.clientY - drag.y) * k));
    if (!running) draw(performance.now());
  });
  const end = () => { if (!drag) return; offset = lo0 + 94 - 14 * Math.sin(performance.now() * 0.00011); drag = null; };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  size(); update();
})();

// Kalman fit chart -------------------------------------------------------
(() => {
  const svg = document.getElementById('mf-kf');
  if (!svg) return;
  const W = 600, H = 340, L = 34, Rt = 8, T = 14, B = 26, n = KF.a.length;
  const x = i => L + (W - L - Rt) * i / (n - 1), y = v => T + (H - T - B) * (8.5 - v) / 17.5;
  const q0 = 1972 * 4 + 2, lab = i => { const q = q0 + i; return Math.floor(q / 4) + ' Q' + (q % 4 + 1); };
  const line = a => a.map((v, i) => (i ? 'L' : 'M') + x(i).toFixed(1) + ',' + y(v).toFixed(1)).join('');
  let h = '';
  for (const v of [-5, 0, 5]) h += `<line class="g${v ? '' : ' z'}" x1="${L}" x2="${W - Rt}" y1="${y(v)}" y2="${y(v)}"/><text class="ax" x="${L - 6}" y="${y(v) + 4}" text-anchor="end">${v}</text>`;
  for (const yr of [1980, 1990, 2000, 2010, 2020]) { const i = (yr * 4) - q0; h += `<text class="ax" x="${x(i)}" y="${H - 6}" text-anchor="middle">${yr}</text>`; }
  h += `<path class="la" d="${line(KF.a)}"/><path class="lf" d="${line(KF.f)}"/>`;
  const i20 = 2020 * 4 + 1 - q0;
  h += `<text class="note" x="${x(i20) - 8}" y="${y(KF.a[i20]) + 4}" text-anchor="end">2020 Q2</text>`;
  h += `<line class="hx" x1="0" x2="0" y1="${T}" y2="${H - B}" style="opacity:0"/><circle class="ha" r="3.5" style="opacity:0"/><circle class="hf" r="3.5" style="opacity:0"/>`;
  h += `<rect x="${L}" y="${T}" width="${W - L - Rt}" height="${H - T - B}" fill="transparent"/>`;
  svg.innerHTML = h;
  const out = document.getElementById('mf-kr'), hx = svg.querySelector('.hx'), ha = svg.querySelector('.ha'), hf = svg.querySelector('.hf');
  const base = out.innerHTML;
  const show = i => {
    const X = x(i);
    hx.setAttribute('x1', X); hx.setAttribute('x2', X);
    ha.setAttribute('cx', X); ha.setAttribute('cy', y(KF.a[i])); hf.setAttribute('cx', X); hf.setAttribute('cy', y(KF.f[i]));
    [hx, ha, hf].forEach(e => e.style.opacity = 1);
    out.innerHTML = `<b>${lab(i)}</b> <span class="a">Actual ${KF.a[i].toFixed(1)}%</span> <span class="f">Fitted ${KF.f[i].toFixed(1)}%</span>`;
  };
  const hide = () => { [hx, ha, hf].forEach(e => e.style.opacity = 0); out.innerHTML = base; };
  svg.addEventListener('pointermove', e => {
    const r = svg.getBoundingClientRect(), px = (e.clientX - r.left) * W / r.width;
    show(Math.max(0, Math.min(n - 1, Math.round((px - L) / (W - L - Rt) * (n - 1)))));
  });
  svg.addEventListener('pointerleave', hide);

  // Draw the lines in once the chart scrolls into view.
  if (!MF.still.matches) {
    const paths = [...svg.querySelectorAll('.la, .lf')];
    paths.forEach(p => { const l = p.getTotalLength(); p.style.strokeDasharray = l; p.style.strokeDashoffset = l; });
    new IntersectionObserver((e, o) => {
      if (!e[0].isIntersecting) return;
      paths.forEach((p, k) => { p.style.transition = `stroke-dashoffset 2.4s ${k * 0.25}s ease-out`; p.style.strokeDashoffset = 0; });
      o.disconnect();
    }, { threshold: 0.35 }).observe(svg);
  }
})();

// Migration network chart ------------------------------------------------
(() => {
  const svg = document.getElementById('mf-net');
  if (!svg) return;
  const NS = 'http://www.w3.org/2000/svg';
  const L = ['Jalisco', 'Michoacán', 'Guanajuato', 'Zacatecas', 'Oaxaca'];
  const R = ['Illinois', 'California', 'Texas', 'Arizona', 'New York', 'Georgia'];
  const ly = i => 60 + i * 70, ry = i => 50 + i * 60, LX = 110, RX = 520;
  // [origin, destination, weight]; destination 0 is Illinois.
  const E = [[0,0,3],[0,1,3],[0,2,2],[1,0,3],[1,1,2],[1,4,1],[2,0,2],[2,2,3],[2,5,1],[3,0,2],[3,1,2],[3,2,1],[4,1,3],[4,4,1],[4,3,1]];
  let h = `<text class="hd" x="${LX}" y="18" text-anchor="middle">Mexico</text><text class="hd" x="${RX}" y="18" text-anchor="middle">United States</text>`;
  E.forEach(([a, b, w], i) => {
    const d = `M${LX},${ly(a)} C${(LX + RX) / 2},${ly(a)} ${(LX + RX) / 2},${ry(b)} ${RX},${ry(b)}`;
    h += `<path id="mf-e${i}" d="${d}" fill="none" style="stroke:${b === 0 ? 'var(--mf-red)' : 'var(--mf-blue)'};opacity:${b === 0 ? .85 : .4}" stroke-width="${w * 1.1}"/>`;
  });
  L.forEach((n, i) => h += `<circle cx="${LX}" cy="${ly(i)}" r="6" style="fill:var(--mf-ink)"/><text x="${LX - 14}" y="${ly(i) + 5}" text-anchor="end">${n}</text>`);
  R.forEach((n, i) => h += `<circle cx="${RX}" cy="${ry(i)}" r="${i ? 6 : 9}" style="fill:${i ? 'var(--mf-ink)' : 'var(--mf-red)'}"/><text x="${RX + 16}" y="${ry(i) + 5}" class="${i ? '' : 'il'}">${n}</text>`);
  h += '<g id="mf-pk"></g>';
  svg.innerHTML = h;
  const pk = document.getElementById('mf-pk');
  const P = E.map(([a, b, w], i) => {
    const p = document.getElementById('mf-e' + i), c = document.createElementNS(NS, 'circle');
    c.setAttribute('r', b === 0 ? 4.5 : 3);
    c.style.fill = b === 0 ? 'var(--mf-red)' : 'var(--mf-blue)';
    pk.appendChild(c);
    return [p, p.getTotalLength(), c, Math.random(), .00008 + w * .00002];
  });
  let running = false;
  function place(t) {
    for (const [p, len, c, o, v] of P) {
      const f = MF.still.matches ? .5 : ((t * v + o) % 1), q = p.getPointAtLength(f * len);
      c.setAttribute('cx', q.x); c.setAttribute('cy', q.y);
    }
  }
  function tick(t) { if (!running) return; place(t); requestAnimationFrame(tick); }
  new IntersectionObserver(e => {
    const go = e[0].isIntersecting && !MF.still.matches;
    if (go && !running) { running = true; requestAnimationFrame(tick); }
    if (!go) { running = false; place(performance.now()); }
  }).observe(svg);
})();
