/* build 2026-06-09d */
/* Seeded random number generation. Deterministic: a seed always yields the same world. */
(function () {
  // hash a string seed into a 32-bit integer
  function hashSeed(str) {
    str = String(str);
    let h = 1779033703 ^ str.length;
    for (let i = 0; i < str.length; i++) {
      h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
      h = (h << 13) | (h >>> 19);
    }
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return (h ^= h >>> 16) >>> 0;
  }

  // mulberry32 PRNG
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // An RNG instance bound to a seed, with game-flavored helpers.
  // State (the running integer) is exposed so in-play randomness can be saved/restored.
  function RNG(seed) {
    const numericSeed = (typeof seed === 'number') ? (seed >>> 0) : hashSeed(seed);
    let s = numericSeed;
    const next = function () {
      s |= 0; s = (s + 0x6D2B79F5) | 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const api = {
      getState: () => s,
      setState: (v) => { s = v >>> 0; },
      seed: seed,
      numericSeed: numericSeed,
      next: next,                                   // float [0,1)
      int: (min, max) => Math.floor(next() * (max - min + 1)) + min,  // inclusive
      float: (min, max) => next() * (max - min) + min,
      chance: (p) => next() < p,                    // p in [0,1]
      pick: (arr) => arr[Math.floor(next() * arr.length)],
      picks: (arr, n) => api.shuffle(arr.slice()).slice(0, n),
      shuffle: (arr) => { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); const t = arr[i]; arr[i] = arr[j]; arr[j] = t; } return arr; },
      weighted: (entries) => {                      // entries: [{ item, weight }] or [[item, weight]]
        const norm = entries.map((e) => Array.isArray(e) ? { item: e[0], weight: e[1] } : e);
        let total = 0; norm.forEach((e) => total += (e.weight || 1));
        let r = next() * total;
        for (const e of norm) { r -= (e.weight || 1); if (r <= 0) return e.item; }
        return norm[norm.length - 1].item;
      },
      // dice
      die: (sides) => Math.floor(next() * sides) + 1,
      roll: (n, sides) => { let s = 0; for (let i = 0; i < n; i++) s += Math.floor(next() * sides) + 1; return s; },
      d20: () => Math.floor(next() * 20) + 1,
      // parse "2d6+1" style
      rollNotation: (str) => {
        const m = /^(\d+)d(\d+)([+-]\d+)?$/.exec(String(str).replace(/\s/g, ''));
        if (!m) return 0;
        return api.roll(+m[1], +m[2]) + (m[3] ? +m[3] : 0);
      },
      // a derived child RNG (independent stream) for sub-generation
      child: (salt) => RNG(numericSeed ^ hashSeed(salt))
    };
    return api;
  }

  function randomSeedString() {
    const A = 'BCDFGHJKLMNPQRSTVWXYZ', B = 'AEIOU';
    let s = '';
    for (let i = 0; i < 3; i++) { s += A[Math.floor(Math.random() * A.length)]; s += B[Math.floor(Math.random() * B.length)]; }
    return s + '-' + Math.floor(Math.random() * 9000 + 1000);
  }

  window.RNG = RNG;
  window.hashSeed = hashSeed;
  window.randomSeedString = randomSeedString;
})();
