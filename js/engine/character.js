/* build 2026-06-08b */
/* Character creation, derived stats, equipment, and leveling. */
window.Engine = window.Engine || {};
(function (E) {
  const STAT_KEYS = ['str', 'dex', 'con', 'int', 'wis', 'cha'];
  E.STAT_KEYS = STAT_KEYS;
  E.mod = (v) => Math.floor((v - 10) / 2);
  E.prof = (level) => 2 + Math.floor((level - 1) / 4);
  const race = (id) => DATA_RACES.find((r) => r.id === id);
  const cls = (id) => DATA_CLASSES.find((c) => c.id === id);
  const bg = (id) => DATA_BACKGROUNDS.find((b) => b.id === id);
  E.raceById = race; E.classById = cls; E.bgById = bg;

  // 4d6-drop-lowest, six values (uses Math.random — creation is the player's, not the world seed)
  E.rollStatArray = function () {
    const out = [];
    for (let i = 0; i < 6; i++) {
      const d = [0, 0, 0, 0].map(() => Math.floor(Math.random() * 6) + 1).sort((a, b) => a - b);
      out.push(d[1] + d[2] + d[3]);
    }
    return out.sort((a, b) => b - a); // high to low
  };

  // Assign a high-to-low array onto stats, best to the class's most useful stats.
  E.assignByClass = function (values, classId) {
    const c = cls(classId);
    const priority = { str: 1, dex: 1, con: 1, int: 1, wis: 1, cha: 1 };
    priority[c.primary] = 5; priority.con += 2;
    if (c.baseAttack !== c.primary) priority[c.baseAttack] += 1;
    const order = STAT_KEYS.slice().sort((a, b) => priority[b] - priority[a]);
    const stats = {};
    order.forEach((k, i) => { stats[k] = values[i]; });
    return stats;
  };

  E.createHero = function (draft) {
    const r = race(draft.raceId), c = cls(draft.classId), b = bg(draft.bgId);
    const stats = {}; STAT_KEYS.forEach((k) => stats[k] = draft.stats[k]);
    // racial + background bonuses
    for (const k in r.statMods) stats[k] += r.statMods[k];
    if (b.bonus) stats[b.bonus] += 1;
    const conMod = E.mod(stats.con);
    const dwarfBonus = r.id === 'dwarf' ? 2 : 0;
    const baseMaxHp = c.hpDie + conMod + dwarfBonus + 4;
    const isCaster = c.role === 'caster';
    const maxMana = isCaster ? 3 + E.mod(stats[c.primary]) + 1 : 0;
    const hero = {
      name: draft.name, raceId: r.id, classId: c.id, bgId: b.id,
      raceName: r.name, className: c.name, bgName: b.name,
      level: 1, xp: 0, stats: stats,
      baseMaxHp: baseMaxHp, hp: baseMaxHp,
      maxMana: maxMana, mana: maxMana,
      abilities: c.abilities.slice(), spells: c.spells.slice(),
      skills: b.skills.slice(), cooldowns: {},
      equipment: { weapon: null, armor: null, shield: null },
      inventory: [], gold: 25 + Math.floor(Math.random() * 20),
      flags: {}, rep: {}, clues: 0,
      journal: { npcs: [], places: [], items: [] },
      sigilSeed: Math.floor(Math.random() * 1e9)
    };
    // starting kit
    const kit = Gen.startingKit(RNG(hero.sigilSeed), c);
    kit.forEach((it) => hero.inventory.push(it));
    E.equip(hero, kit[0]); E.equip(hero, kit[1]);
    return hero;
  };

  E.xpForNext = (level) => level * 40;

  E.effective = function (hero) {
    const stats = {}; STAT_KEYS.forEach((k) => stats[k] = hero.stats[k]);
    let hpBonus = 0, defBonus = 0, atkBonus = 0, dmgBonus = '', lifesteal = 0, critRange = 0;
    ['weapon', 'armor', 'shield'].forEach((slot) => {
      const it = hero.equipment[slot]; if (!it || !it.effects) return;
      const ef = it.effects;
      if (ef.stat) for (const k in ef.stat) stats[k] = (stats[k] || 0) + ef.stat[k];
      hpBonus += ef.hp || 0; defBonus += ef.def || 0; atkBonus += ef.atk || 0;
      if (ef.dmgBonus) dmgBonus = dmgBonus ? dmgBonus + '+' + ef.dmgBonus.replace('+', '') : ef.dmgBonus;
      lifesteal += ef.lifesteal || 0; critRange += ef.critRange || 0;
    });
    const c = cls(hero.classId);
    const armorDef = (hero.equipment.armor ? hero.equipment.armor.def : 0) + (hero.equipment.shield ? hero.equipment.shield.def : 0);
    const maxHp = hero.baseMaxHp + hpBonus;
    return {
      stats,
      maxHp,
      defense: 10 + E.mod(stats.dex) + armorDef + defBonus,
      attackBonus: E.mod(stats[c.baseAttack]) + E.prof(hero.level) + atkBonus,
      spellDC: 8 + E.mod(stats[c.primary]) + E.prof(hero.level),
      spellAtk: E.mod(stats[c.primary]) + E.prof(hero.level) + 2,
      dmgBonus, lifesteal, critRange,
      primary: c.primary, baseAttack: c.baseAttack
    };
  };

  E.skillMod = function (hero, skill) {
    const stat = DATA_SKILLS[skill] || 'str';
    const eff = E.effective(hero);
    let m = E.mod(eff.stats[stat]);
    if (hero.skills.indexOf(skill) >= 0) m += E.prof(hero.level);
    return m;
  };

  E.equip = function (hero, item) {
    if (!item) return false;
    const slot = item.kind === 'weapon' ? 'weapon' : item.kind === 'shield' ? 'shield' : item.kind === 'armor' ? 'armor' : null;
    if (!slot) return false;
    if (item.curse && hero.equipment[slot] && hero.equipment[slot].effects && hero.equipment[slot].effects.cannotUnequip) return false;
    hero.equipment[slot] = item;
    // recompute hp cap; keep current hp within bounds
    const eff = E.effective(hero); if (hero.hp > eff.maxHp) hero.hp = eff.maxHp;
    return true;
  };

  E.gainXp = function (hero, n) {
    hero.xp += n; const ups = [];
    while (hero.xp >= E.xpForNext(hero.level)) { hero.xp -= E.xpForNext(hero.level); ups.push(E.levelUp(hero)); }
    return ups;
  };

  E.levelUp = function (hero) {
    hero.level += 1;
    const c = cls(hero.classId);
    const conMod = E.mod(hero.stats.con), dwarfBonus = hero.raceId === 'dwarf' ? 2 : 0;
    const gain = Math.ceil(c.hpDie / 2) + 1 + conMod + dwarfBonus;
    hero.baseMaxHp += Math.max(1, gain);
    // every 2nd level: +1 to two useful stats
    const notes = ['You are now level ' + hero.level + '.', 'Max HP increased.'];
    if (hero.level % 2 === 0) {
      const order = [c.primary, c.baseAttack, 'con'];
      order.slice(0, 2).forEach((k) => { hero.stats[k] = Math.min(20, hero.stats[k] + 1); });
      notes.push('Your ' + order.slice(0, 2).join(' and ') + ' improved.');
    }
    if (hero.maxMana > 0) { hero.maxMana += 1; notes.push('You gained a spell point.'); }
    // full restore on level
    const eff = E.effective(hero); hero.hp = eff.maxHp; hero.mana = hero.maxMana;
    return notes;
  };

  E.rest = function (hero) {
    const eff = E.effective(hero); hero.hp = eff.maxHp; hero.mana = hero.maxMana; hero.cooldowns = {};
  };
})(window.Engine);
