/* build 2026-06-08c */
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

  return { sigil, itemIcon };
})();
