/* build 2026-06-09d */
/* Detailed creature art. One bespoke, shaded illustration per monster type
   (all goblins look alike, all skeletons alike, etc.). Attaches Art.creature.
   Pure canvas — no image files, so it still works fully offline. */
(function (A) {
  'use strict';
  const TAU = Math.PI * 2;

  function dpiSetup(canvas) {
    const r = window.devicePixelRatio || 2;
    if (canvas._cw === undefined) {
      canvas._cw = parseInt(canvas.getAttribute('width'), 10) || 96;
      canvas._ch = parseInt(canvas.getAttribute('height'), 10) || 84;
    }
    const cw = canvas._cw, ch = canvas._ch;
    canvas.width = Math.round(cw * r); canvas.height = Math.round(ch * r);
    canvas.style.width = cw + 'px'; canvas.style.height = ch + 'px';
    const ctx = canvas.getContext('2d');
    ctx.setTransform(r, 0, 0, r, 0, 0);
    ctx.clearRect(0, 0, cw, ch);
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    return { ctx, w: cw, h: ch };
  }
  function lin(ctx, x0, y0, x1, y1, c0, c1, c2) {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    g.addColorStop(0, c0); g.addColorStop(c2 ? 0.5 : 1, c1); if (c2) g.addColorStop(1, c2); return g;
  }
  function blob(ctx, pts, close) {
    ctx.beginPath();
    pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
    if (close !== false) ctx.closePath();
  }
  function eyes(ctx, list, color, glow, rad) {
    rad = rad || 2.2;
    if (glow) { ctx.save(); ctx.globalAlpha = 0.5; ctx.fillStyle = color; list.forEach((e) => { ctx.beginPath(); ctx.arc(e[0], e[1], rad * 2.2, 0, TAU); ctx.fill(); }); ctx.restore(); }
    ctx.fillStyle = color; list.forEach((e) => { ctx.beginPath(); ctx.arc(e[0], e[1], rad, 0, TAU); ctx.fill(); });
  }

  const PAL = {
    undead:      { bg: '#16241c', glow: '#3ad17e', body: '#dcd6c2', shade: '#8d8772', eye: '#8affc0', dark: '#26261d' },
    beast:       { bg: '#241a12', glow: '#caa24a', body: '#7e5c3a', shade: '#4c3722', eye: '#ffd166', dark: '#241808' },
    humanoid:    { bg: '#211a2e', glow: '#b88bd6', body: '#9a7350', shade: '#5c4530', eye: '#ffe08a', dark: '#241a30' },
    giant:       { bg: '#1d241f', glow: '#8fd0a0', body: '#8f9a64', shade: '#56603a', eye: '#fff1a8', dark: '#23201a' },
    monstrosity: { bg: '#26161f', glow: '#e08fb0', body: '#9c6a58', shade: '#5e3a30', eye: '#ffd0e0', dark: '#2a1620' },
    fiend:       { bg: '#2a1213', glow: '#ff7a4a', body: '#a8332b', shade: '#5e1a18', eye: '#ffd24a', dark: '#1e0c0c' },
    dragon:      { bg: '#121d26', glow: '#5bb0e8', body: '#2f6150', shade: '#193a30', eye: '#ffcf4a', dark: '#0e201a' }
  };
  const TAGPRI = ['dragon', 'fiend', 'undead', 'giant', 'monstrosity', 'beast', 'humanoid'];
  function paletteFor(m) {
    const tags = m.tags || [];
    for (const t of TAGPRI) if (tags.indexOf(t) >= 0) return PAL[t];
    return PAL.humanoid;
  }

  function backdrop(ctx, w, h, P, boss) {
    // deep field
    ctx.fillStyle = P.bg; ctx.fillRect(0, 0, w, h);
    // glow behind the figure
    const rg = ctx.createRadialGradient(w / 2, h * 0.5, 4, w / 2, h * 0.55, w * 0.7);
    rg.addColorStop(0, hexA(P.glow, boss ? 0.42 : 0.26)); rg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rg; ctx.fillRect(0, 0, w, h);
    // vignette
    const vg = ctx.createRadialGradient(w / 2, h / 2, h * 0.3, w / 2, h / 2, w * 0.75);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.5)');
    ctx.fillStyle = vg; ctx.fillRect(0, 0, w, h);
  }
  function groundShadow(ctx, cx, y, rw) {
    ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.35)';
    ctx.beginPath(); ctx.ellipse(cx, y, rw, rw * 0.28, 0, 0, TAU); ctx.fill(); ctx.restore();
  }
  function hexA(hex, a) {
    const n = hex.replace('#', ''); const r = parseInt(n.substr(0, 2), 16), g = parseInt(n.substr(2, 2), 16), b = parseInt(n.substr(4, 2), 16);
    return 'rgba(' + r + ',' + g + ',' + b + ',' + a + ')';
  }

  /* ===================== per-creature illustrations ===================== */
  const DRAW = {
    /* ---- tier 1 ---- */
    goblin(ctx, w, h, P) {
      const cx = w / 2, s = Math.min(w, h);
      groundShadow(ctx, cx, h * 0.9, s * 0.32);
      // hunched body
      ctx.fillStyle = lin(ctx, cx, h * 0.45, cx, h * 0.9, '#6f8a3a', '#3f5320');
      blob(ctx, [[cx - s * 0.22, h * 0.9], [cx - s * 0.3, h * 0.55], [cx + s * 0.18, h * 0.5], [cx + s * 0.26, h * 0.9]]); ctx.fill();
      // arm + dagger
      ctx.strokeStyle = '#5f7a30'; ctx.lineWidth = s * 0.09;
      ctx.beginPath(); ctx.moveTo(cx + s * 0.12, h * 0.6); ctx.lineTo(cx + s * 0.34, h * 0.7); ctx.stroke();
      ctx.fillStyle = '#cfd6dd'; blob(ctx, [[cx + s * 0.34, h * 0.72], [cx + s * 0.3, h * 0.5], [cx + s * 0.4, h * 0.72]]); ctx.fill();
      // head
      const hx = cx - s * 0.04, hy = h * 0.4, r = s * 0.2;
      ctx.fillStyle = lin(ctx, hx, hy - r, hx, hy + r, '#85a24a', '#5a7030');
      ctx.beginPath(); ctx.arc(hx, hy, r, 0, TAU); ctx.fill();
      // big ears
      ctx.fillStyle = '#6f8a3a';
      [-1, 1].forEach((d) => { blob(ctx, [[hx + d * r * 0.7, hy - r * 0.2], [hx + d * (r + s * 0.18), hy - r * 0.5], [hx + d * r * 0.7, hy + r * 0.35]]); ctx.fill(); });
      // snout + grin
      ctx.fillStyle = '#7a953f'; ctx.beginPath(); ctx.ellipse(hx, hy + r * 0.35, r * 0.5, r * 0.3, 0, 0, TAU); ctx.fill();
      ctx.strokeStyle = P.dark; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(hx - r * 0.4, hy + r * 0.5); ctx.lineTo(hx + r * 0.4, hy + r * 0.5); ctx.stroke();
      eyes(ctx, [[hx - r * 0.4, hy - r * 0.1], [hx + r * 0.4, hy - r * 0.1]], '#ffd84a', true, 2);
    },
    wolf(ctx, w, h, P) {
      const cx = w / 2, s = Math.min(w, h), y = h * 0.62;
      groundShadow(ctx, cx, h * 0.92, s * 0.42);
      ctx.fillStyle = lin(ctx, cx, y - s * 0.2, cx, h * 0.95, '#8a8c92', '#43444a');
      // body
      blob(ctx, [[cx - s * 0.42, y + s * 0.05], [cx - s * 0.34, y - s * 0.16], [cx + s * 0.3, y - s * 0.12], [cx + s * 0.44, y + s * 0.16], [cx + s * 0.3, h * 0.92], [cx + s * 0.16, y + s * 0.2], [cx - s * 0.16, y + s * 0.2], [cx - s * 0.3, h * 0.92]]); ctx.fill();
      // tail
      ctx.strokeStyle = '#5a5b61'; ctx.lineWidth = s * 0.12; ctx.beginPath(); ctx.moveTo(cx - s * 0.36, y - s * 0.02); ctx.quadraticCurveTo(cx - s * 0.6, y - s * 0.1, cx - s * 0.5, y - s * 0.32); ctx.stroke();
      // head
      const hx = cx + s * 0.34, hy = y - s * 0.16;
      ctx.fillStyle = lin(ctx, hx, hy - s * 0.16, hx, hy + s * 0.16, '#9a9ca2', '#54555b');
      blob(ctx, [[hx - s * 0.16, hy - s * 0.16], [hx - s * 0.02, hy - s * 0.22], [hx + s * 0.02, hy - s * 0.16], [hx + s * 0.26, hy - s * 0.02], [hx + s * 0.24, hy + s * 0.12], [hx - s * 0.1, hy + s * 0.14]]); ctx.fill();
      // ears
      ctx.fillStyle = '#6a6b71'; [[-0.1, -0.2], [0.04, -0.22]].forEach((e) => { blob(ctx, [[hx + e[0] * s, hy + e[1] * s], [hx + (e[0] + 0.02) * s, hy + (e[1] - 0.16) * s], [hx + (e[0] + 0.1) * s, hy + (e[1] + 0.02) * s]]); ctx.fill(); });
      eyes(ctx, [[hx + s * 0.06, hy - s * 0.02]], '#ffd166', true, 2);
      // fangs
      ctx.fillStyle = '#fff'; blob(ctx, [[hx + s * 0.18, hy + s * 0.08], [hx + s * 0.2, hy + s * 0.15], [hx + s * 0.22, hy + s * 0.08]]); ctx.fill();
    },
    bandit(ctx, w, h, P) {
      const cx = w / 2, s = Math.min(w, h);
      groundShadow(ctx, cx, h * 0.9, s * 0.3);
      // cloak/body
      ctx.fillStyle = lin(ctx, cx, h * 0.42, cx, h * 0.9, '#6a4a32', '#3a281a');
      blob(ctx, [[cx - s * 0.26, h * 0.9], [cx - s * 0.22, h * 0.5], [cx + s * 0.22, h * 0.5], [cx + s * 0.26, h * 0.9]]); ctx.fill();
      // sword arm
      ctx.strokeStyle = '#7a5638'; ctx.lineWidth = s * 0.1; ctx.beginPath(); ctx.moveTo(cx + s * 0.16, h * 0.56); ctx.lineTo(cx + s * 0.34, h * 0.42); ctx.stroke();
      ctx.fillStyle = '#c8ccd2'; ctx.save(); ctx.translate(cx + s * 0.34, h * 0.42); ctx.fillRect(-s * 0.02, -s * 0.34, s * 0.04, s * 0.34); ctx.restore();
      // head + hood + mask
      const hy = h * 0.36, r = s * 0.17;
      ctx.fillStyle = '#d3a877'; ctx.beginPath(); ctx.arc(cx, hy, r, 0, TAU); ctx.fill();
      ctx.fillStyle = '#4a3322'; blob(ctx, [[cx - r * 1.2, hy], [cx - r * 0.9, hy - r * 1.5], [cx + r * 0.9, hy - r * 1.5], [cx + r * 1.2, hy]]); ctx.fill(); // hood
      ctx.fillStyle = '#2a1d12'; ctx.fillRect(cx - r, hy + r * 0.1, r * 2, r * 0.5); // mask
      eyes(ctx, [[cx - r * 0.45, hy - r * 0.1], [cx + r * 0.45, hy - r * 0.1]], '#ffe08a', false, 1.7);
    },
    skeleton(ctx, w, h, P) {
      const cx = w / 2, s = Math.min(w, h);
      groundShadow(ctx, cx, h * 0.9, s * 0.28);
      ctx.strokeStyle = P.shade; ctx.fillStyle = P.body;
      // spine + ribs
      ctx.lineWidth = s * 0.05; ctx.beginPath(); ctx.moveTo(cx, h * 0.46); ctx.lineTo(cx, h * 0.78); ctx.stroke();
      ctx.lineWidth = s * 0.04;
      for (let i = 0; i < 4; i++) { const y = h * 0.5 + i * s * 0.07; ctx.beginPath(); ctx.moveTo(cx, y); ctx.quadraticCurveTo(cx - s * 0.2, y + s * 0.03, cx - s * 0.16, y + s * 0.08); ctx.moveTo(cx, y); ctx.quadraticCurveTo(cx + s * 0.2, y + s * 0.03, cx + s * 0.16, y + s * 0.08); ctx.stroke(); }
      // arms holding a notched sword
      ctx.beginPath(); ctx.moveTo(cx - s * 0.02, h * 0.5); ctx.lineTo(cx - s * 0.28, h * 0.66); ctx.moveTo(cx + s * 0.02, h * 0.5); ctx.lineTo(cx + s * 0.26, h * 0.46); ctx.stroke();
      ctx.strokeStyle = '#cfd6dd'; ctx.lineWidth = s * 0.05; ctx.beginPath(); ctx.moveTo(cx + s * 0.26, h * 0.46); ctx.lineTo(cx + s * 0.34, h * 0.2); ctx.stroke();
      // legs
      ctx.strokeStyle = P.shade; ctx.lineWidth = s * 0.05; ctx.beginPath(); ctx.moveTo(cx, h * 0.78); ctx.lineTo(cx - s * 0.12, h * 0.9); ctx.moveTo(cx, h * 0.78); ctx.lineTo(cx + s * 0.12, h * 0.9); ctx.stroke();
      // skull
      const hy = h * 0.36, r = s * 0.18;
      ctx.fillStyle = lin(ctx, cx, hy - r, cx, hy + r, '#efe9d6', '#b3ad98');
      ctx.beginPath(); ctx.arc(cx, hy, r, 0, TAU); ctx.fill();
      ctx.fillStyle = '#efe9d6'; ctx.fillRect(cx - r * 0.5, hy + r * 0.5, r, r * 0.6);
      // sockets glow
      eyes(ctx, [[cx - r * 0.45, hy], [cx + r * 0.45, hy]], '#8affc0', true, 2.4);
      ctx.fillStyle = P.dark; ctx.beginPath(); ctx.moveTo(cx, hy + r * 0.2); ctx.lineTo(cx - r * 0.12, hy + r * 0.5); ctx.lineTo(cx + r * 0.12, hy + r * 0.5); ctx.fill();
    },
    giant_spider(ctx, w, h, P) {
      const cx = w / 2, cy = h * 0.56, s = Math.min(w, h);
      groundShadow(ctx, cx, h * 0.9, s * 0.46);
      ctx.strokeStyle = '#1c140f'; ctx.lineWidth = s * 0.045;
      for (let i = 0; i < 4; i++) {
        const yy = cy - s * 0.06 + i * s * 0.05;
        [-1, 1].forEach((d) => { ctx.beginPath(); ctx.moveTo(cx, cy); ctx.quadraticCurveTo(cx + d * s * 0.34, yy - s * 0.18, cx + d * s * 0.46, yy + s * 0.22); ctx.stroke(); });
      }
      // abdomen + head
      ctx.fillStyle = lin(ctx, cx, cy - s * 0.2, cx, cy + s * 0.3, '#3a2630', '#160d12');
      ctx.beginPath(); ctx.ellipse(cx - s * 0.02, cy + s * 0.06, s * 0.24, s * 0.2, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#241019'; ctx.beginPath(); ctx.arc(cx + s * 0.22, cy - s * 0.02, s * 0.13, 0, TAU); ctx.fill();
      // red hourglass
      ctx.fillStyle = '#c0392b'; blob(ctx, [[cx - s * 0.04, cy], [cx + s * 0.04, cy], [cx - s * 0.04, cy + s * 0.14], [cx + s * 0.04, cy + s * 0.14]]); ctx.fill();
      eyes(ctx, [[cx + s * 0.18, cy - s * 0.06], [cx + s * 0.27, cy - s * 0.06], [cx + s * 0.2, cy + s * 0.02], [cx + s * 0.26, cy + s * 0.02]], '#ff5a5a', true, 1.5);
    },
    cultist(ctx, w, h, P) {
      const cx = w / 2, s = Math.min(w, h);
      groundShadow(ctx, cx, h * 0.9, s * 0.3);
      // robe
      ctx.fillStyle = lin(ctx, cx, h * 0.34, cx, h * 0.92, '#3a2150', '#190d24');
      blob(ctx, [[cx - s * 0.3, h * 0.92], [cx - s * 0.16, h * 0.4], [cx, h * 0.3], [cx + s * 0.16, h * 0.4], [cx + s * 0.3, h * 0.92]]); ctx.fill();
      // raised sleeves
      ctx.strokeStyle = '#2c1840'; ctx.lineWidth = s * 0.12; ctx.beginPath(); ctx.moveTo(cx - s * 0.14, h * 0.5); ctx.lineTo(cx - s * 0.3, h * 0.36); ctx.moveTo(cx + s * 0.14, h * 0.5); ctx.lineTo(cx + s * 0.3, h * 0.36); ctx.stroke();
      // hooded void face
      ctx.fillStyle = '#231233'; ctx.beginPath(); ctx.arc(cx, h * 0.36, s * 0.17, 0, TAU); ctx.fill();
      ctx.fillStyle = '#120a1c'; ctx.beginPath(); ctx.arc(cx, h * 0.37, s * 0.12, 0, TAU); ctx.fill();
      eyes(ctx, [[cx - s * 0.05, h * 0.37], [cx + s * 0.05, h * 0.37]], '#c77dff', true, 1.8);
      // floating rune
      ctx.fillStyle = hexA('#b06fe0', 0.8); ctx.beginPath(); ctx.arc(cx + s * 0.3, h * 0.3, s * 0.05, 0, TAU); ctx.fill();
    },
    /* ---- tier 2 ---- */
    orc_raider(ctx, w, h, P) {
      const cx = w / 2, s = Math.min(w, h);
      groundShadow(ctx, cx, h * 0.92, s * 0.4);
      // broad body
      ctx.fillStyle = lin(ctx, cx, h * 0.4, cx, h * 0.92, '#6f8a48', '#3c4e26');
      blob(ctx, [[cx - s * 0.34, h * 0.92], [cx - s * 0.36, h * 0.5], [cx - s * 0.18, h * 0.42], [cx + s * 0.18, h * 0.42], [cx + s * 0.36, h * 0.5], [cx + s * 0.34, h * 0.92]]); ctx.fill();
      // axe arm
      ctx.strokeStyle = '#5f7a3a'; ctx.lineWidth = s * 0.13; ctx.beginPath(); ctx.moveTo(cx + s * 0.24, h * 0.5); ctx.lineTo(cx + s * 0.42, h * 0.34); ctx.stroke();
      ctx.fillStyle = '#8a8f96'; blob(ctx, [[cx + s * 0.42, h * 0.34], [cx + s * 0.6, h * 0.26], [cx + s * 0.56, h * 0.46]]); ctx.fill();
      ctx.fillStyle = '#6a4a28'; ctx.fillRect(cx + s * 0.4, h * 0.2, s * 0.04, s * 0.3);
      // head + tusks
      const hy = h * 0.34, r = s * 0.19;
      ctx.fillStyle = lin(ctx, cx, hy - r, cx, hy + r, '#82a052', '#566e34');
      ctx.beginPath(); ctx.arc(cx, hy, r, 0, TAU); ctx.fill();
      ctx.fillStyle = '#5f7634'; ctx.fillRect(cx - r, hy - r * 1.1, r * 2, r * 0.45); // brow
      eyes(ctx, [[cx - r * 0.45, hy - r * 0.1], [cx + r * 0.45, hy - r * 0.1]], '#ffd24a', true, 2);
      ctx.fillStyle = '#f0ead6'; [[-0.4, 0.55], [0.4, 0.55]].forEach((t) => { blob(ctx, [[cx + t[0] * r, hy + t[1] * r], [cx + t[0] * r * 1.1, hy + r * 1.1], [cx + t[0] * r * 0.5, hy + r * 0.6]]); ctx.fill(); });
    },
    ghoul(ctx, w, h, P) {
      const cx = w / 2, s = Math.min(w, h);
      groundShadow(ctx, cx, h * 0.9, s * 0.3);
      ctx.fillStyle = lin(ctx, cx, h * 0.42, cx, h * 0.9, '#9aa07e', '#4f5238');
      blob(ctx, [[cx - s * 0.24, h * 0.9], [cx - s * 0.26, h * 0.5], [cx - s * 0.1, h * 0.44], [cx + s * 0.1, h * 0.44], [cx + s * 0.26, h * 0.5], [cx + s * 0.24, h * 0.9]]); ctx.fill();
      // gaunt clawed arms
      ctx.strokeStyle = '#7c8262'; ctx.lineWidth = s * 0.07;
      [-1, 1].forEach((d) => { ctx.beginPath(); ctx.moveTo(cx + d * s * 0.18, h * 0.52); ctx.lineTo(cx + d * s * 0.36, h * 0.66); ctx.stroke(); ctx.fillStyle = '#cfcbb0'; [0, 1, 2].forEach((k) => { ctx.beginPath(); ctx.moveTo(cx + d * s * 0.36, h * 0.66); ctx.lineTo(cx + d * s * (0.36 + 0.06), h * (0.7 + k * 0.03)); ctx.lineTo(cx + d * s * 0.34, h * 0.68); ctx.fill(); }); });
      // ribs showing
      ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.lineWidth = 1.5; for (let i = 0; i < 3; i++) { const y = h * 0.55 + i * s * 0.06; ctx.beginPath(); ctx.moveTo(cx - s * 0.12, y); ctx.lineTo(cx + s * 0.12, y); ctx.stroke(); }
      // head
      const hy = h * 0.36, r = s * 0.16;
      ctx.fillStyle = '#aeb389'; ctx.beginPath(); ctx.ellipse(cx, hy, r, r * 1.15, 0, 0, TAU); ctx.fill();
      eyes(ctx, [[cx - r * 0.45, hy], [cx + r * 0.45, hy]], '#dfff70', true, 2);
      ctx.strokeStyle = '#2a2c1c'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(cx - r * 0.5, hy + r * 0.6); ctx.lineTo(cx + r * 0.5, hy + r * 0.6); ctx.stroke();
    },
    ogre(ctx, w, h, P) {
      const cx = w / 2, s = Math.min(w, h);
      groundShadow(ctx, cx, h * 0.93, s * 0.5);
      // huge gut
      ctx.fillStyle = lin(ctx, cx, h * 0.4, cx, h * 0.93, '#9a9a72', '#54543a');
      ctx.beginPath(); ctx.ellipse(cx, h * 0.66, s * 0.4, s * 0.3, 0, 0, TAU); ctx.fill();
      // legs
      ctx.fillRect(cx - s * 0.28, h * 0.8, s * 0.2, s * 0.14); ctx.fillRect(cx + s * 0.08, h * 0.8, s * 0.2, s * 0.14);
      // club
      ctx.strokeStyle = '#6a4a28'; ctx.lineWidth = s * 0.1; ctx.beginPath(); ctx.moveTo(cx + s * 0.34, h * 0.6); ctx.lineTo(cx + s * 0.5, h * 0.32); ctx.stroke();
      ctx.fillStyle = '#7a5230'; ctx.beginPath(); ctx.arc(cx + s * 0.5, h * 0.28, s * 0.13, 0, TAU); ctx.fill();
      // small head
      const hy = h * 0.34, r = s * 0.15;
      ctx.fillStyle = '#8f9068'; ctx.beginPath(); ctx.arc(cx - s * 0.04, hy, r, 0, TAU); ctx.fill();
      ctx.fillStyle = '#777a52'; ctx.fillRect(cx - s * 0.04 - r, hy - r * 0.4, r * 2, r * 0.5); // brow
      eyes(ctx, [[cx - s * 0.04, hy]], '#fff1a8', true, 2.6);
      ctx.fillStyle = '#efe7cf'; ctx.beginPath(); ctx.moveTo(cx - s * 0.1, hy + r * 0.5); ctx.lineTo(cx - s * 0.08, hy + r); ctx.lineTo(cx - s * 0.04, hy + r * 0.5); ctx.fill();
    },
    harpy(ctx, w, h, P) {
      const cx = w / 2, s = Math.min(w, h);
      groundShadow(ctx, cx, h * 0.9, s * 0.34);
      // wings
      ctx.fillStyle = lin(ctx, cx, h * 0.3, cx, h * 0.7, '#7a4a5a', '#3a2030');
      [-1, 1].forEach((d) => { blob(ctx, [[cx, h * 0.5], [cx + d * s * 0.5, h * 0.3], [cx + d * s * 0.46, h * 0.5], [cx + d * s * 0.5, h * 0.66], [cx + d * s * 0.2, h * 0.56]]); ctx.fill(); });
      // body
      ctx.fillStyle = lin(ctx, cx, h * 0.4, cx, h * 0.9, '#caa0a8', '#6a4650');
      blob(ctx, [[cx - s * 0.16, h * 0.88], [cx - s * 0.14, h * 0.46], [cx + s * 0.14, h * 0.46], [cx + s * 0.16, h * 0.88]]); ctx.fill();
      // talons
      ctx.strokeStyle = '#d6b24a'; ctx.lineWidth = s * 0.03; [-1, 1].forEach((d) => { ctx.beginPath(); ctx.moveTo(cx + d * s * 0.08, h * 0.88); ctx.lineTo(cx + d * s * 0.12, h * 0.94); ctx.stroke(); });
      // head + hair
      const hy = h * 0.34, r = s * 0.14;
      ctx.fillStyle = '#e0c0c0'; ctx.beginPath(); ctx.arc(cx, hy, r, 0, TAU); ctx.fill();
      ctx.fillStyle = '#3a2030'; blob(ctx, [[cx - r, hy - r * 0.4], [cx - r * 1.2, hy + r * 1.6], [cx + r * 1.2, hy + r * 1.6], [cx + r, hy - r * 0.4]]); ctx.fill();
      ctx.fillStyle = '#e0c0c0'; ctx.beginPath(); ctx.arc(cx, hy, r * 0.82, 0, TAU); ctx.fill();
      eyes(ctx, [[cx - r * 0.4, hy], [cx + r * 0.4, hy]], '#ffd0e0', true, 1.8);
      ctx.fillStyle = '#d6b24a'; blob(ctx, [[cx - 2, hy + r * 0.3], [cx + 2, hy + r * 0.3], [cx, hy + r * 0.8]]); ctx.fill(); // beak
    },
    wraith(ctx, w, h, P) {
      const cx = w / 2, s = Math.min(w, h);
      // tattered shroud (no ground — floating)
      ctx.save(); ctx.globalAlpha = 0.92;
      ctx.fillStyle = lin(ctx, cx, h * 0.2, cx, h, '#3a4754', '#0e1418');
      const hem = [];
      for (let i = 0; i <= 8; i++) { const x = cx - s * 0.34 + (s * 0.68) * (i / 8); const y = h * 0.92 + (i % 2 ? -s * 0.08 : 0); hem.push([x, y]); }
      blob(ctx, [[cx - s * 0.3, h * 0.34], [cx, h * 0.18], [cx + s * 0.3, h * 0.34]].concat(hem.reverse())); ctx.fill();
      ctx.restore();
      // sleeve arms
      ctx.strokeStyle = '#2a343c'; ctx.lineWidth = s * 0.1; [-1, 1].forEach((d) => { ctx.beginPath(); ctx.moveTo(cx + d * s * 0.16, h * 0.46); ctx.lineTo(cx + d * s * 0.34, h * 0.6); ctx.stroke(); });
      // hood void
      ctx.fillStyle = '#0a0f12'; ctx.beginPath(); ctx.arc(cx, h * 0.34, s * 0.16, 0, TAU); ctx.fill();
      eyes(ctx, [[cx - s * 0.05, h * 0.34], [cx + s * 0.05, h * 0.34]], '#9fe8ff', true, 2.2);
      // cold mist
      ctx.fillStyle = hexA('#9fe8ff', 0.12); ctx.beginPath(); ctx.arc(cx, h * 0.5, s * 0.4, 0, TAU); ctx.fill();
    },
    hexblade(ctx, w, h, P) {
      const cx = w / 2, s = Math.min(w, h);
      groundShadow(ctx, cx, h * 0.9, s * 0.3);
      // dark plate
      ctx.fillStyle = lin(ctx, cx, h * 0.4, cx, h * 0.9, '#3a3550', '#181626');
      blob(ctx, [[cx - s * 0.24, h * 0.9], [cx - s * 0.22, h * 0.46], [cx + s * 0.22, h * 0.46], [cx + s * 0.24, h * 0.9]]); ctx.fill();
      ctx.strokeStyle = '#5b5575'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(cx, h * 0.5); ctx.lineTo(cx, h * 0.86); ctx.stroke();
      // smoking blade
      ctx.strokeStyle = '#c8ccd2'; ctx.lineWidth = s * 0.045; ctx.beginPath(); ctx.moveTo(cx + s * 0.2, h * 0.6); ctx.lineTo(cx + s * 0.42, h * 0.18); ctx.stroke();
      ctx.strokeStyle = hexA('#7a3aa0', 0.6); ctx.lineWidth = s * 0.1; ctx.beginPath(); ctx.moveTo(cx + s * 0.3, h * 0.5); ctx.quadraticCurveTo(cx + s * 0.5, h * 0.4, cx + s * 0.42, h * 0.2); ctx.stroke();
      // helm
      const hy = h * 0.34, r = s * 0.16;
      ctx.fillStyle = '#2c2a40'; ctx.beginPath(); ctx.arc(cx, hy, r, 0, TAU); ctx.fill();
      ctx.fillStyle = '#1a1828'; ctx.fillRect(cx - r, hy - r * 0.2, r * 2, r * 0.5); // visor
      eyes(ctx, [[cx - r * 0.4, hy + r * 0.05], [cx + r * 0.4, hy + r * 0.05]], '#c77dff', true, 1.8);
    },
    /* ---- tier 3 ---- */
    troll(ctx, w, h, P) {
      const cx = w / 2, s = Math.min(w, h);
      groundShadow(ctx, cx, h * 0.93, s * 0.48);
      ctx.fillStyle = lin(ctx, cx, h * 0.32, cx, h * 0.93, '#5f8a52', '#2e4a28');
      // lanky hunched body
      blob(ctx, [[cx - s * 0.3, h * 0.9], [cx - s * 0.34, h * 0.5], [cx - s * 0.16, h * 0.36], [cx + s * 0.2, h * 0.34], [cx + s * 0.34, h * 0.5], [cx + s * 0.28, h * 0.9]]); ctx.fill();
      // long arms with claws
      ctx.strokeStyle = '#4f7444'; ctx.lineWidth = s * 0.1; [-1, 1].forEach((d) => { ctx.beginPath(); ctx.moveTo(cx + d * s * 0.22, h * 0.46); ctx.quadraticCurveTo(cx + d * s * 0.44, h * 0.7, cx + d * s * 0.34, h * 0.88); ctx.stroke(); });
      // head low between shoulders
      const hy = h * 0.4, r = s * 0.16;
      ctx.fillStyle = '#6f9a5f'; ctx.beginPath(); ctx.ellipse(cx, hy, r * 1.1, r, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#3a5230'; ctx.beginPath(); ctx.moveTo(cx, hy + r * 0.2); ctx.lineTo(cx - r * 0.2, hy + r * 0.9); ctx.lineTo(cx + r * 0.2, hy + r * 0.9); ctx.fill(); // long nose
      eyes(ctx, [[cx - r * 0.5, hy - r * 0.2], [cx + r * 0.5, hy - r * 0.2]], '#caff8a', true, 2);
      ctx.fillStyle = '#e8ecd0'; [[-0.3, 0.4], [0.3, 0.4]].forEach((t) => { blob(ctx, [[cx + t[0] * r, hy + t[1] * r], [cx + t[0] * r, hy + r], [cx + t[0] * r * 0.4, hy + r * 0.5]]); ctx.fill(); });
    },
    wight_lord(ctx, w, h, P) {
      const cx = w / 2, s = Math.min(w, h);
      groundShadow(ctx, cx, h * 0.9, s * 0.34);
      // dark royal armor
      ctx.fillStyle = lin(ctx, cx, h * 0.4, cx, h * 0.9, '#4a5560', '#1c2228');
      blob(ctx, [[cx - s * 0.26, h * 0.9], [cx - s * 0.28, h * 0.46], [cx - s * 0.12, h * 0.4], [cx + s * 0.12, h * 0.4], [cx + s * 0.28, h * 0.46], [cx + s * 0.26, h * 0.9]]); ctx.fill();
      // cape
      ctx.fillStyle = '#241820'; blob(ctx, [[cx - s * 0.28, h * 0.46], [cx - s * 0.4, h * 0.88], [cx - s * 0.18, h * 0.8]]); ctx.fill();
      // sword down
      ctx.strokeStyle = '#aeb8c0'; ctx.lineWidth = s * 0.05; ctx.beginPath(); ctx.moveTo(cx + s * 0.18, h * 0.5); ctx.lineTo(cx + s * 0.3, h * 0.9); ctx.stroke();
      // skull face under iron crown
      const hy = h * 0.34, r = s * 0.16;
      ctx.fillStyle = '#d7d0bd'; ctx.beginPath(); ctx.arc(cx, hy, r, 0, TAU); ctx.fill();
      eyes(ctx, [[cx - r * 0.45, hy], [cx + r * 0.45, hy]], '#7fd0ff', true, 2.2);
      ctx.fillStyle = '#3a3026'; ctx.beginPath(); ctx.moveTo(cx, hy + r * 0.2); ctx.lineTo(cx - r * 0.15, hy + r * 0.55); ctx.lineTo(cx + r * 0.15, hy + r * 0.55); ctx.fill();
      ctx.fillStyle = '#6b6660'; blob(ctx, [[cx - r, hy - r * 0.7], [cx - r, hy - r * 1.4], [cx - r * 0.5, hy - r], [cx, hy - r * 1.5], [cx + r * 0.5, hy - r], [cx + r, hy - r * 1.4], [cx + r, hy - r * 0.7]]); ctx.fill(); // crown
    },
    chimera(ctx, w, h, P) {
      const cx = w / 2, s = Math.min(w, h), y = h * 0.6;
      groundShadow(ctx, cx, h * 0.92, s * 0.46);
      // lion body
      ctx.fillStyle = lin(ctx, cx, y - s * 0.2, cx, h * 0.92, '#b07a3a', '#5e3e1c');
      ctx.beginPath(); ctx.ellipse(cx, y, s * 0.36, s * 0.24, 0, 0, TAU); ctx.fill();
      ctx.fillRect(cx - s * 0.3, y + s * 0.1, s * 0.12, s * 0.24); ctx.fillRect(cx + s * 0.18, y + s * 0.1, s * 0.12, s * 0.24);
      // serpent tail
      ctx.strokeStyle = '#4a7a4a'; ctx.lineWidth = s * 0.07; ctx.beginPath(); ctx.moveTo(cx - s * 0.32, y); ctx.quadraticCurveTo(cx - s * 0.56, y - s * 0.2, cx - s * 0.44, y - s * 0.4); ctx.stroke();
      ctx.fillStyle = '#4a7a4a'; ctx.beginPath(); ctx.arc(cx - s * 0.44, y - s * 0.42, s * 0.05, 0, TAU); ctx.fill();
      // lion head + mane
      const hx = cx + s * 0.24, hy = y - s * 0.18;
      ctx.fillStyle = '#7a4e22'; ctx.beginPath(); ctx.arc(hx, hy, s * 0.2, 0, TAU); ctx.fill();
      ctx.fillStyle = '#caa050'; ctx.beginPath(); ctx.arc(hx, hy, s * 0.14, 0, TAU); ctx.fill();
      eyes(ctx, [[hx - s * 0.05, hy], [hx + s * 0.05, hy]], '#ffd24a', true, 1.8);
      // goat head
      ctx.fillStyle = '#d8d0bc'; ctx.beginPath(); ctx.ellipse(cx - s * 0.04, y - s * 0.26, s * 0.1, s * 0.13, -0.3, 0, TAU); ctx.fill();
      ctx.strokeStyle = '#6b5a3a'; ctx.lineWidth = s * 0.035; [-1, 1].forEach((d) => { ctx.beginPath(); ctx.moveTo(cx - s * 0.08 + d * s * 0.05, y - s * 0.34); ctx.quadraticCurveTo(cx - s * 0.08 + d * s * 0.16, y - s * 0.46, cx - s * 0.08 + d * s * 0.06, y - s * 0.5); ctx.stroke(); });
      eyes(ctx, [[cx - s * 0.08, y - s * 0.24]], '#ff8a4a', true, 1.4);
    },
    demon(ctx, w, h, P) {
      const cx = w / 2, s = Math.min(w, h);
      groundShadow(ctx, cx, h * 0.92, s * 0.4);
      // bat wings
      ctx.fillStyle = lin(ctx, cx, h * 0.28, cx, h * 0.6, '#5e1a18', '#240a0a');
      [-1, 1].forEach((d) => { blob(ctx, [[cx, h * 0.46], [cx + d * s * 0.5, h * 0.24], [cx + d * s * 0.4, h * 0.4], [cx + d * s * 0.52, h * 0.5], [cx + d * s * 0.36, h * 0.48], [cx + d * s * 0.42, h * 0.6], [cx + d * s * 0.2, h * 0.5]]); ctx.fill(); });
      // barbed body
      ctx.fillStyle = lin(ctx, cx, h * 0.4, cx, h * 0.92, '#b8362c', '#62160f');
      blob(ctx, [[cx - s * 0.24, h * 0.9], [cx - s * 0.26, h * 0.46], [cx - s * 0.1, h * 0.4], [cx + s * 0.1, h * 0.4], [cx + s * 0.26, h * 0.46], [cx + s * 0.24, h * 0.9]]); ctx.fill();
      // shoulder spikes
      ctx.fillStyle = '#3a0f0c'; [-1, 1].forEach((d) => { blob(ctx, [[cx + d * s * 0.22, h * 0.46], [cx + d * s * 0.3, h * 0.34], [cx + d * s * 0.16, h * 0.44]]); ctx.fill(); });
      // head + horns
      const hy = h * 0.32, r = s * 0.17;
      ctx.fillStyle = lin(ctx, cx, hy - r, cx, hy + r, '#c0463a', '#7a1f18');
      ctx.beginPath(); ctx.arc(cx, hy, r, 0, TAU); ctx.fill();
      ctx.fillStyle = '#2a0c0a'; [-1, 1].forEach((d) => { blob(ctx, [[cx + d * r * 0.6, hy - r * 0.7], [cx + d * (r + s * 0.12), hy - r * 1.9], [cx + d * (r + s * 0.02), hy - r * 2.0], [cx + d * r * 0.3, hy - r * 0.6]]); ctx.fill(); });
      eyes(ctx, [[cx - r * 0.45, hy], [cx + r * 0.45, hy]], '#ffd24a', true, 2.2);
      ctx.fillStyle = '#fff'; for (let i = -2; i <= 2; i++) { blob(ctx, [[cx + i * r * 0.22, hy + r * 0.5], [cx + i * r * 0.22 + 1.5, hy + r * 0.85], [cx + i * r * 0.22 + 3, hy + r * 0.5]]); ctx.fill(); }
    },
    /* ---- bosses ---- */
    lich(ctx, w, h, P) {
      const cx = w / 2, s = Math.min(w, h);
      // green soul-fire aura
      const ag = ctx.createRadialGradient(cx, h * 0.5, 4, cx, h * 0.5, s * 0.6); ag.addColorStop(0, hexA('#43f59a', 0.5)); ag.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = ag; ctx.fillRect(0, 0, w, h);
      // tattered robe
      ctx.fillStyle = lin(ctx, cx, h * 0.32, cx, h * 0.95, '#21403a', '#0c1c18');
      blob(ctx, [[cx - s * 0.3, h * 0.95], [cx - s * 0.16, h * 0.4], [cx, h * 0.3], [cx + s * 0.16, h * 0.4], [cx + s * 0.3, h * 0.95], [cx + s * 0.16, h * 0.86], [cx, h * 0.95], [cx - s * 0.16, h * 0.86]]); ctx.fill();
      // raised skeletal arms casting
      ctx.strokeStyle = '#cfc7ad'; ctx.lineWidth = s * 0.04; [-1, 1].forEach((d) => { ctx.beginPath(); ctx.moveTo(cx + d * s * 0.12, h * 0.5); ctx.lineTo(cx + d * s * 0.34, h * 0.32); ctx.stroke(); });
      ctx.fillStyle = hexA('#7CFFb0', 0.85); [-1, 1].forEach((d) => { ctx.beginPath(); ctx.arc(cx + d * s * 0.36, h * 0.3, s * 0.05, 0, TAU); ctx.fill(); });
      // skull + crown
      const hy = h * 0.32, r = s * 0.16;
      ctx.fillStyle = lin(ctx, cx, hy - r, cx, hy + r, '#eef0dd', '#a9ab92');
      ctx.beginPath(); ctx.arc(cx, hy, r, 0, TAU); ctx.fill();
      ctx.fillRect(cx - r * 0.5, hy + r * 0.5, r, r * 0.6);
      eyes(ctx, [[cx - r * 0.45, hy], [cx + r * 0.45, hy]], '#7CFFb0', true, 2.6);
      ctx.fillStyle = '#d9c27a'; blob(ctx, [[cx - r, hy - r * 0.7], [cx - r * 0.7, hy - r * 1.7], [cx - r * 0.3, hy - r], [cx, hy - r * 1.9], [cx + r * 0.3, hy - r], [cx + r * 0.7, hy - r * 1.7], [cx + r, hy - r * 0.7]]); ctx.fill();
    },
    dragon(ctx, w, h, P) {
      const cx = w / 2, s = Math.min(w, h);
      groundShadow(ctx, cx, h * 0.93, s * 0.5);
      // wings
      ctx.fillStyle = lin(ctx, cx, h * 0.22, cx, h * 0.6, '#1f4a3e', '#0c211a');
      [-1, 1].forEach((d) => { blob(ctx, [[cx, h * 0.5], [cx + d * s * 0.56, h * 0.18], [cx + d * s * 0.44, h * 0.36], [cx + d * s * 0.6, h * 0.4], [cx + d * s * 0.42, h * 0.46], [cx + d * s * 0.54, h * 0.6], [cx + d * s * 0.22, h * 0.52]]); ctx.fill(); });
      // serpentine body + neck
      ctx.fillStyle = lin(ctx, cx, h * 0.3, cx, h * 0.92, '#2f7a5e', '#163e30');
      blob(ctx, [[cx - s * 0.24, h * 0.9], [cx - s * 0.24, h * 0.52], [cx + s * 0.16, h * 0.5], [cx + s * 0.26, h * 0.9]]); ctx.fill();
      // neck up to head
      ctx.strokeStyle = '#2f7a5e'; ctx.lineWidth = s * 0.16; ctx.beginPath(); ctx.moveTo(cx + s * 0.04, h * 0.52); ctx.quadraticCurveTo(cx + s * 0.3, h * 0.4, cx + s * 0.24, h * 0.24); ctx.stroke();
      // tail
      ctx.strokeStyle = '#256650'; ctx.lineWidth = s * 0.08; ctx.beginPath(); ctx.moveTo(cx - s * 0.2, h * 0.7); ctx.quadraticCurveTo(cx - s * 0.5, h * 0.74, cx - s * 0.46, h * 0.5); ctx.stroke();
      // head
      const hx = cx + s * 0.26, hy = h * 0.22;
      ctx.fillStyle = lin(ctx, hx, hy - s * 0.1, hx, hy + s * 0.12, '#3a8f6e', '#1d4a3a');
      blob(ctx, [[hx - s * 0.12, hy], [hx - s * 0.02, hy - s * 0.1], [hx + s * 0.06, hy - s * 0.06], [hx + s * 0.22, hy + s * 0.02], [hx + s * 0.06, hy + s * 0.1], [hx - s * 0.1, hy + s * 0.08]]); ctx.fill();
      // horns
      ctx.fillStyle = '#cdbf8a'; [[0, -0.12], [0.06, -0.1]].forEach((t) => { blob(ctx, [[hx + t[0] * s, hy + t[1] * s], [hx + (t[0] + 0.04) * s, hy + (t[1] - 0.12) * s], [hx + (t[0] + 0.08) * s, hy + (t[1] + 0.02) * s]]); ctx.fill(); });
      eyes(ctx, [[hx + s * 0.04, hy]], '#ffcf4a', true, 2);
      // ember breath
      ctx.fillStyle = hexA('#ff9a3a', 0.7); ctx.beginPath(); ctx.arc(hx + s * 0.2, hy + s * 0.04, s * 0.04, 0, TAU); ctx.fill();
    },
    archfiend(ctx, w, h, P) {
      const cx = w / 2, s = Math.min(w, h);
      const ag = ctx.createRadialGradient(cx, h * 0.5, 4, cx, h * 0.5, s * 0.62); ag.addColorStop(0, hexA('#ff7a4a', 0.5)); ag.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = ag; ctx.fillRect(0, 0, w, h);
      groundShadow(ctx, cx, h * 0.93, s * 0.42);
      // grand wings
      ctx.fillStyle = lin(ctx, cx, h * 0.2, cx, h * 0.62, '#3a0d1a', '#180407');
      [-1, 1].forEach((d) => { blob(ctx, [[cx, h * 0.44], [cx + d * s * 0.6, h * 0.16], [cx + d * s * 0.46, h * 0.34], [cx + d * s * 0.62, h * 0.42], [cx + d * s * 0.44, h * 0.46], [cx + d * s * 0.56, h * 0.62], [cx + d * s * 0.22, h * 0.5]]); ctx.fill(); });
      // regal body
      ctx.fillStyle = lin(ctx, cx, h * 0.38, cx, h * 0.92, '#9c2f3a', '#4e1218');
      blob(ctx, [[cx - s * 0.26, h * 0.9], [cx - s * 0.28, h * 0.44], [cx - s * 0.1, h * 0.38], [cx + s * 0.1, h * 0.38], [cx + s * 0.28, h * 0.44], [cx + s * 0.26, h * 0.9]]); ctx.fill();
      // grand horns
      const hy = h * 0.3, r = s * 0.17;
      ctx.fillStyle = lin(ctx, cx, hy - r, cx, hy + r, '#c0463a', '#7a1f18');
      ctx.beginPath(); ctx.arc(cx, hy, r, 0, TAU); ctx.fill();
      ctx.fillStyle = '#1c0606'; [-1, 1].forEach((d) => { blob(ctx, [[cx + d * r * 0.7, hy - r * 0.6], [cx + d * (r + s * 0.18), hy - r * 1.2], [cx + d * (r + s * 0.2), hy - r * 2.4], [cx + d * (r + s * 0.06), hy - r * 2.3], [cx + d * r * 0.4, hy - r * 0.5]]); ctx.fill(); });
      eyes(ctx, [[cx - r * 0.45, hy], [cx + r * 0.45, hy]], '#ffe14a', true, 2.4);
      ctx.strokeStyle = '#2a0808'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(cx, hy + r * 0.4, r * 0.5, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
    },
    warlord(ctx, w, h, P) {
      const cx = w / 2, s = Math.min(w, h);
      groundShadow(ctx, cx, h * 0.9, s * 0.36);
      // black plate
      ctx.fillStyle = lin(ctx, cx, h * 0.4, cx, h * 0.9, '#3a3d44', '#15171c');
      blob(ctx, [[cx - s * 0.28, h * 0.9], [cx - s * 0.3, h * 0.44], [cx - s * 0.12, h * 0.38], [cx + s * 0.12, h * 0.38], [cx + s * 0.3, h * 0.44], [cx + s * 0.28, h * 0.9]]); ctx.fill();
      // pauldrons
      ctx.fillStyle = '#4a4e57'; [-1, 1].forEach((d) => { ctx.beginPath(); ctx.ellipse(cx + d * s * 0.26, h * 0.46, s * 0.1, s * 0.07, 0, 0, TAU); ctx.fill(); });
      ctx.strokeStyle = '#5b606b'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(cx, h * 0.5); ctx.lineTo(cx, h * 0.86); ctx.stroke();
      // greatsword planted
      ctx.strokeStyle = '#b9c0c8'; ctx.lineWidth = s * 0.05; ctx.beginPath(); ctx.moveTo(cx, h * 0.5); ctx.lineTo(cx, h * 0.96); ctx.stroke();
      ctx.strokeStyle = '#6b7079'; ctx.lineWidth = s * 0.06; ctx.beginPath(); ctx.moveTo(cx - s * 0.1, h * 0.54); ctx.lineTo(cx + s * 0.1, h * 0.54); ctx.stroke();
      // horned helm
      const hy = h * 0.32, r = s * 0.16;
      ctx.fillStyle = lin(ctx, cx, hy - r, cx, hy + r, '#454952', '#222530');
      ctx.beginPath(); ctx.arc(cx, hy, r, 0, TAU); ctx.fill();
      ctx.fillStyle = '#2a2d34'; ctx.fillRect(cx - r, hy - r * 0.1, r * 2, r * 0.4); // visor slit
      eyes(ctx, [[cx - r * 0.4, hy + r * 0.05], [cx + r * 0.4, hy + r * 0.05]], '#ff5a4a', true, 1.8);
      ctx.fillStyle = '#1a1c22'; [-1, 1].forEach((d) => { blob(ctx, [[cx + d * r, hy - r * 0.4], [cx + d * (r + s * 0.14), hy - r * 1.3], [cx + d * (r + s * 0.02), hy - r * 0.7]]); ctx.fill(); });
    }
  };
  const TAG_FALLBACK = { humanoid: 'bandit', beast: 'wolf', undead: 'skeleton', giant: 'ogre', monstrosity: 'harpy', fiend: 'demon', dragon: 'dragon' };

  A.creature = function (canvas, m) {
    if (!canvas) return;
    const { ctx, w, h } = dpiSetup(canvas);
    const P = paletteFor(m);
    backdrop(ctx, w, h, P, m.boss);
    // real artwork override: art/monsters/<id>.(png|webp|jpg|svg)
    if (A.drawSprite && m.id && A.drawSprite(ctx, 'art/monsters/' + m.id, 3, 3, w - 6, h - 6)) {
      ctx.strokeStyle = m.boss ? 'rgba(255,180,90,.55)' : 'rgba(255,255,255,.14)';
      ctx.lineWidth = 2; ctx.strokeRect(1, 1, w - 2, h - 2); return;
    }
    let fn = DRAW[m.id];
    if (!fn) { const t = (m.tags || []).find((x) => TAG_FALLBACK[x]); fn = DRAW[TAG_FALLBACK[t]] || DRAW.bandit; }
    ctx.save(); try { fn(ctx, w, h, P); } catch (e) {} ctx.restore();
    // soft frame
    ctx.strokeStyle = m.boss ? 'rgba(255,180,90,.55)' : 'rgba(255,255,255,.14)';
    ctx.lineWidth = 2; ctx.strokeRect(1, 1, w - 2, h - 2);
  };
})(window.Art);
