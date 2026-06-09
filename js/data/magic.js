/* build 2026-06-08b */
/* Spells and class abilities. Combat reads these by id. cost = mana/focus points. */
window.DATA_SPELLS = {
  // ---- offensive ----
  firebolt:      { name: 'Firebolt', type: 'attack', cost: 1, stat: 'int', dmg: '2d8', element: 'fire', desc: 'A dart of roaring flame.' },
  frost_lance:   { name: 'Frost Lance', type: 'attack', cost: 2, stat: 'int', dmg: '3d8', element: 'frost', effect: { slow: 1 }, desc: 'A spear of blue ice that numbs the limbs.' },
  eldritch_blast:{ name: 'Eldritch Blast', type: 'attack', cost: 1, stat: 'cha', dmg: '1d12+4', element: 'force', effect: { lifesteal: 0.3 }, desc: 'A beam of crackling otherworldly force that feeds its caster.' },
  radiant_smite: { name: 'Radiant Smite', type: 'attack', cost: 2, stat: 'wis', dmg: '3d6', element: 'radiant', effect: { vsUndead: 2 }, desc: 'Holy light that scours the unclean.' },
  drain_life:    { name: 'Drain Life', type: 'attack', cost: 2, stat: 'cha', dmg: '2d8', element: 'necrotic', effect: { lifesteal: 0.5 }, desc: 'Steals the warmth of the living.' },
  hex:           { name: 'Hex', type: 'debuff', cost: 1, stat: 'cha', effect: { curse: { atk: -2, turns: 4 } }, desc: 'A whispered word that weakens the cursed.' },
  entangle:      { name: 'Entangle', type: 'debuff', cost: 1, stat: 'dex', effect: { root: 2 }, desc: 'Roots and vines seize the foe.' },
  // ---- support ----
  heal:          { name: 'Heal', type: 'heal', cost: 2, stat: 'wis', heal: '2d8+2', desc: 'Mends wounds with a prayer.' },
  mend_wounds:   { name: 'Mend Wounds', type: 'heal', cost: 2, stat: 'int', heal: '2d6+2', desc: 'Arcane threads knit torn flesh together.' },
  bless:         { name: 'Bless', type: 'buff', cost: 1, stat: 'wis', effect: { buff: { atk: 2, turns: 4 } }, desc: 'Favor of the divine guides your strikes.' },
  arcane_shield: { name: 'Arcane Shield', type: 'buff', cost: 1, stat: 'int', effect: { buff: { def: 4, turns: 3 } }, desc: 'A shimmering barrier of force.' }
};

window.DATA_ABILITIES = {
  power_strike:   { name: 'Power Strike', active: true, cost: 0, cooldown: 2, effect: { atk: 3, dmgBonus: '1d6' }, desc: 'A committed blow that trades guard for ruin.' },
  second_wind:    { name: 'Second Wind', active: true, cost: 0, cooldown: 4, effect: { heal: '2d6+4' }, desc: 'Dig deep and shrug off your wounds.' },
  aimed_shot:     { name: 'Aimed Shot', active: true, cost: 0, cooldown: 2, effect: { atk: 4, critRange: 2 }, desc: 'Steady the breath and find the gap.' },
  hunters_mark:   { name: "Hunter's Mark", active: true, cost: 0, cooldown: 3, effect: { mark: { dmgBonus: '1d6', turns: 5 } }, desc: 'Mark your quarry; every hit bites deeper.' },
  backstab:       { name: 'Backstab', passive: true, effect: { firstHitMult: 2 }, desc: 'Your first strike each fight, from the shadows, hits twice as hard.' },
  sneak_attack:   { name: 'Sneak Attack', passive: true, effect: { sneakDice: true }, desc: 'You strike where it hurts — every hit adds precision damage that grows as you level.' },
  evasion:        { name: 'Evasion', passive: true, effect: { dodge: 0.15 }, desc: 'You are simply not where the blow lands.' },
  arcane_recovery:{ name: 'Arcane Recovery', active: true, cost: 0, cooldown: 4, effect: { mana: 3 }, desc: 'Draw the weave back into yourself.' },
  turn_undead:    { name: 'Turn Undead', active: true, cost: 0, cooldown: 3, effect: { fearUndead: 0.5 }, desc: 'Brandish your faith; the dead recoil.' },
  dark_pact:      { name: 'Dark Pact', active: true, cost: 0, cooldown: 4, effect: { payHp: 4, atk: 5, dmgBonus: '2d6' }, desc: 'Spend your own blood for a moment of terrible power.' }
};
