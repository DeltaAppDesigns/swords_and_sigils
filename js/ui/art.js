/* build 2026-06-09a */
/* Procedural canvas art: heraldic sigils (heroes, factions, foes) and item icons. */
window.Art = (function () {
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
    // backing
    ctx.fillStyle = '#0d0a07'; roundRect(ctx, 1, 1, w - 2, h - 2, w * 0.16); ctx.fill();
    ctx.save(); ctx.fillStyle = tint; ctx.strokeStyle = tint; ctx.lineWidth = w * 0.07; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const ic = item.icon || 'blade';
    if (ic === 'blade' || ic === 'dagger') { const len = ic === 'dagger' ? s * 1.1 : s * 1.7; ctx.beginPath(); ctx.moveTo(cx, cy - len); ctx.lineTo(cx - s * 0.16, cy + len * 0.4); ctx.lineTo(cx + s * 0.16, cy + len * 0.4); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#6a4a28'; ctx.fillRect(cx - s * 0.5, cy + len * 0.4, s, s * 0.16); ctx.fillRect(cx - s * 0.1, cy + len * 0.5, s * 0.2, s * 0.6); }
    else if (ic === 'axe') { ctx.fillStyle = '#6a4a28'; ctx.fillRect(cx - s * 0.1, cy - s * 1.3, s * 0.2, s * 2.4); ctx.fillStyle = tint; ctx.beginPath(); ctx.moveTo(cx, cy - s); ctx.quadraticCurveTo(cx + s * 1.4, cy - s * 0.6, cx + s, cy + s * 0.2); ctx.lineTo(cx, cy - s * 0.2); ctx.closePath(); ctx.fill(); }
    else if (ic === 'mace') { ctx.fillStyle = '#6a4a28'; ctx.fillRect(cx - s * 0.1, cy - s * 0.4, s * 0.2, s * 1.6); ctx.fillStyle = tint; ctx.beginPath(); ctx.arc(cx, cy - s, s * 0.6, 0, 7); ctx.fill(); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; ctx.beginPath(); ctx.moveTo(cx, cy - s); ctx.lineTo(cx + Math.cos(a) * s, cy - s + Math.sin(a) * s); ctx.lineWidth = w * 0.05; ctx.stroke(); } }
    else if (ic === 'spear') { ctx.fillStyle = '#6a4a28'; ctx.fillRect(cx - s * 0.07, cy - s, s * 0.14, s * 2.3); ctx.fillStyle = tint; ctx.beginPath(); ctx.moveTo(cx, cy - s * 1.4); ctx.lineTo(cx - s * 0.3, cy - s * 0.7); ctx.lineTo(cx + s * 0.3, cy - s * 0.7); ctx.closePath(); ctx.fill(); }
    else if (ic === 'bow') { ctx.beginPath(); ctx.arc(cx + s * 0.3, cy, s * 1.2, Math.PI * 0.6, Math.PI * 1.4); ctx.stroke(); ctx.strokeStyle = '#cfcfcf'; ctx.lineWidth = w * 0.02; ctx.beginPath(); ctx.moveTo(cx - s * 0.6, cy - s * 1.05); ctx.lineTo(cx - s * 0.6, cy + s * 1.05); ctx.stroke(); }
    else if (ic === 'staff') { ctx.fillStyle = '#6a4a28'; ctx.fillRect(cx - s * 0.09, cy - s * 1.2, s * 0.18, s * 2.4); ctx.fillStyle = tint; ctx.beginPath(); ctx.arc(cx, cy - s * 1.3, s * 0.4, 0, 7); ctx.fill(); }
    else if (ic === 'robe') { ctx.beginPath(); ctx.moveTo(cx, cy - s); ctx.lineTo(cx + s, cy + s); ctx.lineTo(cx - s, cy + s); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#0d0a07'; ctx.fillRect(cx - s * 0.1, cy - s * 0.6, s * 0.2, s * 1.4); }
    else if (ic === 'leather' || ic === 'mail' || ic === 'plate') { ctx.beginPath(); ctx.moveTo(cx - s, cy - s); ctx.lineTo(cx + s, cy - s); ctx.lineTo(cx + s, cy + s * 0.3); ctx.quadraticCurveTo(cx, cy + s * 1.2, cx - s, cy + s * 0.3); ctx.closePath(); ctx.fill(); if (ic === 'mail') { ctx.fillStyle = '#0d0a07'; for (let y = -s * 0.6; y < s; y += s * 0.35) for (let x = -s * 0.7; x < s; x += s * 0.35) { ctx.beginPath(); ctx.arc(cx + x, cy + y, s * 0.08, 0, 7); ctx.fill(); } } }
    else if (ic === 'shield') { shieldPath(ctx, w, h); ctx.fill(); }
    else if (ic === 'potion') { ctx.fillStyle = '#cfcfcf'; ctx.fillRect(cx - s * 0.18, cy - s, s * 0.36, s * 0.5); ctx.fillStyle = item.tint || '#d65b5b'; ctx.beginPath(); ctx.moveTo(cx - s * 0.18, cy - s * 0.5); ctx.lineTo(cx + s * 0.18, cy - s * 0.5); ctx.lineTo(cx + s * 0.6, cy + s); ctx.lineTo(cx - s * 0.6, cy + s); ctx.closePath(); ctx.fill(); }
    else if (ic === 'scroll') { ctx.fillStyle = '#e6dcc0'; roundRect(ctx, cx - s * 0.7, cy - s, s * 1.4, s * 2, s * 0.2); ctx.fill(); ctx.strokeStyle = item.tint || '#b06f3a'; ctx.lineWidth = w * 0.04; for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(cx - s * 0.4, cy + i * s * 0.4); ctx.lineTo(cx + s * 0.4, cy + i * s * 0.4); ctx.stroke(); } }
    else { ctx.beginPath(); ctx.arc(cx, cy, s, 0, 7); ctx.fill(); }
    ctx.restore();
    // rarity glow border
    if (item.rarityColor && item.rarityId !== 'common') { ctx.lineWidth = w * 0.06; ctx.strokeStyle = item.rarityColor; roundRect(ctx, 1.5, 1.5, w - 3, h - 3, w * 0.16); ctx.stroke(); }
  }

  function roundRect(ctx, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }

  /* ---------- journey map: a parchment trail showing where you are in the saga ---------- */
  const BIOME_TINT = { forest: '#22331f', moor: '#262a30', mountain: '#2c2a28', waste: '#33211a', marsh: '#1f2a26', coast: '#1d2733' };
  function journeyMap(canvas, world, prog, height) {
    const r = window.devicePixelRatio || 2;
    const cssW = Math.max(240, (canvas.parentElement ? canvas.parentElement.clientWidth : 320) - 0);
    const cssH = height || 132;
    canvas.width = Math.round(cssW * r); canvas.height = Math.round(cssH * r);
    canvas.style.width = cssW + 'px'; canvas.style.height = cssH + 'px';
    const ctx = canvas.getContext('2d'); ctx.setTransform(r, 0, 0, r, 0, 0);
    const rng = RNG('map:' + world.seed);
    const w = cssW, h = cssH, pad = 14;

    // parchment field, tinted by biome
    const tint = BIOME_TINT[world.biome.id] || '#241a36';
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#1c1530'); g.addColorStop(1, tint);
    ctx.fillStyle = g; roundRect(ctx, 0, 0, w, h, 10); ctx.fill();
    // faint terrain speckle (trees/hills) behind the trail
    ctx.fillStyle = 'rgba(255,255,255,.04)';
    for (let i = 0; i < 40; i++) { const x = rng.float(6, w - 6), y = rng.float(6, h - 6); ctx.beginPath(); ctx.arc(x, y, rng.float(1, 3), 0, 7); ctx.fill(); }

    // the trail: a gentle sine from start (left) to the final dungeon (right)
    const x0 = pad + 6, x1 = w - pad - 6, midY = h * 0.56, amp = h * 0.22;
    const ptAt = (t) => ({ x: x0 + (x1 - x0) * t, y: midY + Math.sin(t * Math.PI * 2.2 + 0.6) * amp });
    ctx.strokeStyle = '#b78a45'; ctx.lineWidth = 3; ctx.setLineDash && ctx.setLineDash([1, 4]); ctx.lineCap = 'round';
    ctx.beginPath(); for (let t = 0; t <= 1.0001; t += 0.02) { const p = ptAt(t); (t === 0 ? ctx.moveTo : ctx.lineTo).call(ctx, p.x, p.y); } ctx.stroke();
    if (ctx.setLineDash) ctx.setLineDash([]);

    // waypoint nodes: start town, a couple of wilds/dungeons, the final dungeon
    const stops = [
      { t: 0, name: world.startPlace, kind: 'town' },
      { t: 0.34, name: world.wilds[0], kind: 'wild' },
      { t: 0.66, name: (world.places[1] && world.places[1].name) || world.wilds[1] || world.dungeons[1], kind: 'town' },
      { t: 1, name: world.finalDungeon, kind: 'skull' }
    ];
    ctx.font = '10px -apple-system, sans-serif'; ctx.textAlign = 'center';
    stops.forEach((s) => {
      const p = ptAt(s.t);
      ctx.fillStyle = s.kind === 'skull' ? '#c0533f' : '#d9c27a';
      if (s.kind === 'town') { ctx.fillRect(p.x - 3, p.y - 3, 6, 6); }
      else if (s.kind === 'wild') { ctx.beginPath(); ctx.moveTo(p.x, p.y - 4); ctx.lineTo(p.x + 3.5, p.y + 3); ctx.lineTo(p.x - 3.5, p.y + 3); ctx.closePath(); ctx.fill(); }
      else { ctx.beginPath(); ctx.arc(p.x, p.y, 4, 0, 7); ctx.fill(); ctx.fillStyle = '#1c1530'; ctx.fillRect(p.x - 2, p.y - 1, 1.4, 1.4); ctx.fillRect(p.x + 0.6, p.y - 1, 1.4, 1.4); }
      ctx.fillStyle = 'rgba(236,230,245,.7)';
      const label = s.name.length > 16 ? s.name.slice(0, 15) + '…' : s.name;
      ctx.fillText(label, Math.max(28, Math.min(w - 28, p.x)), p.y + (s.t < 0.5 ? 16 : -9));
    });

    // "you are here" marker
    const m = ptAt(Math.max(0, Math.min(1, prog.frac)));
    ctx.fillStyle = '#5fbf7a'; ctx.beginPath(); ctx.arc(m.x, m.y, 5.5, 0, 7); ctx.fill();
    ctx.strokeStyle = '#0c0a14'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = '#8fda9f'; ctx.beginPath(); ctx.moveTo(m.x, m.y - 9); ctx.lineTo(m.x - 4, m.y - 15); ctx.lineTo(m.x + 4, m.y - 15); ctx.closePath(); ctx.fill();

    // header: realm + current act/label
    ctx.textAlign = 'left'; ctx.fillStyle = '#8fda9f'; ctx.font = 'bold 12px -apple-system, sans-serif';
    ctx.fillText(world.realm, pad, 16);
    ctx.fillStyle = 'rgba(169,157,192,.9)'; ctx.font = '10px -apple-system, sans-serif';
    ctx.fillText(prog.label || '', pad, 28);
  }

  /* ---------- character portrait: race figure + background backdrop + equipped gear ---------- */
  const RACE_LOOK = {
    human:    { skin: '#d8a77a', hair: '#5a3a22', w: 1.0, ears: false, beard: false, horns: false },
    elf:      { skin: '#e7d0b6', hair: '#d8d2c0', w: 0.86, ears: true, beard: false, horns: false },
    dwarf:    { skin: '#cf9968', hair: '#9a4a2a', w: 1.22, ears: false, beard: true, horns: false },
    halfling: { skin: '#d8a878', hair: '#6b3a1c', w: 0.82, ears: false, beard: false, horns: false, curly: true },
    half_orc: { skin: '#7fa45c', hair: '#2a2218', w: 1.3, ears: false, beard: false, horns: false, tusks: true },
    ashborn:  { skin: '#b5564a', hair: '#1c1620', w: 1.0, ears: false, beard: false, horns: true, ember: true }
  };
  const ARMOR_COL = { robe: null, leather: '#7a5634', mail: '#9aa0a8', plate: '#c2c8d0' };

  function backdrop(ctx, w, h, bgId, seed) {
    const rng = RNG('bd:' + bgId + seed);
    const themes = {
      soldier:    ['#3a2326', '#5a3338'], outlander: ['#1f2f1c', '#33502c'], scholar: ['#1e2336', '#33304a'],
      thief:      ['#1b1c22', '#2c2d36'], acolyte:   ['#23203a', '#3a3258'], noble:   ['#2a1a3a', '#46295e'],
      sailor:     ['#16273a', '#244a63'], hermit:    ['#211d2e', '#332b44'], entertainer: ['#3a1a2a', '#5e2a44'],
      smith:      ['#2a1c14', '#52301a'], urchin:    ['#222530', '#34394a'], witch_kin: ['#241433', '#3e2055']
    };
    const t = themes[bgId] || ['#1d1530', '#2e2244'];
    const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, t[0]); g.addColorStop(1, t[1]);
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    ctx.save(); ctx.globalAlpha = 0.5;
    const c1 = 'rgba(255,255,255,.10)', c2 = 'rgba(0,0,0,.18)';
    if (bgId === 'scholar') { ctx.fillStyle = c2; for (let y = 8; y < h * 0.7; y += 9) ctx.fillRect(8, y, w - 16, 5); } // bookshelves
    else if (bgId === 'soldier') { ctx.strokeStyle = '#caa24a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(w * 0.2, 6); ctx.lineTo(w * 0.8, h * 0.7); ctx.moveTo(w * 0.8, 6); ctx.lineTo(w * 0.2, h * 0.7); ctx.stroke(); } // crossed spears
    else if (bgId === 'outlander' || bgId === 'hermit') { ctx.fillStyle = c2; for (let i = 0; i < 5; i++) { const x = (i + 0.5) * w / 5; ctx.beginPath(); ctx.moveTo(x, h * 0.7); ctx.lineTo(x - 12, h * 0.7); ctx.lineTo(x, h * 0.3); ctx.lineTo(x + 12, h * 0.7); ctx.fill(); } } // trees
    else if (bgId === 'noble') { ctx.fillStyle = '#caa24a'; ctx.beginPath(); ctx.arc(w / 2, h * 0.3, w * 0.12, 0, 7); ctx.fill(); } // crest
    else if (bgId === 'acolyte') { ctx.strokeStyle = c1; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(w / 2, h * 0.2, w * 0.25, Math.PI, 0); ctx.stroke(); } // arch
    else if (bgId === 'sailor') { ctx.strokeStyle = c1; ctx.lineWidth = 2; for (let y = h * 0.45; y < h * 0.7; y += 8) { ctx.beginPath(); for (let x = 0; x <= w; x += 8) { const yy = y + Math.sin(x * 0.2) * 3; (x === 0 ? ctx.moveTo : ctx.lineTo).call(ctx, x, yy); } ctx.stroke(); } } // waves
    else if (bgId === 'smith') { ctx.fillStyle = 'rgba(230,120,40,.35)'; ctx.beginPath(); ctx.arc(w / 2, h * 0.75, w * 0.3, 0, 7); ctx.fill(); } // forge glow
    else if (bgId === 'witch_kin') { ctx.fillStyle = '#caa24a'; for (let i = 0; i < 6; i++) { const a = i / 6 * 7, x = w / 2 + Math.cos(a) * w * 0.3, y = h * 0.3 + Math.sin(a) * h * 0.18; ctx.beginPath(); ctx.arc(x, y, 2, 0, 7); ctx.fill(); } } // runes
    else if (bgId === 'thief' || bgId === 'urchin') { ctx.fillStyle = c2; for (let x = 0; x < w; x += 14) for (let y = 0; y < h * 0.7; y += 8) ctx.fillRect(x + 1, y + 1, 12, 6); } // bricks/rooftops
    else if (bgId === 'entertainer') { ctx.fillStyle = '#7a2a3a'; ctx.fillRect(0, 0, 12, h); ctx.fillRect(w - 12, 0, 12, h); } // curtains
    ctx.restore();
  }

  function portrait(canvas, hero) {
    const r = window.devicePixelRatio || 2;
    const cssW = Math.max(150, (canvas.parentElement ? canvas.parentElement.clientWidth : 180));
    const cssH = 188;
    canvas.width = Math.round(cssW * r); canvas.height = Math.round(cssH * r);
    canvas.style.width = cssW + 'px'; canvas.style.height = cssH + 'px';
    const ctx = canvas.getContext('2d'); ctx.setTransform(r, 0, 0, r, 0, 0);
    const w = cssW, h = cssH, cx = w / 2;
    backdrop(ctx, w, h, hero.bgId, hero.sigilSeed || 1);

    const look = RACE_LOOK[hero.raceId] || RACE_LOOK.human;
    const bw = 46 * look.w, baseY = h - 6, hipY = baseY - 4;
    const armor = hero.equipment.armor, armorBase = armor ? armor.base : null;
    const armorCol = (armorBase && ARMOR_COL[armorBase] !== undefined) ? ARMOR_COL[armorBase] : null;
    const cloth = armor ? (armor.tint || '#6a4f8a') : '#6a4f8a';
    const headR = 19, headY = h * 0.30, shoulderY = headY + headR + 6;

    // torso / armor (a trapezoid bust)
    ctx.fillStyle = armorCol || cloth;
    ctx.beginPath();
    ctx.moveTo(cx - bw * 0.42, shoulderY); ctx.lineTo(cx + bw * 0.42, shoulderY);
    ctx.lineTo(cx + bw * 0.5, hipY); ctx.lineTo(cx - bw * 0.5, hipY); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.lineWidth = 1; ctx.stroke();
    // armor texture
    if (armorBase === 'mail') { ctx.fillStyle = 'rgba(0,0,0,.25)'; for (let y = shoulderY + 6; y < hipY; y += 6) for (let x = cx - bw * 0.4; x < cx + bw * 0.4; x += 6) { ctx.beginPath(); ctx.arc(x, y, 1.4, 0, 7); ctx.fill(); } }
    else if (armorBase === 'plate') { ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.beginPath(); ctx.moveTo(cx, shoulderY); ctx.lineTo(cx, hipY); ctx.stroke(); ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.moveTo(cx - bw * 0.3, shoulderY + 10); ctx.lineTo(cx + bw * 0.3, shoulderY + 10); ctx.stroke(); }
    else if (!armorBase || armorBase === 'robes' || armorCol === null) { ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fillRect(cx - 3, shoulderY, 6, hipY - shoulderY); } // robe seam
    // shield on left arm
    if (hero.equipment.shield) { ctx.save(); ctx.translate(cx - bw * 0.62 - 8, shoulderY + 4); ctx.scale(0.42, 0.42); shieldPath(ctx, 44, 50); ctx.fillStyle = hero.equipment.shield.tint || '#9a7a3a'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#3a2a14'; ctx.stroke(); ctx.restore(); }

    // weapon held at right side, by equipped weapon type
    const wpn = hero.equipment.weapon;
    if (wpn) drawHeldWeapon(ctx, cx + bw * 0.5 + 4, baseY, wpn);

    // neck + head
    ctx.fillStyle = look.skin; ctx.fillRect(cx - 6, shoulderY - 8, 12, 10);
    ctx.beginPath(); ctx.arc(cx, headY, headR, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 1; ctx.stroke();
    // ears (elf pointed)
    if (look.ears) { ctx.fillStyle = look.skin; [-1, 1].forEach((s) => { ctx.beginPath(); ctx.moveTo(cx + s * headR * 0.9, headY - 2); ctx.lineTo(cx + s * (headR + 8), headY - 10); ctx.lineTo(cx + s * headR * 0.9, headY + 6); ctx.closePath(); ctx.fill(); }); }
    // horns (ashborn)
    if (look.horns) { ctx.fillStyle = '#2a1c1c'; [-1, 1].forEach((s) => { ctx.beginPath(); ctx.moveTo(cx + s * headR * 0.6, headY - headR * 0.7); ctx.quadraticCurveTo(cx + s * (headR + 10), headY - headR * 1.8, cx + s * (headR + 2), headY - headR * 2.1); ctx.lineTo(cx + s * headR * 0.4, headY - headR * 0.6); ctx.closePath(); ctx.fill(); }); }
    // hair
    ctx.fillStyle = look.hair; ctx.beginPath(); ctx.arc(cx, headY - 3, headR + 1, Math.PI * 1.05, Math.PI * 1.95); ctx.fill();
    if (look.curly) { for (let i = 0; i < 6; i++) { const a = Math.PI + i / 5 * Math.PI; ctx.beginPath(); ctx.arc(cx + Math.cos(a) * headR, headY - 4 + Math.sin(a) * headR * 0.5, 4, 0, 7); ctx.fill(); } }
    // eyes
    ctx.fillStyle = look.ember ? '#ffcf6a' : '#26211c';
    ctx.beginPath(); ctx.arc(cx - 6, headY + 1, 2.2, 0, 7); ctx.arc(cx + 6, headY + 1, 2.2, 0, 7); ctx.fill();
    if (look.ember) { ctx.fillStyle = 'rgba(255,180,60,.4)'; ctx.beginPath(); ctx.arc(cx - 6, headY + 1, 4, 0, 7); ctx.arc(cx + 6, headY + 1, 4, 0, 7); ctx.fill(); }
    // tusks (half-orc)
    if (look.tusks) { ctx.fillStyle = '#e8e0cf'; [-1, 1].forEach((s) => { ctx.beginPath(); ctx.moveTo(cx + s * 5, headY + 8); ctx.lineTo(cx + s * 7, headY + 14); ctx.lineTo(cx + s * 3, headY + 9); ctx.closePath(); ctx.fill(); }); }
    // beard (dwarf)
    if (look.beard) { ctx.fillStyle = look.hair; ctx.beginPath(); ctx.moveTo(cx - headR * 0.8, headY + 4); ctx.quadraticCurveTo(cx, headY + headR * 1.9, cx + headR * 0.8, headY + 4); ctx.lineTo(cx + headR * 0.6, headY + headR); ctx.lineTo(cx - headR * 0.6, headY + headR); ctx.closePath(); ctx.fill(); }

    // belt potion if carrying a consumable
    const pot = (hero.inventory || []).find((x) => x.use && x.use.heal);
    if (pot) { ctx.fillStyle = '#cfcfcf'; ctx.fillRect(cx - bw * 0.34, hipY - 12, 6, 4); ctx.fillStyle = pot.tint || '#d65b5b'; ctx.beginPath(); ctx.moveTo(cx - bw * 0.34, hipY - 8); ctx.lineTo(cx - bw * 0.34 + 6, hipY - 8); ctx.lineTo(cx - bw * 0.34 + 8, hipY); ctx.lineTo(cx - bw * 0.34 - 2, hipY); ctx.closePath(); ctx.fill(); }

    // nameplate
    ctx.fillStyle = 'rgba(12,10,20,.55)'; ctx.fillRect(0, h - 18, w, 18);
    ctx.fillStyle = '#ece6f5'; ctx.font = 'bold 11px -apple-system, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(hero.raceName + ' ' + hero.className, cx, h - 5);
  }

  function drawHeldWeapon(ctx, x, baseY, wpn) {
    const tint = wpn.tint || '#b9c0c8', ic = wpn.icon || 'blade';
    ctx.save(); ctx.fillStyle = tint; ctx.strokeStyle = tint; ctx.lineWidth = 3; ctx.lineCap = 'round';
    if (ic === 'blade' || ic === 'dagger') { const len = ic === 'dagger' ? 26 : 46; ctx.fillStyle = '#6a4a28'; ctx.fillRect(x - 2, baseY - 14, 4, 12); ctx.fillStyle = tint; ctx.beginPath(); ctx.moveTo(x, baseY - 14); ctx.lineTo(x - 3, baseY - 14 - len); ctx.lineTo(x + 3, baseY - 14 - len); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#caa24a'; ctx.fillRect(x - 7, baseY - 16, 14, 3); }
    else if (ic === 'staff') { ctx.fillStyle = '#6a4a28'; ctx.fillRect(x - 2, baseY - 60, 4, 60); ctx.fillStyle = tint; ctx.beginPath(); ctx.arc(x, baseY - 62, 6, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(150,220,255,.5)'; ctx.beginPath(); ctx.arc(x, baseY - 62, 9, 0, 7); ctx.fill(); }
    else if (ic === 'bow') { ctx.strokeStyle = '#6a4a28'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x + 8, baseY - 30, 30, Math.PI * 0.55, Math.PI * 1.45); ctx.stroke(); ctx.strokeStyle = '#cfcfcf'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x - 4, baseY - 56); ctx.lineTo(x - 4, baseY - 4); ctx.stroke(); }
    else if (ic === 'axe') { ctx.fillStyle = '#6a4a28'; ctx.fillRect(x - 2, baseY - 52, 4, 52); ctx.fillStyle = tint; ctx.beginPath(); ctx.moveTo(x, baseY - 46); ctx.quadraticCurveTo(x + 22, baseY - 40, x + 14, baseY - 26); ctx.lineTo(x, baseY - 34); ctx.closePath(); ctx.fill(); }
    else if (ic === 'mace') { ctx.fillStyle = '#6a4a28'; ctx.fillRect(x - 2, baseY - 44, 4, 44); ctx.fillStyle = tint; ctx.beginPath(); ctx.arc(x, baseY - 48, 8, 0, 7); ctx.fill(); }
    else if (ic === 'spear') { ctx.fillStyle = '#6a4a28'; ctx.fillRect(x - 1.5, baseY - 64, 3, 64); ctx.fillStyle = tint; ctx.beginPath(); ctx.moveTo(x, baseY - 72); ctx.lineTo(x - 4, baseY - 60); ctx.lineTo(x + 4, baseY - 60); ctx.closePath(); ctx.fill(); }
    else { ctx.fillStyle = '#6a4a28'; ctx.fillRect(x - 2, baseY - 40, 4, 40); }
    ctx.restore();
  }

  return { sigil, itemIcon, journeyMap, portrait };
})();
