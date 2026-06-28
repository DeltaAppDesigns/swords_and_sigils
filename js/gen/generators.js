/* build 2026-06-09d */
/* Procedural generators: turn data tables + a seeded RNG into named, detailed entities. */
window.Gen = (function () {
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const dedupe = (s) => s.replace(/([a-z])\1\1+/gi, '$1$1').replace(/(.)\1$/i, '$1');

  /* ---------- names ---------- */
  function personName(rng, style) {
    const S = DATA_NAMES.styles[style] || DATA_NAMES.styles.human;
    let n = rng.pick(S.pre);
    if (rng.chance(0.5)) n += rng.pick(S.mid);
    n += rng.pick(S.suf);
    n = dedupe(cap(n.toLowerCase()));
    return n;
  }
  function fullName(rng, style, opts) {
    opts = opts || {};
    let n = personName(rng, style);
    if (opts.surname && DATA_NAMES.surnamesByStyle[style] && rng.chance(0.7)) n += ' ' + rng.pick(DATA_NAMES.surnamesByStyle[style]);
    if (opts.title) n += ' ' + rng.pick(DATA_NAMES.titles);
    return n;
  }
  function placeName(rng) { return dedupe(rng.pick(DATA_NAMES.places.pre) + rng.pick(DATA_NAMES.places.suf)); }
  function wildsName(rng) { return rng.pick(DATA_NAMES.places.wilds); }
  function dungeonName(rng) { return rng.pick(DATA_NAMES.places.dungeons); }

  /* ---------- NPC ---------- */
  function npc(rng) {
    const race = rng.weighted(DATA_RACES.map((r) => ({ item: r, weight: r.id === 'human' ? 4 : 2 })));
    const attitude = rng.weighted([['hostile', 1], ['wary', 3], ['neutral', 4], ['friendly', 3], ['devoted', 1]]);
    return {
      name: fullName(rng, race.nameStyle, { surname: rng.chance(0.4) }),
      race: race.name,
      role: rng.pick(DATA_TRAITS.roles),
      appearance: rng.pick(DATA_TRAITS.appearance),
      personality: rng.pick(DATA_TRAITS.personality),
      motivation: rng.pick(DATA_TRAITS.motivation),
      quirk: rng.pick(DATA_TRAITS.quirk),
      attitude: attitude
    };
  }
  function npcDescription(n) {
    return n.name + ', a ' + n.race.toLowerCase() + ' ' + n.role + ' with ' + n.appearance +
      ' — ' + n.personality + ', driven ' + n.motivation + '. (They ' + n.quirk + '.)';
  }

  /* ---------- items ---------- */
  function rarityFor(rng, level, quality) {
    // quality: 'normal' | 'good' | 'boss'
    let table = [['common', 50], ['uncommon', 30], ['rare', 14], ['epic', 5], ['legendary', 1]];
    if (quality === 'good') table = [['common', 10], ['uncommon', 35], ['rare', 35], ['epic', 16], ['legendary', 4]];
    if (quality === 'boss') table = [['rare', 25], ['epic', 45], ['legendary', 30]];
    // higher level nudges rarity up a touch
    const bump = Math.min(20, level * 2);
    table = table.map(([id, w], i) => [id, w + (i >= 2 ? bump : 0)]);
    const id = rng.weighted(table.map(([i, w]) => ({ item: i, weight: w })));
    return DATA_ITEMS.rarities.find((r) => r.id === id);
  }
  function applyEffect(into, eff) {
    if (!eff) return;
    for (const k in eff) {
      if (k === 'stat') { into.stat = into.stat || {}; for (const s in eff.stat) into.stat[s] = (into.stat[s] || 0) + eff.stat[s]; }
      else if (k === 'dmgBonus') into.dmgBonus = into.dmgBonus ? (into.dmgBonus + '+' + eff.dmgBonus.replace('+', '')) : eff.dmgBonus;
      else if (typeof eff[k] === 'number') into[k] = (into[k] || 0) + eff[k];
      else into[k] = eff[k];
    }
  }
  function item(rng, level, opts) {
    opts = opts || {};
    const quality = opts.quality || 'normal';
    // consumable?
    if (opts.kind === 'consumable' || (!opts.kind && rng.chance(0.28))) {
      const c = rng.pick(DATA_ITEMS.consumables);
      return Object.assign({ uid: rng.int(1, 1e9), slot: 'consumable', rarity: DATA_ITEMS.rarities[0], value: 12 }, c);
    }
    const rarity = rarityFor(rng, level, quality);
    const isWeapon = opts.kind === 'weapon' ? true : opts.kind === 'armor' ? false : rng.chance(0.6);
    let wpool = DATA_ITEMS.weapons;
    if (isWeapon && opts.classId) { const f = wpool.filter((x) => !x.for || x.for.indexOf(opts.classId) >= 0); if (f.length) wpool = f; }
    const base = isWeapon ? rng.pick(wpool) : rng.pick(DATA_ITEMS.armors);
    const material = rng.weighted(DATA_ITEMS.materials.map((m) => ({ item: m, weight: m.weight })));
    const effects = {};
    applyEffect(effects, material.mod);
    // affixes
    const usedPre = [], usedSuf = [];
    let prefix = null, suffix = null;
    let n = rarity.affixes;
    if (n >= 1) { prefix = rng.pick(DATA_ITEMS.prefixes); applyEffect(effects, prefix.effect); }
    if (n >= 2) { suffix = rng.pick(DATA_ITEMS.suffixes); applyEffect(effects, suffix.effect); }
    if (n >= 3) { const p2 = rng.pick(DATA_ITEMS.prefixes); if (p2 !== prefix) applyEffect(effects, p2.effect); }
    // curse
    let curse = null;
    if (effects.curseRisk && rng.chance(0.5)) { curse = rng.pick(DATA_ITEMS.curses); applyEffect(effects, curse.effect); }
    // name
    let name;
    if (rarity.named) {
      name = rng.pick(DATA_NAMES.itemPrefix) + rng.pick(DATA_NAMES.itemSuffix).toLowerCase();
      name = cap(name);
    } else {
      name = cap(material.name) + ' ' + base.name;
      if (prefix) name = prefix.name + ' ' + name;
      if (suffix) name = name + ' ' + suffix.name;
    }
    const value = Math.round((isWeapon ? 20 : 18) * rarity.value * (1 + level * 0.2));
    const it = {
      uid: rng.int(1, 1e9), name: name, base: base.id, kind: base.kind, slot: base.kind,
      icon: base.icon, tint: material.tint, rarityId: rarity.id, rarityName: rarity.name, rarityColor: rarity.color,
      material: material.name, stat: base.stat, ranged: !!base.ranged, two: !!base.two, focus: !!base.focus,
      dmg: base.dmg, def: base.def || 0, effects: effects, value: value, curse: curse ? curse.name : null
    };
    // flavor / lore
    const loreBits = [];
    if (rarity.named) loreBits.push('It is ' + rng.pick(DATA_ITEMS.origins) + '.');
    if (prefix) loreBits.push(prefix.lore);
    if (suffix) loreBits.push(suffix.lore);
    if (curse) loreBits.push('Yet it is cursed — ' + curse.lore);
    it.lore = loreBits.join(' ');
    it.desc = base.desc;
    return it;
  }
  function startingKit(rng, cls) {
    const w = DATA_ITEMS.weapons.find((x) => x.id === cls.gear.weapon) || DATA_ITEMS.weapons[0];
    const a = DATA_ITEMS.armors.find((x) => x.id === cls.gear.armor) || DATA_ITEMS.armors[0];
    const mk = (base) => ({ uid: rng.int(1, 1e9), name: cap(base.name), base: base.id, kind: base.kind, slot: base.kind,
      icon: base.icon, tint: '#9aa0a6', rarityId: 'common', rarityName: 'Common', rarityColor: '#cfcfcf', material: 'plain',
      stat: base.stat, ranged: !!base.ranged, two: !!base.two, focus: !!base.focus, dmg: base.dmg, def: base.def || 0, effects: {}, value: 8, lore: '', desc: base.desc });
    const kit = [mk(w), mk(a)];
    const pot = DATA_ITEMS.consumables[0];
    kit.push(Object.assign({ uid: rng.int(1, 1e9), slot: 'consumable', rarity: DATA_ITEMS.rarities[0] }, pot));
    kit.push(Object.assign({ uid: rng.int(1, 1e9), slot: 'consumable' }, pot));
    return kit;
  }

  /* ---------- monsters ---------- */
  function monster(rng, level, opts) {
    opts = opts || {};
    let pool = DATA_MONSTERS;
    if (opts.boss) pool = pool.filter((m) => m.tags.indexOf('boss') >= 0);
    else {
      const maxTier = Math.min(3, 1 + Math.floor(level / 3));
      pool = pool.filter((m) => m.tags.indexOf('boss') < 0 && m.tier <= maxTier && m.tier >= Math.max(1, maxTier - 1));
      if (opts.tags) { const f = pool.filter((m) => m.tags.some((t) => opts.tags.indexOf(t) >= 0)); if (f.length) pool = f; }
    }
    if (opts.id) { const f = DATA_MONSTERS.find((m) => m.id === opts.id); if (f) pool = [f]; }
    if (!pool.length) pool = DATA_MONSTERS.filter((m) => m.tags.indexOf('boss') < 0);
    const m = rng.pick(pool);
    const lv = Math.max(1, level + (opts.boss ? 0 : rng.int(-1, 1)));
    const hp = Math.round(m.hp * (1 + (lv - 1) * 0.15));
    return {
      id: m.id, name: m.name, desc: m.desc, tags: m.tags.slice(),
      maxHp: hp, hp: hp, atk: m.atk + Math.floor((lv - 1) / 3), dmg: m.dmg, def: m.def + Math.floor((lv - 1) / 4),
      special: m.special || null, xp: Math.round(m.xp * (1 + (lv - 1) * 0.25)), lootChance: m.loot, level: lv,
      boss: m.tags.indexOf('boss') >= 0, status: {}
    };
  }

  /* ---------- factions & villain ---------- */
  function faction(rng) {
    const a = rng.pick(DATA_WORLD.factionArchetypes);
    return { id: a.id, name: rng.pick(a.name) + ' ' + rng.pick(a.theme), goal: a.goal, align: a.align, color: a.color, sigilSeed: rng.int(1, 1e9) };
  }
  function threat(rng) {
    return rng.pick([
      'a plague that will not let the dead lie still',
      'an army of horrors pouring out of {dungeon}',
      'a star fallen to earth that is hatching something',
      'a curse spreading from town to town like frost',
      'a ritual that will tear open the Veil itself',
      'a hunger that empties whole villages overnight'
    ]);
  }
  function villain(rng, world) {
    const useMonster = rng.chance(0.5);
    let name, title, bossId, kind;
    const titlePool = ['the Sunless King', 'the Ashen Queen', 'the Worm That Walks', 'the Pale Tyrant', 'the Hollow Crown', 'the Unmaker', 'the Dread Marshal', 'Witch of the Veil'];
    if (useMonster) {
      const bm = rng.pick(DATA_MONSTERS.filter((m) => m.tags.indexOf('boss') >= 0));
      bossId = bm.id; kind = bm.name;
      name = (bm.id === 'lich') ? fullName(rng, 'infernal', {}) : fullName(rng, rng.pick(['infernal', 'human', 'orc']), {});
      title = rng.pick(titlePool);
    } else {
      const style = rng.pick(['human', 'infernal', 'elf', 'orc']);
      name = fullName(rng, style, { surname: rng.chance(0.5) });
      title = rng.pick(titlePool);
      bossId = rng.pick(['warlord', 'lich', 'archfiend']); kind = 'a mortal grown into something far worse';
    }
    return { name, title, kind, bossId, threat: threat(rng) };
  }

  /* ---------- the whole world ---------- */
  function world(seed) {
    const rng = RNG(seed);
    const realm = rng.pick(DATA_WORLD.realmNames);
    const biome = rng.pick(DATA_WORLD.biomes);
    const villainFaction = faction(rng);
    const allyFaction = faction(rng);
    const villn = villain(rng, { realm });
    const places = [];
    const usedNames = {};
    const nSettle = rng.int(3, 4);
    for (let i = 0; i < nSettle; i++) {
      let nm; do { nm = placeName(rng); } while (usedNames[nm]); usedNames[nm] = 1;
      const kind = rng.pick(DATA_WORLD.settlementKinds);
      places.push({ name: nm, kind: kind.kind, size: kind.size, services: kind.services.slice() });
    }
    const wilds = []; for (let i = 0; i < 3; i++) wilds.push(wildsName(rng));
    const dungeons = []; for (let i = 0; i < 3; i++) dungeons.push(dungeonName(rng));
    return {
      seed: seed, realm, biome, villain: villn, villainFaction, allyFaction,
      places, wilds: [...new Set(wilds)], dungeons: [...new Set(dungeons)],
      startPlace: places[0].name, finalDungeon: dungeons[0]
    };
  }

  return { personName, fullName, placeName, wildsName, dungeonName, npc, npcDescription, item, startingKit, monster, faction, villain, threat, world };
})();
