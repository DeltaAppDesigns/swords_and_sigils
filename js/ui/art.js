/* build 2026-06-09d */
/* Procedural canvas art: heraldic sigils (heroes, factions), item icons,
   the journey map, and the fully-drawn hero portrait (race figure + equipped
   weapon + a scene backdrop chosen by the hero's background). No image files. */
window.Art = (function () {
  const TAU = Math.PI * 2;
  function setup(canvas) {
    if (!canvas._init) {
      canvas._css = (parseInt(canvas.getAttribute('width'), 10) || 64);
      canvas._cssH = (parseInt(canvas.getAttribute('height'), 10) || canvas._css);
      const r = window.devicePixelRatio || 2;
      canvas.width = canvas._css * r; canvas.height = canvas._cssH * r;
      canvas.style.width = canvas._css + 'px'; canvas.style.height = canvas._cssH + 'px';
      canvas._r = r; canvas._init = true;
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(canvas._r, 0, 0, canvas._r, 0, 0);
    ctx.clearRect(0, 0, canvas._css, canvas._cssH);
    return { ctx, w: canvas._css, h: canvas._cssH };
  }
  function hexA(hex, a) {
    const n = hex.replace('#', ''); const r = parseInt(n.substr(0, 2), 16), g = parseInt(n.substr(2, 2), 16), b = parseInt(n.substr(4, 2), 16);
    return 'rgba(' + r + ',' + g + ',' + b + ',' + a + ')';
  }

  const FIELDS = ['#7a2f2a', '#2f4a7a', '#3a5e2f', '#5a2d6e', '#7a5a1a', '#2f6e5a', '#5a3a1a', '#444b55', '#6e2f4a'];
  const METALS = ['#d9c27a', '#d7dadf', '#e6c878'];
  const CHARGES = ['sword', 'star', 'skull', 'eye', 'flame', 'moon', 'tower', 'chevron', 'wolf', 'serpent'];

  function shieldPath(ctx, w, h) {
    const m = w * 0.08;
    ctx.beginPath();
    ctx.moveTo(m, m); ctx.lineTo(w - m, m);
    ctx.lineTo(w - m, h * 0.55);
    ctx.quadraticCurveTo(w - m, h - m, w / 2, h - m * 0.6);
    ctx.quadraticCurveTo(m, h - m, m, h * 0.55);
    ctx.closePath();
  }

  function charge(ctx, w, h, kind, color) {
    const cx = w / 2, cy = h * 0.5, s = w * 0.26;
    ctx.save(); ctx.fillStyle = color; ctx.strokeStyle = color; ctx.lineWidth = w * 0.035; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (kind === 'sword') {
      ctx.fillRect(cx - s * 0.1, cy - s, s * 0.2, s * 1.7);
      ctx.fillRect(cx - s * 0.5, cy + s * 0.4, s, s * 0.18);
      ctx.beginPath(); ctx.moveTo(cx, cy - s * 1.3); ctx.lineTo(cx - s * 0.1, cy - s); ctx.lineTo(cx + s * 0.1, cy - s); ctx.fill();
    } else if (kind === 'star') {
      star(ctx, cx, cy, 5, s, s * 0.45); ctx.fill();
    } else if (kind === 'skull') {
      ctx.beginPath(); ctx.arc(cx, cy - s * 0.2, s * 0.7, 0, 7); ctx.fill();
      ctx.fillRect(cx - s * 0.4, cy + s * 0.2, s * 0.8, s * 0.5);
      ctx.fillStyle = '#1c140c'; ctx.beginPath(); ctx.arc(cx - s * 0.3, cy - s * 0.2, s * 0.18, 0, 7); ctx.arc(cx + s * 0.3, cy - s * 0.2, s * 0.18, 0, 7); ctx.fill();
    } else if (kind === 'eye') {
      ctx.beginPath(); ctx.ellipse(cx, cy, s, s * 0.6, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#1c140c'; ctx.beginPath(); ctx.arc(cx, cy, s * 0.3, 0, 7); ctx.fill();
    } else if (kind === 'flame') {
      ctx.beginPath(); ctx.moveTo(cx, cy - s * 1.2); ctx.quadraticCurveTo(cx + s, cy, cx, cy + s); ctx.quadraticCurveTo(cx - s, cy, cx, cy - s * 1.2); ctx.fill();
    } else if (kind === 'moon') {
      ctx.beginPath(); ctx.arc(cx + s * 0.2, cy, s, 0, 7); ctx.fill();
      ctx.fillStyle = '#1c140c'; ctx.beginPath(); ctx.arc(cx + s * 0.7, cy - s * 0.2, s, 0, 7); ctx.fill();
    } else if (kind === 'tower') {
      ctx.fillRect(cx - s * 0.5, cy - s * 0.6, s, s * 1.5);
      ctx.fillRect(cx - s * 0.6, cy - s, s * 0.3, s * 0.4); ctx.fillRect(cx - s * 0.15, cy - s, s * 0.3, s * 0.4); ctx.fillRect(cx + s * 0.3, cy - s, s * 0.3, s * 0.4);
    } else if (kind === 'chevron') {
      ctx.lineWidth = w * 0.08; ctx.beginPath(); ctx.moveTo(cx - s, cy + s * 0.4); ctx.lineTo(cx, cy - s * 0.6); ctx.lineTo(cx + s, cy + s * 0.4); ctx.stroke();
    } else if (kind === 'wolf') {
      ctx.beginPath(); ctx.moveTo(cx - s, cy - s); ctx.lineTo(cx - s * 0.3, cy - s * 0.4); ctx.lineTo(cx, cy - s); ctx.lineTo(cx + s * 0.3, cy - s * 0.4); ctx.lineTo(cx + s, cy - s);
      ctx.lineTo(cx + s * 0.6, cy + s); ctx.lineTo(cx - s * 0.6, cy + s); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#1c140c'; ctx.beginPath(); ctx.arc(cx - s * 0.35, cy, s * 0.13, 0, 7); ctx.arc(cx + s * 0.35, cy, s * 0.13, 0, 7); ctx.fill();
    } else if (kind === 'serpent') {
      ctx.lineWidth = w * 0.07; ctx.beginPath();
      for (let i = 0; i <= 12; i++) { const t = i / 12; const x = cx - s + 2 * s * t; const y = cy + Math.sin(t * Math.PI * 2.5) * s * 0.6; (i === 0 ? ctx.moveTo : ctx.lineTo).call(ctx, x, y); }
      ctx.stroke();
    }
    ctx.restore();
  }
  function star(ctx, cx, cy, points, outer, inner) {
    ctx.beginPath();
    for (let i = 0; i < points * 2; i++) { const r = i % 2 ? inner : outer; const a = (Math.PI / points) * i - Math.PI / 2; ctx[i ? 'lineTo' : 'moveTo'](cx + Math.cos(a) * r, cy + Math.sin(a) * r); }
    ctx.closePath();
  }

  function sigil(canvas, seed, baseColor) {
    const { ctx, w, h } = setup(canvas);
    const rng = RNG('sig:' + seed);
    const fieldA = baseColor || rng.pick(FIELDS), fieldB = rng.pick(FIELDS), metal = rng.pick(METALS);
    shieldPath(ctx, w, h); ctx.save(); ctx.clip();
    ctx.fillStyle = fieldA; ctx.fillRect(0, 0, w, h);
    const div = rng.int(0, 3);
    if (div === 1) { ctx.fillStyle = fieldB; ctx.fillRect(w / 2, 0, w / 2, h); }
    else if (div === 2) { ctx.fillStyle = fieldB; ctx.fillRect(0, h / 2, w, h / 2); }
    else if (div === 3) { ctx.fillStyle = fieldB; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill(); }
    charge(ctx, w, h, rng.pick(CHARGES), metal);
    ctx.restore();
    shieldPath(ctx, w, h); ctx.lineWidth = Math.max(2, w * 0.05); ctx.strokeStyle = '#140e08'; ctx.stroke();
    ctx.lineWidth = Math.max(1, w * 0.025); ctx.strokeStyle = metal; ctx.stroke();
  }

  function itemIcon(canvas, item) {
    const { ctx, w, h } = setup(canvas);
    const cx = w / 2, cy = h / 2, s = w * 0.3, tint = item.tint || '#9aa0a6';
    // backing with a soft inner glow
    const bg = ctx.createRadialGradient(cx, cy, 2, cx, cy, w * 0.7);
    bg.addColorStop(0, '#181016'); bg.addColorStop(1, '#0b0810');
    ctx.fillStyle = bg; roundRect(ctx, 1, 1, w - 2, h - 2, w * 0.16); ctx.fill();
    if (window.Art.drawSprite && window.Art.drawSprite(ctx, 'art/items/' + (item.icon || 'blade'), 3, 3, w - 6, h - 6)) {
      if (item.rarityColor && item.rarityId !== 'common') { ctx.lineWidth = w * 0.06; ctx.strokeStyle = item.rarityColor; roundRect(ctx, 1.5, 1.5, w - 3, h - 3, w * 0.16); ctx.stroke(); }
      return;
    }
    ctx.save(); ctx.fillStyle = tint; ctx.strokeStyle = tint; ctx.lineWidth = w * 0.07; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const ic = item.icon || 'blade';
    if (ic === 'blade' || ic === 'dagger') { const len = ic === 'dagger' ? s * 1.1 : s * 1.7; const g = ctx.createLinearGradient(cx - s * 0.2, 0, cx + s * 0.2, 0); g.addColorStop(0, tint); g.addColorStop(0.5, '#ffffff'); g.addColorStop(1, tint); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(cx, cy - len); ctx.lineTo(cx - s * 0.16, cy + len * 0.4); ctx.lineTo(cx + s * 0.16, cy + len * 0.4); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#6a4a28'; ctx.fillRect(cx - s * 0.5, cy + len * 0.4, s, s * 0.16); ctx.fillRect(cx - s * 0.1, cy + len * 0.5, s * 0.2, s * 0.6); }
    else if (ic === 'axe') { ctx.fillStyle = '#6a4a28'; ctx.fillRect(cx - s * 0.1, cy - s * 1.3, s * 0.2, s * 2.4); ctx.fillStyle = tint; ctx.beginPath(); ctx.moveTo(cx, cy - s); ctx.quadraticCurveTo(cx + s * 1.4, cy - s * 0.6, cx + s, cy + s * 0.2); ctx.lineTo(cx, cy - s * 0.2); ctx.closePath(); ctx.fill(); }
    else if (ic === 'mace') { ctx.fillStyle = '#6a4a28'; ctx.fillRect(cx - s * 0.1, cy - s * 0.4, s * 0.2, s * 1.6); ctx.fillStyle = tint; ctx.beginPath(); ctx.arc(cx, cy - s, s * 0.6, 0, 7); ctx.fill(); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; ctx.beginPath(); ctx.moveTo(cx, cy - s); ctx.lineTo(cx + Math.cos(a) * s, cy - s + Math.sin(a) * s); ctx.lineWidth = w * 0.05; ctx.stroke(); } }
    else if (ic === 'spear') { ctx.fillStyle = '#6a4a28'; ctx.fillRect(cx - s * 0.07, cy - s, s * 0.14, s * 2.3); ctx.fillStyle = tint; ctx.beginPath(); ctx.moveTo(cx, cy - s * 1.4); ctx.lineTo(cx - s * 0.3, cy - s * 0.7); ctx.lineTo(cx + s * 0.3, cy - s * 0.7); ctx.closePath(); ctx.fill(); }
    else if (ic === 'bow') { ctx.beginPath(); ctx.arc(cx + s * 0.3, cy, s * 1.2, Math.PI * 0.6, Math.PI * 1.4); ctx.stroke(); ctx.strokeStyle = '#cfcfcf'; ctx.lineWidth = w * 0.02; ctx.beginPath(); ctx.moveTo(cx - s * 0.6, cy - s * 1.05); ctx.lineTo(cx - s * 0.6, cy + s * 1.05); ctx.stroke(); }
    else if (ic === 'staff') { ctx.fillStyle = '#6a4a28'; ctx.fillRect(cx - s * 0.09, cy - s * 1.2, s * 0.18, s * 2.4); ctx.fillStyle = tint; ctx.beginPath(); ctx.arc(cx, cy - s * 1.3, s * 0.4, 0, 7); ctx.fill(); ctx.fillStyle = hexA('#9bd6ff', 0.5); ctx.beginPath(); ctx.arc(cx, cy - s * 1.3, s * 0.6, 0, 7); ctx.fill(); }
    else if (ic === 'robe') { ctx.beginPath(); ctx.moveTo(cx, cy - s); ctx.lineTo(cx + s, cy + s); ctx.lineTo(cx - s, cy + s); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#0d0a07'; ctx.fillRect(cx - s * 0.1, cy - s * 0.6, s * 0.2, s * 1.4); }
    else if (ic === 'leather' || ic === 'mail' || ic === 'plate') { ctx.beginPath(); ctx.moveTo(cx - s, cy - s); ctx.lineTo(cx + s, cy - s); ctx.lineTo(cx + s, cy + s * 0.3); ctx.quadraticCurveTo(cx, cy + s * 1.2, cx - s, cy + s * 0.3); ctx.closePath(); ctx.fill(); if (ic === 'mail') { ctx.fillStyle = '#0d0a07'; for (let y = -s * 0.6; y < s; y += s * 0.35) for (let x = -s * 0.7; x < s; x += s * 0.35) { ctx.beginPath(); ctx.arc(cx + x, cy + y, s * 0.08, 0, 7); ctx.fill(); } } }
    else if (ic === 'shield') { shieldPath(ctx, w, h); ctx.fill(); }
    else if (ic === 'potion') { ctx.fillStyle = '#cfcfcf'; ctx.fillRect(cx - s * 0.18, cy - s, s * 0.36, s * 0.5); ctx.fillStyle = item.tint || '#d65b5b'; ctx.beginPath(); ctx.moveTo(cx - s * 0.18, cy - s * 0.5); ctx.lineTo(cx + s * 0.18, cy - s * 0.5); ctx.lineTo(cx + s * 0.6, cy + s); ctx.lineTo(cx - s * 0.6, cy + s); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.beginPath(); ctx.ellipse(cx - s * 0.2, cy + s * 0.3, s * 0.12, s * 0.3, 0.5, 0, 7); ctx.fill(); }
    else if (ic === 'scroll') { ctx.fillStyle = '#e6dcc0'; roundRect(ctx, cx - s * 0.7, cy - s, s * 1.4, s * 2, s * 0.2); ctx.fill(); ctx.strokeStyle = item.tint || '#b06f3a'; ctx.lineWidth = w * 0.04; for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(cx - s * 0.4, cy + i * s * 0.4); ctx.lineTo(cx + s * 0.4, cy + i * s * 0.4); ctx.stroke(); } }
    else { ctx.beginPath(); ctx.arc(cx, cy, s, 0, 7); ctx.fill(); }
    ctx.restore();
    // rarity glow border
    if (item.rarityColor && item.rarityId !== 'common') { ctx.lineWidth = w * 0.06; ctx.strokeStyle = item.rarityColor; roundRect(ctx, 1.5, 1.5, w - 3, h - 3, w * 0.16); ctx.stroke(); }
  }

  function roundRect(ctx, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }

  /* ---------- robust CSS width for full-bleed canvases ---------- */
  function fluidWidth(canvas, min) {
    let bw = 0;
    try { bw = canvas.getBoundingClientRect().width; } catch (e) {}
    if (!bw) bw = canvas.clientWidth || (canvas.parentElement && canvas.parentElement.clientWidth) || 0;
    if (!bw) bw = (window.innerWidth || 360) - 28;
    return Math.max(min || 240, Math.round(bw));
  }

  /* ---------- journey map: a parchment trail showing where you are in the saga ---------- */
  const BIOME_TINT = { forest: '#22331f', moor: '#262a30', mountain: '#2c2a28', waste: '#33211a', marsh: '#1f2a26', coast: '#1d2733' };
  const KIND_COLOR = { start: '#8fda9f', town: '#d9c27a', wild: '#7fbf7a', dungeon: '#c0533f', road: '#b8b0c8' };
  function mapGlyph(ctx, kind, x, y, color) {
    ctx.fillStyle = color;
    if (kind === 'town') { ctx.fillRect(x - 3.5, y - 3.5, 7, 7); }
    else if (kind === 'wild') { ctx.beginPath(); ctx.moveTo(x, y - 4.5); ctx.lineTo(x + 4, y + 3.5); ctx.lineTo(x - 4, y + 3.5); ctx.closePath(); ctx.fill(); }
    else if (kind === 'dungeon') { ctx.beginPath(); ctx.arc(x, y, 4.2, 0, TAU); ctx.fill(); ctx.fillStyle = '#1c1530'; ctx.fillRect(x - 2, y - 1, 1.4, 1.4); ctx.fillRect(x + 0.6, y - 1, 1.4, 1.4); }
    else if (kind === 'road') { ctx.beginPath(); ctx.moveTo(x, y - 4); ctx.lineTo(x + 4, y); ctx.lineTo(x, y + 4); ctx.lineTo(x - 4, y); ctx.closePath(); ctx.fill(); }
    else { ctx.beginPath(); ctx.arc(x, y, 4, 0, TAU); ctx.fill(); ctx.strokeStyle = '#0c0a14'; ctx.lineWidth = 1; ctx.stroke(); }
  }
  // old-style single trail (used before any choices, and as a safe fallback)
  function drawLinearMap(ctx, w, h, world, prog) {
    const pad = 14, x0 = pad + 6, x1 = w - pad - 6, midY = h * 0.56, amp = h * 0.22;
    const ptAt = (t) => ({ x: x0 + (x1 - x0) * t, y: midY + Math.sin(t * Math.PI * 2.2 + 0.6) * amp });
    ctx.strokeStyle = '#b78a45'; ctx.lineWidth = 3; if (ctx.setLineDash) ctx.setLineDash([1, 4]); ctx.lineCap = 'round';
    ctx.beginPath(); for (let t = 0; t <= 1.0001; t += 0.02) { const p = ptAt(t); (t === 0 ? ctx.moveTo : ctx.lineTo).call(ctx, p.x, p.y); } ctx.stroke();
    if (ctx.setLineDash) ctx.setLineDash([]);
    const stops = [
      { t: 0, name: world.startPlace, kind: 'town' },
      { t: 0.5, name: (world.wilds && world.wilds[0]) || 'the wilds', kind: 'wild' },
      { t: 1, name: world.finalDungeon, kind: 'dungeon' }
    ];
    ctx.font = '10px -apple-system, sans-serif'; ctx.textAlign = 'center';
    stops.forEach((s) => {
      const p = ptAt(s.t); mapGlyph(ctx, s.kind, p.x, p.y, KIND_COLOR[s.kind] || '#d9c27a');
      ctx.fillStyle = 'rgba(236,230,245,.7)';
      const nm = String(s.name || ''); const label = nm.length > 16 ? nm.slice(0, 15) + '…' : nm;
      ctx.fillText(label, Math.max(28, Math.min(w - 28, p.x)), p.y + (s.t < 0.5 ? 16 : -9));
    });
    const m = ptAt(Math.max(0, Math.min(1, (prog && prog.frac) || 0)));
    ctx.fillStyle = '#5fbf7a'; ctx.beginPath(); ctx.arc(m.x, m.y, 5.5, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#0c0a14'; ctx.lineWidth = 1.5; ctx.stroke();
  }
  // branching trail: where you've been (solid) + the fork ahead (dashed, labelled)
  function drawBranchMap(ctx, w, h, world, route, fork) {
    const pad = 14;
    const combined = [{ kind: 'start', name: world.startPlace }].concat(route);
    const recent = combined.slice(-4), m = recent.length, cy = h * 0.58;
    const leftX = pad + 18, rightX = fork ? w * 0.46 : w * 0.72;
    const stepX = m > 1 ? (rightX - leftX) / (m - 1) : 0;
    const nodes = recent.map((s, i) => ({ x: leftX + stepX * i, y: cy + Math.sin(i * 1.1) * h * 0.1, s: s }));
    ctx.strokeStyle = '#b78a45'; ctx.lineWidth = 3; if (ctx.setLineDash) ctx.setLineDash([]); ctx.lineCap = 'round';
    ctx.beginPath(); nodes.forEach((n, i) => (i ? ctx.lineTo(n.x, n.y) : ctx.moveTo(n.x, n.y))); ctx.stroke();
    const cur = nodes[nodes.length - 1];
    if (fork && fork.length) {
      const fx = w * 0.8;
      fork.forEach((o, i) => {
        const spread = h * 0.46, fy = cy + (fork.length > 1 ? (i - (fork.length - 1) / 2) * (spread / (fork.length - 1)) : 0);
        ctx.strokeStyle = 'rgba(224,162,74,.85)'; ctx.lineWidth = 2.4; if (ctx.setLineDash) ctx.setLineDash([2, 4]);
        ctx.beginPath(); ctx.moveTo(cur.x, cur.y); ctx.quadraticCurveTo((cur.x + fx) / 2, (cur.y + fy) / 2, fx, fy); ctx.stroke();
        if (ctx.setLineDash) ctx.setLineDash([]);
        mapGlyph(ctx, o.kind, fx, fy, KIND_COLOR[o.kind] || '#d9c27a');
        ctx.fillStyle = 'rgba(236,230,245,.92)'; ctx.font = '9px -apple-system, sans-serif'; ctx.textAlign = 'right';
        const nm = String(o.name || ''); const lab = nm.length > 12 ? nm.slice(0, 11) + '…' : nm;
        ctx.fillText(lab, Math.min(w - 4, fx + 24), fy + 3);
      });
      ctx.fillStyle = 'rgba(224,162,74,.9)'; ctx.font = 'italic 9px -apple-system, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('choose your path', (cur.x + w * 0.8) / 2, h - 6);
    } else {
      ctx.strokeStyle = 'rgba(183,138,69,.5)'; ctx.lineWidth = 2.4; if (ctx.setLineDash) ctx.setLineDash([2, 4]);
      ctx.beginPath(); ctx.moveTo(cur.x, cur.y); ctx.lineTo(Math.min(w - pad, cur.x + 44), cur.y); ctx.stroke();
      if (ctx.setLineDash) ctx.setLineDash([]);
    }
    ctx.textAlign = 'center';
    nodes.forEach((n, i) => {
      mapGlyph(ctx, n.s.kind, n.x, n.y, KIND_COLOR[n.s.kind] || '#d9c27a');
      if (i === 0 || i === nodes.length - 1) {
        ctx.fillStyle = 'rgba(236,230,245,.6)'; ctx.font = '9px -apple-system, sans-serif';
        const nm = String(n.s.name || ''); const lab = nm.length > 10 ? nm.slice(0, 9) + '…' : nm;
        ctx.fillText(lab, Math.max(24, Math.min(w - 24, n.x)), n.y + (i % 2 ? -9 : 16));
      }
    });
    ctx.fillStyle = '#5fbf7a'; ctx.beginPath(); ctx.arc(cur.x, cur.y, 6, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#0c0a14'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = '#8fda9f'; ctx.beginPath(); ctx.moveTo(cur.x, cur.y - 10); ctx.lineTo(cur.x - 4, cur.y - 16); ctx.lineTo(cur.x + 4, cur.y - 16); ctx.closePath(); ctx.fill();
  }
  function journeyMap(canvas, world, prog, height) {
    if (!canvas || !world) return;
    const r = window.devicePixelRatio || 2;
    const cssW = fluidWidth(canvas, 240);
    const cssH = height || 132;
    canvas.width = Math.round(cssW * r); canvas.height = Math.round(cssH * r);
    canvas.style.width = cssW + 'px'; canvas.style.height = cssH + 'px';
    const ctx = canvas.getContext('2d'); ctx.setTransform(r, 0, 0, r, 0, 0);
    const rng = RNG('map:' + world.seed);
    const w = cssW, h = cssH, pad = 14;
    const tint = BIOME_TINT[world.biome && world.biome.id] || '#241a36';
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#1c1530'); g.addColorStop(1, tint);
    ctx.fillStyle = g; roundRect(ctx, 0, 0, w, h, 10); ctx.fill();
    ctx.save(); roundRect(ctx, 0, 0, w, h, 10); ctx.clip();
    ctx.fillStyle = 'rgba(255,255,255,.04)';
    for (let i = 0; i < 40; i++) { const x = rng.float(6, w - 6), y = rng.float(6, h - 6); ctx.beginPath(); ctx.arc(x, y, rng.float(1, 3), 0, TAU); ctx.fill(); }
    const route = (prog && prog.route) || [], fork = (prog && prog.fork) || null;
    if (route.length || fork) drawBranchMap(ctx, w, h, world, route, fork);
    else drawLinearMap(ctx, w, h, world, prog);
    ctx.textAlign = 'left'; ctx.fillStyle = '#8fda9f'; ctx.font = 'bold 12px -apple-system, sans-serif';
    ctx.fillText(String(world.realm || ''), pad, 16);
    ctx.fillStyle = 'rgba(169,157,192,.9)'; ctx.font = '10px -apple-system, sans-serif';
    ctx.fillText((prog && prog.label) || '', pad, 28);
    ctx.restore();
    if (!canvas._healed) {
      const real = (canvas.parentElement && canvas.parentElement.clientWidth) || 0;
      if (real > 10 && Math.abs(real - cssW) > 24) { canvas._healed = true; requestAnimationFrame(() => { canvas._healed = false; journeyMap(canvas, world, prog, height); }); }
    }
  }

  /* ---------- character portrait: fixed race figure + equipped weapon + scene backdrop ---------- */
  const RACE_LOOK = {
    human:    { skin: '#d8a77a', sh: '#a87a54', hair: '#5a3a22', w: 1.0, ears: false, beard: false, horns: false },
    elf:      { skin: '#e7d0b6', sh: '#bda58c', hair: '#d8d2c0', w: 0.86, ears: true, beard: false, horns: false },
    dwarf:    { skin: '#cf9968', sh: '#a06f44', hair: '#9a4a2a', w: 1.22, ears: false, beard: true, horns: false },
    halfling: { skin: '#d8a878', sh: '#a87a50', hair: '#6b3a1c', w: 0.82, ears: false, beard: false, horns: false, curly: true },
    half_orc: { skin: '#7fa45c', sh: '#587538', hair: '#2a2218', w: 1.3, ears: false, beard: false, horns: false, tusks: true },
    ashborn:  { skin: '#b5564a', sh: '#7d342c', hair: '#1c1620', w: 1.0, ears: false, beard: false, horns: true, ember: true }
  };
  const ARMOR_COL = { robe: null, leather: '#7a5634', mail: '#9aa0a8', plate: '#c2c8d0' };

  /* scene backdrops keyed by background id — soldier=battlefield, scholar=library, etc. */
  function backdrop(ctx, w, h, bgId) {
    const SKY = {
      soldier: ['#3a2326', '#732f2c'], outlander: ['#16241a', '#2f5230'], scholar: ['#1a1f33', '#2f2c4a'],
      thief: ['#12141c', '#23263a'], acolyte: ['#1d2340', '#3a3a6a'], noble: ['#241433', '#4a2a64'],
      sailor: ['#10243a', '#1f5a73'], hermit: ['#1a1726', '#39324a'], entertainer: ['#2a1020', '#5e2444'],
      smith: ['#241510', '#5e2e16'], urchin: ['#181a22', '#30364a'], witch_kin: ['#1a1030', '#3a1c55']
    };
    const t = SKY[bgId] || ['#1d1530', '#2e2244'];
    const sky = ctx.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, t[0]); sky.addColorStop(1, t[1]);
    ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);
    const horizon = h * 0.66;
    ctx.save();
    const S = (a) => 'rgba(0,0,0,' + a + ')';

    if (bgId === 'soldier') { // battlefield: distant banners, spears, smoke, scorched ground
      ctx.fillStyle = 'rgba(255,140,60,.12)'; ctx.beginPath(); ctx.arc(w * 0.5, horizon, w * 0.5, 0, TAU); ctx.fill();
      ctx.strokeStyle = S(.4); ctx.lineWidth = 2;
      for (let i = 0; i < 9; i++) { const x = (i + 0.5) * w / 9, hh = horizon - (8 + (i % 3) * 7); ctx.beginPath(); ctx.moveTo(x, horizon); ctx.lineTo(x, hh); ctx.stroke(); if (i % 2) { ctx.fillStyle = S(.45); ctx.fillRect(x, hh, 7, 5); } }
      ctx.fillStyle = '#2a1614'; ctx.fillRect(0, horizon, w, h - horizon);
    } else if (bgId === 'outlander' || bgId === 'hermit') { // forest / wild ridge
      ctx.fillStyle = S(.32);
      for (let i = 0; i < 6; i++) { const x = i * w / 5, peak = horizon - (18 + (i % 2) * 14); ctx.beginPath(); ctx.moveTo(x - w * 0.12, horizon); ctx.lineTo(x, peak); ctx.lineTo(x + w * 0.12, horizon); ctx.fill(); }
      ctx.fillStyle = bgId === 'hermit' ? '#23202e' : '#1c2a18'; ctx.fillRect(0, horizon, w, h - horizon);
    } else if (bgId === 'scholar') { // library shelves + window
      ctx.fillStyle = S(.28); for (let y = 10; y < horizon; y += 12) ctx.fillRect(8, y, w - 16, 7);
      ctx.fillStyle = 'rgba(180,200,255,.10)'; ctx.fillRect(w * 0.62, 12, w * 0.26, horizon - 22);
      ctx.fillStyle = '#1a1626'; ctx.fillRect(0, horizon, w, h - horizon);
    } else if (bgId === 'thief' || bgId === 'urchin') { // night rooftops / alley
      ctx.fillStyle = 'rgba(220,220,160,.5)'; ctx.beginPath(); ctx.arc(w * 0.78, h * 0.22, w * 0.07, 0, TAU); ctx.fill();
      ctx.fillStyle = S(.4); for (let x = 0; x < w; x += w * 0.22) { const bh = 24 + ((x / 30 | 0) % 3) * 12; ctx.fillRect(x, horizon - bh, w * 0.18, bh); }
      ctx.fillStyle = '#15171f'; ctx.fillRect(0, horizon, w, h - horizon);
    } else if (bgId === 'acolyte') { // temple arches + holy light
      ctx.strokeStyle = 'rgba(255,240,200,.22)'; ctx.lineWidth = 3;
      [0.28, 0.5, 0.72].forEach((fx) => { ctx.beginPath(); ctx.arc(w * fx, horizon, w * 0.12, Math.PI, 0); ctx.stroke(); });
      const lr = ctx.createLinearGradient(0, 0, 0, horizon); lr.addColorStop(0, 'rgba(255,240,200,.16)'); lr.addColorStop(1, 'rgba(255,240,200,0)'); ctx.fillStyle = lr; ctx.fillRect(w * 0.4, 0, w * 0.2, horizon);
      ctx.fillStyle = '#201d3a'; ctx.fillRect(0, horizon, w, h - horizon);
    } else if (bgId === 'noble') { // throne hall drapes + crest
      ctx.fillStyle = '#5a1d2a'; ctx.fillRect(0, 0, w * 0.16, horizon); ctx.fillRect(w * 0.84, 0, w * 0.16, horizon);
      ctx.fillStyle = 'rgba(202,162,74,.5)'; ctx.beginPath(); ctx.arc(w / 2, h * 0.26, w * 0.1, 0, TAU); ctx.fill();
      ctx.fillStyle = '#2a1838'; ctx.fillRect(0, horizon, w, h - horizon);
    } else if (bgId === 'sailor') { // ship deck + sea + sail
      ctx.fillStyle = 'rgba(255,255,255,.10)'; ctx.beginPath(); ctx.moveTo(w * 0.5, 8); ctx.lineTo(w * 0.78, horizon - 6); ctx.lineTo(w * 0.5, horizon - 6); ctx.fill();
      ctx.strokeStyle = 'rgba(180,210,235,.5)'; ctx.lineWidth = 2; for (let y = horizon; y < h; y += 7) { ctx.beginPath(); for (let x = 0; x <= w; x += 8) { const yy = y + Math.sin(x * 0.2 + y) * 2.5; (x === 0 ? ctx.moveTo : ctx.lineTo).call(ctx, x, yy); } ctx.stroke(); }
    } else if (bgId === 'smith') { // forge glow + anvil
      const fg = ctx.createRadialGradient(w / 2, horizon, 4, w / 2, horizon, w * 0.5); fg.addColorStop(0, 'rgba(255,140,40,.5)'); fg.addColorStop(1, 'rgba(255,140,40,0)'); ctx.fillStyle = fg; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#1c130c'; ctx.fillRect(0, horizon, w, h - horizon);
    } else if (bgId === 'entertainer') { // stage curtains + footlights
      ctx.fillStyle = '#5e1d34'; ctx.fillRect(0, 0, w * 0.14, h); ctx.fillRect(w * 0.86, 0, w * 0.14, h);
      ctx.fillStyle = 'rgba(255,220,120,.5)'; for (let i = 1; i < 6; i++) { ctx.beginPath(); ctx.arc(i * w / 6, h - 4, 3, 0, TAU); ctx.fill(); }
      ctx.fillStyle = '#241026'; ctx.fillRect(0, horizon, w, h - horizon);
    } else if (bgId === 'witch_kin') { // rune circle + dark wood
      ctx.strokeStyle = 'rgba(176,111,224,.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(w / 2, h * 0.3, w * 0.26, 0, TAU); ctx.stroke();
      ctx.fillStyle = '#caa24a'; for (let i = 0; i < 7; i++) { const a = i / 7 * TAU, x = w / 2 + Math.cos(a) * w * 0.26, y = h * 0.3 + Math.sin(a) * w * 0.26; ctx.beginPath(); ctx.arc(x, y, 2, 0, TAU); ctx.fill(); }
      ctx.fillStyle = '#1c1430'; ctx.fillRect(0, horizon, w, h - horizon);
    } else { ctx.fillStyle = S(.22); ctx.fillRect(0, horizon, w, h - horizon); }

    // soft top light + vignette so the figure pops
    const vg = ctx.createRadialGradient(w / 2, h * 0.42, h * 0.2, w / 2, h * 0.5, w * 0.8);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.45)');
    ctx.fillStyle = vg; ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }

  function portrait(canvas, hero) {
    const r = window.devicePixelRatio || 2;
    const cssW = fluidWidth(canvas, 150);
    const cssH = 200;
    canvas.width = Math.round(cssW * r); canvas.height = Math.round(cssH * r);
    canvas.style.width = cssW + 'px'; canvas.style.height = cssH + 'px';
    const ctx = canvas.getContext('2d'); ctx.setTransform(r, 0, 0, r, 0, 0);
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    const w = cssW, h = cssH, cx = w / 2;
    backdrop(ctx, w, h, hero.bgId);

    const look = RACE_LOOK[hero.raceId] || RACE_LOOK.human;
    const bw = 46 * look.w, baseY = h - 8, hipY = baseY - 4;
    const armor = hero.equipment.armor, armorBase = armor ? armor.base : null;
    const armorCol = (armorBase && ARMOR_COL[armorBase] !== undefined) ? ARMOR_COL[armorBase] : null;
    const cloth = armor ? (armor.tint || '#6a4f8a') : '#6a4f8a';
    const headR = 20, headY = h * 0.32, shoulderY = headY + headR + 6;

    // ground shadow
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(cx, baseY - 1, bw * 0.6, 6, 0, 0, TAU); ctx.fill();

    // weapon behind body for polearms/bows so it reads as held
    const wpn = hero.equipment.weapon;
    if (wpn && (wpn.icon === 'bow' || wpn.icon === 'staff' || wpn.icon === 'spear')) drawHeldWeapon(ctx, cx + bw * 0.52, baseY, wpn);

    // torso / armor (shaded trapezoid bust)
    const base = armorCol || cloth;
    const tg = ctx.createLinearGradient(cx - bw * 0.5, 0, cx + bw * 0.5, 0);
    tg.addColorStop(0, shade(base, -0.32)); tg.addColorStop(0.5, base); tg.addColorStop(1, shade(base, -0.5));
    ctx.fillStyle = tg;
    ctx.beginPath();
    ctx.moveTo(cx - bw * 0.42, shoulderY); ctx.lineTo(cx + bw * 0.42, shoulderY);
    ctx.lineTo(cx + bw * 0.5, hipY); ctx.lineTo(cx - bw * 0.5, hipY); ctx.closePath(); ctx.fill();
    // rim light
    ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(cx - bw * 0.42, shoulderY); ctx.lineTo(cx - bw * 0.5, hipY); ctx.stroke();
    // shoulders
    ctx.fillStyle = shade(base, -0.1); [-1, 1].forEach((d) => { ctx.beginPath(); ctx.ellipse(cx + d * bw * 0.42, shoulderY + 2, bw * 0.16, bw * 0.13, 0, 0, TAU); ctx.fill(); });
    // armor texture
    if (armorBase === 'mail') { ctx.fillStyle = 'rgba(0,0,0,.22)'; for (let y = shoulderY + 6; y < hipY; y += 6) for (let x = cx - bw * 0.36; x < cx + bw * 0.36; x += 6) { ctx.beginPath(); ctx.arc(x, y, 1.5, 0, TAU); ctx.fill(); } }
    else if (armorBase === 'plate') { ctx.strokeStyle = 'rgba(255,255,255,.22)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(cx, shoulderY); ctx.lineTo(cx, hipY); ctx.stroke(); ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.moveTo(cx - bw * 0.3, shoulderY + 12); ctx.lineTo(cx + bw * 0.3, shoulderY + 12); ctx.stroke(); }
    else if (!armorBase || armorBase === 'robes' || armorCol === null) { ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fillRect(cx - 3, shoulderY, 6, hipY - shoulderY); ctx.fillStyle = hexA(cloth, 0.5); ctx.fillRect(cx - bw * 0.46, shoulderY + 4, 3, hipY - shoulderY - 6); }
    // shield on left arm
    if (hero.equipment.shield) { ctx.save(); ctx.translate(cx - bw * 0.66 - 6, shoulderY + 6); ctx.scale(0.46, 0.46); shieldPath(ctx, 44, 50); const sc = hero.equipment.shield.tint || '#9a7a3a'; const sg = ctx.createLinearGradient(0, 0, 44, 50); sg.addColorStop(0, shade(sc, 0.15)); sg.addColorStop(1, shade(sc, -0.3)); ctx.fillStyle = sg; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#3a2a14'; ctx.stroke(); ctx.restore(); }
    // melee weapon in front of body
    if (wpn && !(wpn.icon === 'bow' || wpn.icon === 'staff' || wpn.icon === 'spear')) drawHeldWeapon(ctx, cx + bw * 0.5 + 4, baseY, wpn);

    // neck + head (shaded sphere)
    ctx.fillStyle = shade(look.skin, -0.2); ctx.fillRect(cx - 6, shoulderY - 9, 12, 11);
    const hg = ctx.createRadialGradient(cx - headR * 0.35, headY - headR * 0.35, 2, cx, headY, headR);
    hg.addColorStop(0, shade(look.skin, 0.12)); hg.addColorStop(1, look.sh || shade(look.skin, -0.3));
    ctx.fillStyle = hg; ctx.beginPath(); ctx.arc(cx, headY, headR, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,.12)'; ctx.beginPath(); ctx.ellipse(cx, headY + headR * 0.5, headR * 0.7, headR * 0.4, 0, 0, Math.PI); ctx.fill(); // jaw shadow
    // ears (elf)
    if (look.ears) { ctx.fillStyle = look.skin; [-1, 1].forEach((s) => { ctx.beginPath(); ctx.moveTo(cx + s * headR * 0.9, headY - 2); ctx.lineTo(cx + s * (headR + 8), headY - 11); ctx.lineTo(cx + s * headR * 0.9, headY + 6); ctx.closePath(); ctx.fill(); }); }
    // horns (ashborn)
    if (look.horns) { ctx.fillStyle = '#2a1c1c'; [-1, 1].forEach((s) => { ctx.beginPath(); ctx.moveTo(cx + s * headR * 0.6, headY - headR * 0.7); ctx.quadraticCurveTo(cx + s * (headR + 11), headY - headR * 1.9, cx + s * (headR + 2), headY - headR * 2.2); ctx.lineTo(cx + s * headR * 0.4, headY - headR * 0.6); ctx.closePath(); ctx.fill(); }); }
    // hair
    ctx.fillStyle = look.hair; ctx.beginPath(); ctx.arc(cx, headY - 3, headR + 1, Math.PI * 1.03, Math.PI * 1.97); ctx.fill();
    if (look.curly) { for (let i = 0; i < 7; i++) { const a = Math.PI + i / 6 * Math.PI; ctx.beginPath(); ctx.arc(cx + Math.cos(a) * headR, headY - 4 + Math.sin(a) * headR * 0.5, 4.2, 0, TAU); ctx.fill(); } }
    // brow + eyes
    ctx.fillStyle = look.ember ? '#ffcf6a' : '#26211c';
    ctx.beginPath(); ctx.arc(cx - 6.5, headY + 1, 2.3, 0, TAU); ctx.arc(cx + 6.5, headY + 1, 2.3, 0, TAU); ctx.fill();
    if (look.ember) { ctx.fillStyle = 'rgba(255,180,60,.4)'; ctx.beginPath(); ctx.arc(cx - 6.5, headY + 1, 4.5, 0, TAU); ctx.arc(cx + 6.5, headY + 1, 4.5, 0, TAU); ctx.fill(); }
    ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(cx - 10, headY - 4); ctx.lineTo(cx - 3, headY - 5); ctx.moveTo(cx + 3, headY - 5); ctx.lineTo(cx + 10, headY - 4); ctx.stroke();
    // tusks (half-orc)
    if (look.tusks) { ctx.fillStyle = '#e8e0cf'; [-1, 1].forEach((s) => { ctx.beginPath(); ctx.moveTo(cx + s * 5, headY + 9); ctx.lineTo(cx + s * 7, headY + 15); ctx.lineTo(cx + s * 3, headY + 10); ctx.closePath(); ctx.fill(); }); }
    // beard (dwarf)
    if (look.beard) { ctx.fillStyle = look.hair; ctx.beginPath(); ctx.moveTo(cx - headR * 0.8, headY + 4); ctx.quadraticCurveTo(cx, headY + headR * 2.0, cx + headR * 0.8, headY + 4); ctx.lineTo(cx + headR * 0.6, headY + headR); ctx.lineTo(cx - headR * 0.6, headY + headR); ctx.closePath(); ctx.fill(); }

    // belt potion if carrying a heal consumable
    const pot = (hero.inventory || []).find((x) => x.use && x.use.heal);
    if (pot) { const px = cx - bw * 0.34; ctx.fillStyle = '#cfcfcf'; ctx.fillRect(px, hipY - 12, 6, 4); ctx.fillStyle = pot.tint || '#d65b5b'; ctx.beginPath(); ctx.moveTo(px, hipY - 8); ctx.lineTo(px + 6, hipY - 8); ctx.lineTo(px + 8, hipY); ctx.lineTo(px - 2, hipY); ctx.closePath(); ctx.fill(); }

    // nameplate
    ctx.fillStyle = 'rgba(12,10,20,.62)'; ctx.fillRect(0, h - 18, w, 18);
    ctx.fillStyle = '#ece6f5'; ctx.font = 'bold 11px -apple-system, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(hero.raceName + ' ' + hero.className, cx, h - 5);

    if (!canvas._healed) {
      const real = (canvas.parentElement && canvas.parentElement.clientWidth) || 0;
      if (real > 10 && Math.abs(real - cssW) > 24) { canvas._healed = true; requestAnimationFrame(() => { canvas._healed = false; portrait(canvas, hero); }); }
    }
  }

  function shade(hex, amt) {
    const n = hex.replace('#', ''); let r = parseInt(n.substr(0, 2), 16), g = parseInt(n.substr(2, 2), 16), b = parseInt(n.substr(4, 2), 16);
    const f = (v) => Math.max(0, Math.min(255, Math.round(v + (amt < 0 ? v * amt : (255 - v) * amt))));
    return 'rgb(' + f(r) + ',' + f(g) + ',' + f(b) + ')';
  }

  function drawHeldWeapon(ctx, x, baseY, wpn) {
    const tint = wpn.tint || '#b9c0c8', ic = wpn.icon || 'blade';
    ctx.save(); ctx.fillStyle = tint; ctx.strokeStyle = tint; ctx.lineWidth = 3; ctx.lineCap = 'round';
    const steel = (a, b) => { const g = ctx.createLinearGradient(x - 4, 0, x + 4, 0); g.addColorStop(0, shade(tint, -0.2)); g.addColorStop(0.5, '#ffffff'); g.addColorStop(1, shade(tint, -0.4)); return g; };
    if (ic === 'blade' || ic === 'dagger') { const len = ic === 'dagger' ? 28 : 50; ctx.fillStyle = '#6a4a28'; ctx.fillRect(x - 2, baseY - 14, 4, 12); ctx.fillStyle = steel(); ctx.beginPath(); ctx.moveTo(x, baseY - 14 - len); ctx.lineTo(x - 3.5, baseY - 14); ctx.lineTo(x + 3.5, baseY - 14); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#caa24a'; ctx.fillRect(x - 7, baseY - 16, 14, 3); }
    else if (ic === 'staff') { ctx.fillStyle = '#6a4a28'; ctx.fillRect(x - 2.5, baseY - 64, 5, 64); ctx.fillStyle = tint; ctx.beginPath(); ctx.arc(x, baseY - 66, 6, 0, TAU); ctx.fill(); ctx.fillStyle = hexA('#9bd6ff', 0.55); ctx.beginPath(); ctx.arc(x, baseY - 66, 10, 0, TAU); ctx.fill(); }
    else if (ic === 'bow') { ctx.strokeStyle = '#6a4a28'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(x + 8, baseY - 32, 32, Math.PI * 0.55, Math.PI * 1.45); ctx.stroke(); ctx.strokeStyle = '#cfcfcf'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x - 5, baseY - 60); ctx.lineTo(x - 5, baseY - 4); ctx.stroke(); }
    else if (ic === 'axe') { ctx.fillStyle = '#6a4a28'; ctx.fillRect(x - 2, baseY - 54, 4, 54); ctx.fillStyle = steel(); ctx.beginPath(); ctx.moveTo(x, baseY - 48); ctx.quadraticCurveTo(x + 24, baseY - 42, x + 15, baseY - 26); ctx.lineTo(x, baseY - 34); ctx.closePath(); ctx.fill(); }
    else if (ic === 'mace') { ctx.fillStyle = '#6a4a28'; ctx.fillRect(x - 2, baseY - 46, 4, 46); ctx.fillStyle = tint; ctx.beginPath(); ctx.arc(x, baseY - 50, 8, 0, TAU); ctx.fill(); ctx.fillStyle = shade(tint, -0.3); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; ctx.beginPath(); ctx.moveTo(x, baseY - 50); ctx.lineTo(x + Math.cos(a) * 11, baseY - 50 + Math.sin(a) * 11); ctx.lineWidth = 2.5; ctx.strokeStyle = tint; ctx.stroke(); } }
    else if (ic === 'spear') { ctx.fillStyle = '#6a4a28'; ctx.fillRect(x - 1.5, baseY - 68, 3, 68); ctx.fillStyle = steel(); ctx.beginPath(); ctx.moveTo(x, baseY - 76); ctx.lineTo(x - 4, baseY - 62); ctx.lineTo(x + 4, baseY - 62); ctx.closePath(); ctx.fill(); }
    else { ctx.fillStyle = '#6a4a28'; ctx.fillRect(x - 2, baseY - 42, 4, 42); }
    ctx.restore();
  }

  return { sigil, itemIcon, journeyMap, portrait };
})();
