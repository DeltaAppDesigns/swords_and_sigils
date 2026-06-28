/* build 2026-06-09d */
/* Turn-based combat. The UI calls beginCombat() then combatAction() each turn. */
window.Engine = window.Engine || {};
(function (E) {
  const sum = (arr, k) => arr.reduce((a, b) => a + (b[k] || 0), 0);
  // roll a possibly-stacked damage bonus like "1d6+1d4" (each term rolled, plain numbers added)
  function rollDmg(rng, str) { return String(str).split('+').reduce((a, t) => { t = t.trim(); if (/^\d+d\d+$/.test(t)) return a + rng.rollNotation(t); const n = parseInt(t, 10); return a + (isNaN(n) ? 0 : n); }, 0); }

  E.beginCombat = function (state, enemy) {
    state.combat = { enemy: enemy, log: [], over: false, result: null, round: 1, buffs: [], defending: false, firstHit: true, mark: null };
    state.combat.log.push('A ' + enemy.name + ' — ' + enemy.desc + ' — bars your way!');
    return state.combat;
  };

  function critThreshold(critRange) { return 20 - Math.max(0, critRange); }

  function heroAttack(state, mods) {
    mods = mods || {};
    const hero = state.hero, c = state.combat, rng = state.rng, eff = E.effective(hero);
    const wpn = hero.equipment.weapon;
    const atkStat = wpn ? wpn.stat : eff.baseAttack;
    const roll = rng.d20();
    const critAt = critThreshold(eff.critRange + (mods.critRange || 0));
    const isCrit = roll >= critAt && roll > 1;
    const total = roll + eff.attackBonus + (mods.atk || 0);
    const ac = 10 + c.enemy.def;
    if (roll === 1 || (total < ac && !isCrit)) { c.log.push('You swing and miss.'); return; }
    let dice = wpn ? wpn.dmg : '1d2';
    let dmg = rng.rollNotation(dice) + E.mod(eff.stats[atkStat]);
    if (isCrit) dmg += rng.rollNotation(dice); // crit: extra weapon dice
    if (eff.dmgBonus) dmg += rollDmg(rng, eff.dmgBonus);
    if (mods.dmgBonus) dmg += rollDmg(rng, mods.dmgBonus);
    if (c.mark) dmg += rng.rollNotation(c.mark);
    // rogue backstab first hit
    if (c.firstHit && hero.abilities.indexOf('backstab') >= 0) { dmg *= 2; c.log.push('You strike from the shadows!'); }
    // rogue sneak attack: precision dice that scale with level, on every hit
    if (hero.abilities.indexOf('sneak_attack') >= 0) { const n = Math.max(1, Math.ceil(hero.level / 6)); const sa = rng.roll(n, 4); dmg += sa; c.log.push('Sneak attack — +' + sa + ' precision damage!'); }
    if (mods.mult) dmg = Math.round(dmg * mods.mult);
    dmg = Math.max(1, dmg);
    c.enemy.hp -= dmg;
    c.log.push((isCrit ? 'A critical hit! ' : 'You hit — ') + dmg + ' damage' + (isCrit ? '!' : '.'));
    if (eff.lifesteal > 0) { const h = Math.max(1, Math.round(dmg * eff.lifesteal)); hero.hp = Math.min(eff.maxHp, hero.hp + h); c.log.push('Your weapon drinks deep — you recover ' + h + ' HP.'); }
    c.firstHit = false;
  }

  function heroDefenseNow(state) {
    const eff = E.effective(state.hero);
    return eff.defense + sum(state.combat.buffs, 'def') + (state.combat.defending ? 4 : 0);
  }

  E.combatAction = function (state, action) {
    const c = state.combat; if (!c || c.over) return c;
    const hero = state.hero, rng = state.rng, eff = E.effective(hero);
    const before = c.log.length;
    c.defending = false;
    let acted = true;

    if (action.type === 'attack') {
      heroAttack(state);
    } else if (action.type === 'defend') {
      c.defending = true; c.log.push('You raise your guard, bracing for the next blow.');
    } else if (action.type === 'flee') {
      const chance = 0.35 + E.mod(eff.stats.dex) * 0.05;
      if (rng.next() < chance) { c.over = true; c.result = 'fled'; c.log.push('You break away and escape!'); return c; }
      c.log.push('You try to flee — but cannot break free!');
    } else if (action.type === 'item') {
      const it = hero.inventory.find((x) => x.uid === action.uid);
      if (it && it.use) { useConsumable(state, it); }
      else { c.log.push('Nothing happens.'); acted = false; }
    } else if (action.type === 'ability') {
      acted = useAbility(state, action.id);
    } else if (action.type === 'spell') {
      acted = castSpell(state, action.id);
    }

    if (c.log.length === before && acted) c.log.push('...');

    // enemy reaction if still alive and player actually used a turn
    if (c.enemy.hp <= 0) { winCombat(state); return c; }
    if (acted) enemyTurn(state);
    if (hero.hp <= 0) { c.over = true; c.result = 'defeat'; c.log.push('You fall. Darkness takes you...'); }
    // tick buffs/cooldowns
    c.buffs = c.buffs.filter((b) => { b.turns -= 1; return b.turns > 0; });
    if (c.mark && acted) { c.markTurns = (c.markTurns || 5) - 1; if (c.markTurns <= 0) c.mark = null; }
    for (const k in hero.cooldowns) { hero.cooldowns[k] = Math.max(0, hero.cooldowns[k] - 1); }
    if (hero.maxMana > 0 && hero.mana < hero.maxMana) hero.mana += 1; // channel the weave each round
    c.round += 1;
    return c;
  };

  function useConsumable(state, it) {
    const hero = state.hero, c = state.combat, rng = state.rng, eff = E.effective(hero), u = it.use;
    if (u.heal) { const h = rng.rollNotation(u.heal); hero.hp = Math.min(eff.maxHp, hero.hp + h); c.log.push('You drink the ' + it.name + ' — recover ' + h + ' HP.'); }
    if (u.mana) { hero.mana = Math.min(hero.maxMana, hero.mana + u.mana); c.log.push('Focus floods back (+' + u.mana + ').'); }
    if (u.cure) { delete c.enemy.appliedToHero; if (hero.status) hero.status[u.cure] = 0; c.log.push('The ' + u.cure + ' is neutralized.'); }
    if (u.buff) { c.buffs.push(Object.assign({}, u.buff)); c.log.push('Power surges through you.'); }
    if (u.spell) { const before = c.enemy.hp; const sp = DATA_SPELLS[u.spell]; const dmg = rng.rollNotation(sp.dmg) * (u.power || 1); c.enemy.hp -= dmg; c.log.push('The scroll unleashes ' + sp.name + ' — ' + dmg + ' damage!'); }
    // consume
    const i = hero.inventory.indexOf(it); if (i >= 0) hero.inventory.splice(i, 1);
  }

  function useAbility(state, id) {
    const hero = state.hero, c = state.combat, rng = state.rng;
    const ab = DATA_ABILITIES[id]; if (!ab) return false;
    if (hero.cooldowns[id] > 0) { c.log.push(ab.name + ' is not ready (' + hero.cooldowns[id] + ' turns).'); return false; }
    const ef = ab.effect || {};
    c.log.push('You use ' + ab.name + '!');
    if (ef.heal) { const eff = E.effective(hero); const h = rng.rollNotation(ef.heal); hero.hp = Math.min(eff.maxHp, hero.hp + h); c.log.push('You recover ' + h + ' HP.'); }
    if (ef.mana) { hero.mana = Math.min(hero.maxMana, hero.mana + ef.mana); c.log.push('Focus restored (+' + ef.mana + ').'); }
    if (ef.mark) { c.mark = ef.mark.dmgBonus; c.markTurns = ef.mark.turns; c.log.push('Your quarry is marked.'); }
    if (ef.payHp) { hero.hp = Math.max(1, hero.hp - ef.payHp); c.log.push('You spend your own blood (-' + ef.payHp + ' HP).'); }
    if (ef.fearUndead && c.enemy.tags && c.enemy.tags.indexOf('undead') >= 0 && rng.next() < ef.fearUndead) { c.enemy.status.afraid = 2; c.log.push('The ' + c.enemy.name + ' recoils in dread!'); }
    if (ef.atk !== undefined || ef.dmgBonus || ef.critRange) heroAttack(state, { atk: ef.atk || 0, dmgBonus: ef.dmgBonus, critRange: ef.critRange || 0 });
    if (ab.cooldown) hero.cooldowns[id] = ab.cooldown + 1;
    return true;
  }

  function castSpell(state, id) {
    const hero = state.hero, c = state.combat, rng = state.rng, eff = E.effective(hero);
    const sp = DATA_SPELLS[id]; if (!sp) return false;
    if (hero.mana < sp.cost) { c.log.push('Not enough focus to cast ' + sp.name + '.'); return false; }
    hero.mana -= sp.cost;
    c.log.push('You cast ' + sp.name + '!');
    if (sp.type === 'attack') {
      const roll = rng.d20() + eff.spellAtk; const ac = 10 + c.enemy.def;
      if (roll < ac) { c.log.push('The spell goes wide.'); }
      else {
        let dmg = rng.rollNotation(sp.dmg) + (eff.spellDmg || 0);
        if (sp.effect && sp.effect.vsUndead && c.enemy.tags.indexOf('undead') >= 0) dmg += rng.rollNotation('1d6') + sp.effect.vsUndead;
        c.enemy.hp -= dmg; c.log.push('It strikes for ' + dmg + ' ' + (sp.element || '') + ' damage!');
        if (sp.effect && sp.effect.lifesteal) { const h = Math.max(1, Math.round(dmg * sp.effect.lifesteal)); hero.hp = Math.min(eff.maxHp, hero.hp + h); c.log.push('You drain ' + h + ' HP.'); }
        if (sp.effect && sp.effect.slow) c.enemy.status.slow = 2;
      }
    } else if (sp.type === 'heal') {
      const h = rng.rollNotation(sp.heal); hero.hp = Math.min(eff.maxHp, hero.hp + h); c.log.push('Light mends you for ' + h + ' HP.');
    } else if (sp.type === 'buff') {
      c.buffs.push(Object.assign({}, sp.effect.buff)); c.log.push('A blessing settles over you.');
    } else if (sp.type === 'debuff') {
      if (sp.effect.root) { c.enemy.status.rooted = sp.effect.root; c.log.push('The ' + c.enemy.name + ' is held fast!'); }
      if (sp.effect.curse) { c.enemy.status.curse = sp.effect.curse; c.log.push('A hex settles on the ' + c.enemy.name + '.'); }
    }
    return true;
  }

  function enemyTurn(state) {
    const hero = state.hero, c = state.combat, rng = state.rng, en = c.enemy;
    // status on enemy
    en.status = en.status || {};
    if (en.special === 'regen' && en.hp > 0 && en.hp < en.maxHp) { en.hp = Math.min(en.maxHp, en.hp + 4); c.log.push('The ' + en.name + ' knits its wounds (+4 HP).'); }
    if (en.status.afraid > 0) { en.status.afraid--; c.log.push('The ' + en.name + ' cowers, unable to act.'); return; }
    if (en.status.rooted > 0) { en.status.rooted--; c.log.push('The ' + en.name + ' strains against the roots but cannot reach you.'); return; }
    const atkPenalty = (en.status.curse ? en.status.curse.atk || 0 : 0) + (en.status.slow ? -2 : 0);
    if (en.status.slow) en.status.slow--;
    if (en.status.curse) { en.status.curse.turns--; if (en.status.curse.turns <= 0) en.status.curse = null; }
    const roll = rng.d20() + en.atk + atkPenalty;
    const def = heroDefenseNow(state);
    // dodge (evasion passive)
    if (hero.abilities.indexOf('evasion') >= 0 && rng.next() < 0.10) { c.log.push('You slip aside — the ' + en.name + '\'s blow finds nothing.'); return; }
    if (roll < def) { c.log.push('The ' + en.name + ' attacks — and misses.'); return; }
    let dmg = rng.rollNotation(en.dmg);
    let flavor = '';
    if (en.special === 'fire') { const f = rng.rollNotation('1d6'); dmg += f; flavor = ' (fire sears you for ' + f + ')'; }
    if (en.special === 'poison' && rng.next() < 0.5) { hero.status = hero.status || {}; hero.status.poison = 3; flavor = ' You are poisoned!'; }
    if (en.special === 'drain') { hero.baseMaxHp = Math.max(5, hero.baseMaxHp - 1); flavor = ' Its touch withers you (max HP -1).'; }
    if (en.special === 'curse' && rng.next() < 0.4) { c.buffs.push({ atk: -2, turns: 3 }); flavor = ' A curse saps your strength.'; }
    if (en.special === 'paralyze' && rng.next() < 0.25) { hero.status = hero.status || {}; hero.status.stunned = 1; flavor = ' You are paralyzed!'; }
    hero.hp -= dmg;
    c.log.push('The ' + en.name + ' hits you for ' + dmg + ' damage.' + flavor);
    // poison tick
    if (hero.status && hero.status.poison > 0) { const p = 2; hero.hp -= p; hero.status.poison--; c.log.push('Poison courses through you (-' + p + ' HP).'); }
  }

  function winCombat(state) {
    const hero = state.hero, c = state.combat, rng = state.rng, en = c.enemy;
    c.over = true; c.result = 'victory';
    c.log.push('The ' + en.name + ' falls!');
    const ups = E.gainXp(hero, en.xp);
    c.log.push('You gain ' + en.xp + ' experience.');
    c.xpGain = en.xp; c.levelUps = ups;
    // loot
    const drops = [];
    if (en.boss || rng.next() < (en.lootChance || 0)) {
      const it = Gen.item(rng, hero.level, { classId: hero.classId, quality: en.boss ? 'boss' : (en.tags && en.tags.indexOf('humanoid') >= 0 ? 'good' : 'normal') });
      hero.inventory.push(it); drops.push(it);
      c.log.push('You loot: ' + it.name + ' (' + it.rarityName + ').');
    }
    const gold = rng.int(en.boss ? 50 : 3, en.boss ? 200 : 25);
    hero.gold += gold; c.goldGain = gold; c.drops = drops;
    c.log.push('You find ' + gold + ' gold.');
    if (ups.length) c.log.push('★ You reached level ' + hero.level + '!');
  }
})(window.Engine);
