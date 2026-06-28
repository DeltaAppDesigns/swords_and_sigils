/* build 2026-06-09d */
/* Optional real-artwork loader. If an image file exists under art/ (e.g.
   art/monsters/goblin.png), the game draws it instead of the code-drawn art.
   If the file is missing, everything silently falls back to the drawn art.
   This is how you give Sword & Sigil true painted artwork — drop in PNGs.
   Fully offline: the service worker caches each image after first load. */
(function (A) {
  if (!A) return;
  const EXTS = ['.png', '.webp', '.jpg', '.svg'];
  const cache = {};            // base path -> { state, img, i }
  const hasImage = (typeof Image !== 'undefined');
  let redraw = null, rT = null;

  A.setRedraw = function (fn) { redraw = fn; };
  function scheduleRedraw() { if (!redraw) return; clearTimeout(rT); rT = setTimeout(() => { try { redraw(); } catch (e) {} }, 40); }

  function tryNext(base, rec) {
    if (rec.i >= EXTS.length) { rec.state = 'fail'; return; }
    const img = new Image();
    img.onload = function () { if (img.naturalWidth > 0) { rec.state = 'ok'; rec.img = img; scheduleRedraw(); } else { rec.i++; tryNext(base, rec); } };
    img.onerror = function () { rec.i++; tryNext(base, rec); };
    img.src = base + EXTS[rec.i];
  }

  // Return a ready <img> for the given base path (no extension), or null.
  A.sprite = function (base) {
    if (!hasImage) return null;
    let rec = cache[base];
    if (!rec) { rec = cache[base] = { state: 'loading', img: null, i: 0 }; tryNext(base, rec); }
    return rec.state === 'ok' ? rec.img : null;
  };

  // Draw a sprite "contain"-fitted into the box. Returns true if it drew.
  A.drawSprite = function (ctx, base, x, y, w, h) {
    const img = A.sprite(base);
    if (!img) return false;
    const iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height;
    if (!iw || !ih) return false;
    const scale = Math.min(w / iw, h / ih);
    const dw = iw * scale, dh = ih * scale;
    try { ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh); } catch (e) { return false; }
    return true;
  };
})(window.Art);
