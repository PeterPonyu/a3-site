/* The plate on the front page: 20 residues by the 76 positions of human ubiquitin.
   Everything here is public and textbook: BLOSUM62, residue volumes (Zamyatnin 1972), hydropathy (Kyte and Doolittle 1982),
   strands and helices from the header of PDB entry 1UBQ. No score of a model is used or shown. */
(() => {
  const SEQ = 'MQIFVKTLTGKTITLEVEPSDTIENVKAKIQDKEGIPPDQQRLIFAGKQLEDGRTLSDYNIQKESTLHLVLRLRGG', N = SEQ.length;
  const SHEET = [[1, 7], [10, 17], [40, 45], [48, 50], [64, 72]], HELIX = [[23, 34], [56, 59]];

  /* BLOSUM62 as it is printed: lower triangle, order A R N D C Q E G H I L K M F P S T W Y V */
  const ORDER = 'ARNDCQEGHILKMFPSTWYV';
  const B62 = `4
-1 5
-2 0 6
-2 -2 1 6
0 -3 -3 -3 9
-1 1 0 0 -3 5
-1 0 0 2 -4 2 5
0 -2 0 -1 -3 -2 -2 6
-2 0 1 -1 -3 0 0 -2 8
-1 -3 -3 -3 -1 -3 -3 -4 -3 4
-1 -2 -3 -4 -1 -2 -3 -4 -3 2 4
-1 2 0 -1 -3 1 1 -2 -1 -3 -2 5
-1 -1 -2 -3 -1 0 -2 -3 -2 1 2 -1 5
-2 -3 -3 -3 -2 -3 -3 -3 -1 0 0 -3 0 6
-1 -2 -2 -1 -3 -1 -1 -2 -2 -3 -3 -1 -2 -4 7
1 -1 1 0 -1 0 0 0 -1 -2 -2 0 -1 -2 -1 4
0 -1 0 -1 -1 -1 -1 -2 -2 -1 -1 -1 -1 -2 -1 1 5
-3 -3 -4 -4 -2 -2 -3 -2 -2 -3 -2 -3 -1 1 -4 -3 -2 11
-2 -2 -2 -3 -2 -1 -2 -3 2 -1 -1 -2 -1 3 -3 -2 -2 2 7
0 -3 -3 -3 -1 -2 -2 -3 -3 3 1 -2 1 -1 -2 -2 0 -3 -1 4`.split('\n').map((r) => r.split(' ').map(Number));
  const blosum = (a, b) => { const i = ORDER.indexOf(a), j = ORDER.indexOf(b); return i >= j ? B62[i][j] : B62[j][i]; };

  /* short name, name, volume in cubic angstrom, hydropathy, charge at pH 7 */
  const AA = {
    A: ['Ala', 'alanine', 88.6, 1.8, 0], R: ['Arg', 'arginine', 173.4, -4.5, 1], N: ['Asn', 'asparagine', 114.1, -3.5, 0], D: ['Asp', 'aspartate', 111.1, -3.5, -1],
    C: ['Cys', 'cysteine', 108.5, 2.5, 0], Q: ['Gln', 'glutamine', 143.8, -3.5, 0], E: ['Glu', 'glutamate', 138.4, -3.5, -1], G: ['Gly', 'glycine', 60.1, -0.4, 0],
    H: ['His', 'histidine', 153.2, -3.2, 0], I: ['Ile', 'isoleucine', 166.7, 4.5, 0], L: ['Leu', 'leucine', 166.7, 3.8, 0], K: ['Lys', 'lysine', 168.6, -3.9, 1],
    M: ['Met', 'methionine', 162.9, 1.9, 0], F: ['Phe', 'phenylalanine', 189.9, 2.8, 0], P: ['Pro', 'proline', 112.7, -1.6, 0], S: ['Ser', 'serine', 89.0, -0.8, 0],
    T: ['Thr', 'threonine', 116.1, -0.7, 0], W: ['Trp', 'tryptophan', 227.8, -0.9, 0], Y: ['Tyr', 'tyrosine', 193.6, -1.3, 0], V: ['Val', 'valine', 140.0, 4.2, 0],
  };
  const CLASSES = [['pos', 'Positive', 'KRH'], ['neg', 'Negative', 'DE'], ['pol', 'Polar', 'STCNQ'], ['aro', 'Aromatic', 'FYW'], ['ali', 'Aliphatic', 'GAPVLIM']];
  const ROWS = CLASSES.flatMap(([, , s]) => [...s]), klass = (a) => CLASSES.find((c) => c[2].includes(a))[0], className = (a) => CLASSES.find((c) => c[2].includes(a))[1].toLowerCase();

  /* Skeletal formulas on one backbone. Atom: x,y,role+label (b backbone, s side chain, x chain goes on). Bond: i-j, = double. */
  const MOL = {
    G: '-13,-8,bNH -26,0,x 0,0,b 13,-8,b 13,-22,bO 26,0,x|0-1 0-2 2-3 3-4= 3-5',
    A: '-13,-8,bNH -26,0,x 0,0,b 0,15,s 13,-8,b 13,-22,bO 26,0,x|0-1 0-2 2-3 2-4 4-5= 4-6',
    P: '-13,-8,bN -24,-18,x 0,0,b -3,15,s -18,16,s -24,2,s 13,-8,b 13,-22,bO 26,0,x|0-1 0-2 2-3 3-4 4-5 2-6 6-7= 6-8 5-0',
    V: '-13,-8,bNH -26,0,x 0,0,b 0,15,s 13,22,s -13,22,s 13,-8,b 13,-22,bO 26,0,x|0-1 0-2 2-3 3-4 3-5 2-6 6-7= 6-8',
    L: '-13,-8,bNH -26,0,x 0,0,b 0,15,s 13,22,s 13,38,s 26,15,s 13,-8,b 13,-22,bO 26,0,x|0-1 0-2 2-3 3-4 4-5 4-6 2-7 7-8= 7-9',
    I: '-13,-8,bNH -26,0,x 0,0,b 0,15,s 13,22,s -13,22,s -13,38,s 13,-8,b 13,-22,bO 26,0,x|0-1 0-2 2-3 3-4 3-5 5-6 2-7 7-8= 7-9',
    M: '-13,-8,bNH -26,0,x 0,0,b 0,15,s 13,22,s 13,38,sS 26,45,s 13,-8,b 13,-22,bO 26,0,x|0-1 0-2 2-3 3-4 4-5 5-6 2-7 7-8= 7-9',
    F: '-13,-8,bNH -26,0,x 0,0,b 0,15,s 13,22,s 13,38,s 26,45,s 39,38,s 39,22,s 26,15,s 13,-8,b 13,-22,bO 26,0,x|0-1 0-2 2-3 3-4 4-5= 5-6 6-7= 7-8 8-9= 2-10 10-11= 10-12 9-4',
    Y: '-13,-8,bNH -26,0,x 0,0,b 0,15,s 13,22,s 13,38,s 26,45,s 39,38,s 52,45,sOH 39,22,s 26,15,s 13,-8,b 13,-22,bO 26,0,x|0-1 0-2 2-3 3-4 4-5 5-6= 6-7 7-8 7-9= 9-10 2-11 11-12= 11-13 10-4=',
    W: '-13,-8,bNH -26,0,x 0,0,b 0,15,s 13,22,s 27,16,s 37,28,sNH 29,40,s 34,55,s 24,66,s 9,63,s 4,49,s 15,37,s 13,-8,b 13,-22,bO 26,0,x|0-1 0-2 2-3 3-4 4-5= 5-6 6-7 7-8= 8-9 9-10= 10-11 11-12= 2-13 13-14= 13-15 12-4 12-7',
    S: '-13,-8,bNH -26,0,x 0,0,b 0,15,s 13,22,sOH 13,-8,b 13,-22,bO 26,0,x|0-1 0-2 2-3 3-4 2-5 5-6= 5-7',
    T: '-13,-8,bNH -26,0,x 0,0,b 0,15,s -13,22,sOH 13,22,s 13,-8,b 13,-22,bO 26,0,x|0-1 0-2 2-3 3-4 3-5 2-6 6-7= 6-8',
    C: '-13,-8,bNH -26,0,x 0,0,b 0,15,s 13,22,sSH 13,-8,b 13,-22,bO 26,0,x|0-1 0-2 2-3 3-4 2-5 5-6= 5-7',
    N: '-13,-8,bNH -26,0,x 0,0,b 0,15,s 13,22,s 13,38,sNH2 26,15,sO 13,-8,b 13,-22,bO 26,0,x|0-1 0-2 2-3 3-4 4-5 4-6= 2-7 7-8= 7-9',
    Q: '-13,-8,bNH -26,0,x 0,0,b 0,15,s 13,22,s 13,38,s 26,45,sNH2 0,45,sO 13,-8,b 13,-22,bO 26,0,x|0-1 0-2 2-3 3-4 4-5 5-6 5-7= 2-8 8-9= 8-10',
    D: '-13,-8,bNH -26,0,x 0,0,b 0,15,s 13,22,s 13,38,sO- 26,15,sO 13,-8,b 13,-22,bO 26,0,x|0-1 0-2 2-3 3-4 4-5 4-6= 2-7 7-8= 7-9',
    E: '-13,-8,bNH -26,0,x 0,0,b 0,15,s 13,22,s 13,38,s 26,45,sO- 0,45,sO 13,-8,b 13,-22,bO 26,0,x|0-1 0-2 2-3 3-4 4-5 5-6 5-7= 2-8 8-9= 8-10',
    K: '-13,-8,bNH -26,0,x 0,0,b 0,15,s 13,22,s 13,38,s 26,45,s 26,60,sNH3+ 13,-8,b 13,-22,bO 26,0,x|0-1 0-2 2-3 3-4 4-5 5-6 6-7 2-8 8-9= 8-10',
    R: '-13,-8,bNH -26,0,x 0,0,b 0,15,s 13,22,s 13,38,s 26,45,sNH 26,60,s 39,68,sNH2 13,68,sNH2+ 13,-8,b 13,-22,bO 26,0,x|0-1 0-2 2-3 3-4 4-5 5-6 6-7 7-8 7-9= 2-10 10-11= 10-12',
    H: '-13,-8,bNH -26,0,x 0,0,b 0,15,s 13,22,s 27,16,s 37,28,sNH 29,40,s 15,37,sN 13,-8,b 13,-22,bO 26,0,x|0-1 0-2 2-3 3-4 4-5= 5-6 6-7 7-8= 2-9 9-10= 9-11 8-4',
  };

  const $ = (s) => document.querySelector(s), box = $('#matrix'), over = $('#overview'); if (!box) return;
  const minus = (v, d = 0) => (v < 0 ? '−' : '') + Math.abs(v).toFixed(d), sq = (x, y, s) => `M${x} ${y}h${s}v${s}h${-s}z`;
  const cap = (s) => s[0].toUpperCase() + s.slice(1);
  let pick = { p: 44, a: 'A' }, show = pick, geo = null, first = 37;

  /* ---- the matrix. Wide screens show all 76 columns, small ones a window that the strip above it moves */
  const side = (score, c) => { const l = Math.min(score, 3) + 4, m = Math.floor((c - 1) / 2); return c - 2 * Math.round(m * (1 - l / 7)); };
  function draw() {
    const W = box.clientWidth, all = W >= 940; if (!W) return;
    const names = all ? 92 : 22, n = all ? N : Math.floor((W - names) / 20), c = Math.floor((W - names) / n), r = all ? c + 2 : 19, gap = 5;
    const L = W - c * n, T = 66, a = all ? 1 : first = Math.max(1, Math.min(N - n + 1, first)), b = a + n - 1, X = (p) => L + (p - a) * c;
    const Y = {}; let y = T; CLASSES.forEach(([, , s]) => { for (const q of s) { Y[q] = y; y += r; } y += gap; }); const H = y - gap;
    let o = ''; const path = {}; 
    for (const [k, name, s] of CLASSES) {
      o += `<rect class="g ${k}" x="${L}" y="${Y[s[0]]}" width="${c * n}" height="${s.length * r}"/>`;
      if (all) o += `<text class="cls" x="0" y="${Y[s[0]] + 13}">${name}</text>`;
      for (const q of s) o += `<text class="row t-${k}" data-r="${q}" x="${L - 9}" y="${Y[q] + r / 2 + 5}" text-anchor="end">${q}</text>`;
    }
    for (let p = a; p <= b; p++) for (const q of ROWS) {
      const w = SEQ[p - 1], k = q === w ? 'wt' : klass(q), s = q === w ? c : side(blosum(w, q), c), dy = q === w ? r : s;
      path[k] = (path[k] || '') + (q === w ? `M${X(p) + .5} ${Y[q]}h${c - 1}v${r}h${1 - c}z` : sq(X(p) + (c - s) / 2, Y[q] + (r - s) / 2, s));
    }
    for (const k in path) o += `<path class="s ${k}" d="${path[k]}"/>`;
    /* sequence, numbers, strands and helices above */
    for (let p = a; p <= b; p++) {
      const w = SEQ[p - 1], k = klass(w); o += `<rect class="s ${k}" x="${X(p) + .5}" y="${T - 28}" width="${c - 1}" height="21"/><text class="seq on-${k}" x="${X(p) + c / 2}" y="${T - 12.5}" text-anchor="middle">${w}</text>`;
      if (p === 1 || p % 10 === 0 || (p === N && all)) o += `<text class="num" x="${X(p) + c / 2}" y="11" text-anchor="middle">${p}</text>`;
    }
    const clip = (u, v) => [Math.max(u, a), Math.min(v, b)], S = 24;
    o += `<line class="chain" x1="${L}" x2="${W}" y1="${S}" y2="${S}"/>`;
    for (const [u, v] of SHEET) { const [i, j] = clip(u, v); if (i > j) continue; const x0 = X(i), x1 = X(j) + c, h = Math.min(12, x1 - x0); o += `<path class="ss" d="M${x0} ${S - 5}H${x1 - h}V${S - 9}L${x1} ${S}L${x1 - h} ${S + 9}V${S + 5}H${x0}z"/>`; }
    for (const [u, v] of HELIX) { const [i, j] = clip(u, v); if (i > j) continue; const x0 = X(i), x1 = X(j) + c, m = Math.max(1, Math.round((x1 - x0) / 27)), w = (x1 - x0) / m; let d = `M${x0} ${S + 7}`; for (let t = 0; t < m; t++) d += `l${w * .5} -14l${w * .5} 14`; o += `<rect class="veil" x="${x0}" y="${S - 9}" width="${x1 - x0}" height="18"/><path class="coil" d="${d}"/>`; }
    o += `<g class="cross"><rect id="xc" class="hair"/><rect id="xr" class="hair"/><rect id="xx" class="hit"/><rect id="xt" class="tag"/><text id="xn" class="tagt" text-anchor="middle" y="11"></text></g>`;
    box.innerHTML = `<svg width="${W}" height="${H + 2}" viewBox="0 0 ${W} ${H + 2}" aria-hidden="true">${o}</svg>`;
    geo = { W, L, T, H, c, r, a, b, n, X, Y, all }; box.dataset.mode = all ? 'all' : 'window';
    if (!all) strip(); over.hidden = all; pins(); mark();
  }
  function strip() {
    const W = over.clientWidth || box.clientWidth, w = W / N, h = 2.6; let o = '', y = 0;
    for (const [k, , s] of CLASSES) { o += `<rect class="g ${k}" x="0" y="${y}" width="${W}" height="${s.length * h}"/>`; for (const q of s) { let d = ''; for (let p = 0; p < N; p++) if (SEQ[p] === q) d += `M${p * w} ${y}h${w}v${h}h${-w}z`; o += `<path class="s wt" d="${d}"/>`; y += h; } y += 1.5; }
    over.innerHTML = `<svg width="${W}" height="${y + 6}" viewBox="-1 -3 ${W + 2} ${y + 6}" aria-hidden="true">${o}<rect class="frame" x="${(geo.a - 1) * w}" y="-2" width="${geo.n * w}" height="${y + 2}"/></svg>`;
  }
  /* two residues of the same kind in very different places: labels that hang from their columns */
  function pins() {
    document.querySelectorAll('.pin').forEach((e) => { const p = +e.dataset.pin; if (geo.all) { const x = geo.X(p) + geo.c / 2; e.style.left = x + 'px'; } else e.style.left = ''; });
  }
  function mark() {
    const { X, Y, c, r, L, W, T, H, a, b } = geo, { p, a: q } = show, set = (id, at) => { const e = document.getElementById(id); for (const k in at) e.setAttribute(k, at[k]); };
    const out = p < a || p > b, x = X(p), y = Y[q]; box.querySelector('.cross').style.display = out ? 'none' : ''; if (out) return;
    set('xc', { x: x - 1, y: T - 29, width: c + 2, height: H - T + 30 }); set('xr', { x: L - 1, y: y - 1, width: W - L + 1, height: r + 2 }); set('xx', { x: x - 2, y: y - 2, width: c + 4, height: r + 4 });
    set('xt', { x: x + c / 2 - 12, y: -1, width: 24, height: 15 }); set('xn', { x: x + c / 2 }); $('#xn').textContent = p;
    box.querySelectorAll('.row').forEach((e) => e.classList.toggle('on', e.dataset.r === q));
  }

  /* ---- what the picked square means */
  function formula(a, box4) {
    const [A, B] = MOL[a].split('|'), at = A.split(' ').map((s) => { const [x, y, l] = s.split(','); return { x: +x, y: -y, role: l[0], lab: l.slice(1) }; });
    const bd = B.split(' ').map((s) => { const m = /(\d+)-(\d+)(=?)/.exec(s); return [+m[1], +m[2], m[3] ? 2 : 1]; }), near = at.map(() => []); bd.forEach(([i, j]) => { near[i].push(j); near[j].push(i); });
    const k = klass(a); let o = '', txt = '';
    for (const [i, j, two] of bd) {
      const p = at[i], q = at[j], l = Math.hypot(q.x - p.x, q.y - p.y), ux = (q.x - p.x) / l, uy = (q.y - p.y) / l, c0 = p.lab ? 5.4 : 0, c1 = q.lab ? 5.4 : 0;
      const cls = p.role === 'x' || q.role === 'x' ? 'open' : p.role === 'b' && q.role === 'b' ? 'back' : `sidec k-${k}`;
      const line = (dx, dy, cut) => `<line class="${cls}" x1="${(p.x + ux * (c0 + cut) + dx).toFixed(1)}" y1="${(p.y + uy * (c0 + cut) + dy).toFixed(1)}" x2="${(q.x - ux * (c1 + cut) + dx).toFixed(1)}" y2="${(q.y - uy * (c1 + cut) + dy).toFixed(1)}"/>`;
      if (two === 1) o += line(0, 0, 0);
      else if (near[i].length === 1 || near[j].length === 1) o += line(-uy * 1.7, ux * 1.7, 0) + line(uy * 1.7, -ux * 1.7, 0);
      else { const m = [...near[i], ...near[j]].filter((t) => t !== i && t !== j).map((t) => at[t]), mx = m.reduce((s, t) => s + t.x, 0) / m.length - (p.x + q.x) / 2, my = m.reduce((s, t) => s + t.y, 0) / m.length - (p.y + q.y) / 2, g = Math.sign(-uy * mx + ux * my) || 1; o += line(0, 0, 0) + line(-uy * 3.2 * g, ux * 3.2 * g, 2.2); }
    }
    at.forEach((p, i) => {
      if (!p.lab) return; const m = /^([A-Z])(H?)(\d?)([+-]?)$/.exec(p.lab), to = at[near[i][0]], left = p.role === 's' && to.x > p.x + 4 && near[i].length === 1;
      const h = m[2] ? `H${m[3] ? `<tspan class="sub" dy="2.4">${m[3]}</tspan><tspan dy="-2.4">\u200b</tspan>` : ''}` : '', ch = m[4] ? `<tspan class="sub" dy="-4">${m[4] === '-' ? '−' : '+'}</tspan>` : '';
      const cl = p.role === 'b' ? 'lab' : `lab t-${k}`;
      if (p.role === 'b' && m[2]) txt += `<text class="lab" x="${p.x}" y="${p.y + 3.2}" text-anchor="middle">N</text><text class="lab" x="${p.x}" y="${p.y + 12}" text-anchor="middle">H</text>`;
      else if (near[i].length > 1 && m[2]) txt += `<text class="${cl}" x="${p.x - 3}" y="${p.y + 3.2}">${m[1]}${h}</text>`;
      else txt += left ? `<text class="${cl}" x="${p.x + 3}" y="${p.y + 3.2}" text-anchor="end">${h}${m[1]}${ch}</text>` : `<text class="${cl}" x="${p.x - 3}" y="${p.y + 3.2}">${m[1]}${h}${ch}</text>`;
    });
    return `<svg viewBox="${box4}" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${o}${txt}</svg>`;
  }
  /* one frame for the two formulas, so that they are drawn to the same scale */
  function frame(...two) { let r = 34, t = 40; for (const a of two) for (const s of MOL[a].split('|')[0].split(' ')) { const [x, y, l] = s.split(','); r = Math.max(r, +x + 4 + 6 * Math.max(0, l.length - 2)); t = Math.max(t, +y + 7); } return `-34 ${-t} ${r + 34} ${t + 27}`; }
  function scale(el, col, lo, hi, ticks, from, to) {
    const W = el.clientWidth || 520, pad = 12, X = (v) => pad + (v - lo) / (hi - lo) * (W - 2 * pad), h = 15, lev = []; let o = '';
    const pos = Object.keys(AA).sort((a, b) => AA[a][col] - AA[b][col]).map((a) => { const x = X(AA[a][col]); let l = 0; while (lev[l] !== undefined && lev[l] > x - 13) l++; lev[l] = x; return [a, x, l]; });
    const top = Math.max(...pos.map((t) => t[2])) + 1, B = top * h + 5;
    for (const t of ticks) o += `<line class="tick" x1="${X(t)}" x2="${X(t)}" y1="${B}" y2="${B + 5}"/><text class="num" x="${X(t)}" y="${B + 17}" text-anchor="middle">${minus(t)}</text>`;
    o += `<line class="axis" x1="0" x2="${W}" y1="${B}" y2="${B}"/>`;
    const u = X(AA[from][col]), v = X(AA[to][col]);
    if (Math.abs(u - v) > 1) { const g = Math.sign(v - u); o += `<path class="move" d="M${u} ${B}H${v - g * 7}"/><path class="head" d="M${v} ${B}l${-g * 9} -5v10z"/>`; }
    for (const [a, x, l] of pos) { const y = B - 4 - l * h, on = a === from || a === to, k = klass(a); o += on ? `<rect class="s ${a === from ? 'wt' : k}" x="${x - 7}" y="${y - 12}" width="14" height="15"/><text class="let ${a === from ? 'on-wt' : 'on-' + k}" x="${x}" y="${y}" text-anchor="middle">${a}</text>` : `<text class="let t-${k}" x="${x}" y="${y}" text-anchor="middle">${a}</text>`; }
    el.innerHTML = `<svg width="${W}" height="${B + 20}" viewBox="0 0 ${W} ${B + 20}" aria-hidden="true">${o}</svg>`;
  }
  const charge = (a) => a === 'H' ? 'about 0' : AA[a][4] > 0 ? '+1' : AA[a][4] < 0 ? '−1' : '0';
  function read() {
    const { p, a: to } = show, w = SEQ[p - 1], same = w === to, s = blosum(w, to);
    $('#code').innerHTML = `<span class="t-${klass(w)}">${w}</span>${p}<span class="t-${klass(to)}">${to}</span>`;
    $('#say').textContent = same ? `${cap(AA[w][1])} ${p} stays as it is` : `${cap(AA[w][1])} ${p} becomes ${AA[to][1]}`;
    const f4 = frame(w, to); $('#from').innerHTML = formula(w, f4); $('#to').innerHTML = formula(to, f4);
    $('#from-name').innerHTML = `<b>${cap(AA[w][1])}</b> ${className(w)}`; $('#to-name').innerHTML = `<b>${cap(AA[to][1])}</b> ${className(to)}`;
    scale($('#vol'), 2, 55, 235, [60, 100, 150, 200], w, to); scale($('#hyd'), 3, -4.8, 4.8, [-4, -2, 0, 2, 4], w, to);
    const d = (c, n) => `${minus(AA[w][c], n)} to ${minus(AA[to][c], n)}`; $('#vol-n').textContent = d(2, 1); $('#hyd-n').textContent = d(3, 1);
    $('#chg-n').textContent = charge(w) === charge(to) ? `stays ${charge(w)}` : `${charge(w)} to ${charge(to)}`; $('#b62-n').textContent = minus(s);
    document.querySelectorAll('#key li').forEach((e) => e.classList.toggle('on', !same && +e.dataset.v === s));
    if (document.activeElement !== $('#pos')) $('#pos').value = p; $('#res').value = to;
  }
  const update = () => { mark(); read(); };
  function choose(p, a, tell = true) {
    pick = show = { p: Math.max(1, Math.min(N, p)), a }; if (!geo.all && (pick.p < geo.a || pick.p > geo.b)) { first = pick.p - (geo.n >> 1); draw(); }
    update(); if (tell) { const w = SEQ[pick.p - 1]; $('#live').textContent = w === a ? '' : `${cap(AA[w][1])} ${pick.p} becomes ${AA[a][1]}. BLOSUM62 ${minus(blosum(w, a))}. Volume ${AA[w][2]} to ${AA[a][2]} cubic ångström. Hydropathy ${minus(AA[w][3], 1)} to ${minus(AA[a][3], 1)}.`; }
  }

  /* ---- pointer, keys and fields */
  const at = (e) => { const b = box.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top, { L, c, r, a, n, T, H, Y } = geo; if (x < L || y < T - 30 || y > H + 2) return null; const p = a + Math.min(n - 1, Math.floor((x - L) / c)); let q = show.a; if (y >= T) for (const k of ROWS) if (y >= Y[k]) q = k; return { p, a: q }; };
  box.addEventListener('pointermove', (e) => { if (e.pointerType === 'touch') return; const t = at(e); if (t && (t.p !== show.p || t.a !== show.a)) { show = t; update(); } });
  box.addEventListener('pointerleave', () => { if (show !== pick) { show = pick; update(); } });
  box.addEventListener('click', (e) => { const t = at(e); if (t) choose(t.p, t.a); });
  box.addEventListener('keydown', (e) => {
    const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!d || e.ctrlKey || e.metaKey || e.altKey) return; e.preventDefault();
    choose(pick.p + d[0], ROWS[Math.max(0, Math.min(19, ROWS.indexOf(pick.a) + d[1]))]);
  });
  const slide = (e) => { const b = over.getBoundingClientRect(); first = Math.round((e.clientX - b.left) / b.width * N - geo.n / 2) + 1; draw(); };
  over.addEventListener('pointerdown', (e) => { over.setPointerCapture(e.pointerId); slide(e); }); over.addEventListener('pointermove', (e) => { if (over.hasPointerCapture(e.pointerId)) slide(e); });
  $('#res').innerHTML = CLASSES.map(([, name, s]) => `<optgroup label="${name}">${[...s].map((a) => `<option value="${a}">${a}  ${AA[a][1]}</option>`).join('')}</optgroup>`).join('');
  $('#res').addEventListener('change', (e) => choose(pick.p, e.target.value));
  $('#pos').addEventListener('input', (e) => { const v = Math.round(+e.target.value); if (v >= 1 && v <= N) choose(v, pick.a); }); $('#pos').addEventListener('blur', (e) => { e.target.value = pick.p; });
  document.querySelectorAll('[data-step]').forEach((b) => b.addEventListener('click', () => { choose(pick.p + +b.dataset.step, pick.a); $('#pos').value = pick.p; }));
  document.querySelectorAll('[data-pick]').forEach((b) => b.addEventListener('click', () => { const m = /(\d+)([A-Z])/.exec(b.dataset.pick); choose(+m[1], m[2]); $('#pos').value = pick.p; if (b.dataset.go) $('#plate').scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }));

  let last = 0; new ResizeObserver(() => { const w = box.clientWidth; if (w && w !== last) { last = w; draw(); read(); } }).observe(box);
  draw(); read(); document.fonts?.ready.then(() => { draw(); read(); });
  window.plate = { SEQ, ORDER, blosum, AA, choose };
})();
