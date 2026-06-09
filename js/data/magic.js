/* build 2026-06-09b */
/* Spells and class abilities. Combat reads these by id. cost = mana/focus points. */
window.DATA_SPELLS = {
  // ---- offensive ----
  firebolt:      { name: 'Firebolt', type: 'attack', cost: 1, stat: 'int', dmg: '2d8', element: 'fire', desc: 'A dart of roaring flame.' },
  frost_lance:   { name: 'Frost Lance', type: 'attack', cost: 2, stat: 'int', dmg: '3d8', element: 'frost', effect: { slow: 1 }, desc: 'A spear of blue ice that numbs the limbs.' },
  eldritch_blast:{ name: 'Eldritch Blast', type: 'attack', cost: 1, stat: 'cha', dmg: '1d12+4', element: 'force', effect: { lifesteal: 0.3 }, desc: 'A beam of crackling otherworldly force that feeds its caster.' },
  radiant_smite: { name: 'Radiant Smite', type: 'attack', cost: 2, stat: 'wis', dmg: '3d8', element: 'radiant', effect: { vsUndead: 2 }, desc: 'Holy light that scours the unclean.' },
  drain_life:    { name: 'Drain Life', type: 'attack', cost: 2, stat: 'cha', dmg: '2d8', element: 'necrotic', effect: { lifesteal: 0.5 }, desc: 'Steals the warmth of the living.' },
  hex:           { name: 'Hex', type: 'debuff', cost: 1, stat: 'cha', effect: { curse: { atk: -2, turns: 4 } }, desc: 'A whispered word that weakens the cursed.' },
  entangle:      { name: 'Entangle', type: 'debuff', cost: 1, stat: 'dex', effect: { root: 2 }, desc: 'Roots and vines seize the foe.' },
  // ---- support ----
  heal:          { name: 'Heal', type: 'heal', cost: 2, stat: 'wis', heal: '2d8+2', desc: 'Mends wounds with a prayer.' },
  mend_wounds:   { name: 'Mend Wounds', type: 'heal', cost: 2, stat: 'int', heal: '2d6+2', desc: 'Arcane threads knit torn flesh together.' },
  bless:         { name: 'Bless', type: 'buff', cost: 1, stat: 'wis', effect: { buff: { atk: 2, turns: 4 } }, desc: 'Favor of the divine guides your strikes.' },
  arcane_shield: { name: 'Arcane Shield', type: 'buff', cost: 1, stat: 'int', effect: { buff: { def: 4, turns: 3 } }, desc: 'A shimmering barrier of force.' },
  // ---- higher-tier spells (unlocked via talents) ----
  fireball:      { name: 'Fireball', type: 'attack', cost: 3, stat: 'int', dmg: '4d6', element: 'fire', desc: 'A roaring sphere of flame that engulfs the foe.' },
  ice_nova:      { name: 'Ice Nova', type: 'attack', cost: 3, stat: 'int', dmg: '3d8', element: 'frost', effect: { slow: 1 }, desc: 'A burst of killing cold that locks the limbs.' },
  lightning_bolt:{ name: 'Lightning Bolt', type: 'attack', cost: 4, stat: 'int', dmg: '5d6', element: 'storm', desc: 'A searing lance of white lightning.' },
  meteor:        { name: 'Meteor', type: 'attack', cost: 5, stat: 'int', dmg: '6d6', element: 'fire', desc: 'You call a burning stone down from the heavens.' },
  greater_heal:  { name: 'Greater Heal', type: 'heal', cost: 4, stat: 'wis', heal: '4d8+6', desc: 'A flood of divine light that mends grievous wounds.' },
  holy_nova:     { name: 'Holy Nova', type: 'attack', cost: 4, stat: 'wis', dmg: '4d8', element: 'radiant', effect: { vsUndead: 3 }, desc: 'A detonation of sacred light, anathema to the dead.' },
  sanctuary:     { name: 'Sanctuary', type: 'buff', cost: 2, stat: 'wis', effect: { buff: { def: 6, turns: 4 } }, desc: 'A ward of holy power turns aside the next blows.' },
  chaos_bolt:    { name: 'Chaos Bolt', type: 'attack', cost: 3, stat: 'cha', dmg: '3d8', element: 'force', effect: { lifesteal: 0.2 }, desc: 'Raw chaos torn from beyond and hurled at a foe.' },
  soul_harvest:  { name: 'Soul Harvest', type: 'attack', cost: 4, stat: 'cha', dmg: '4d6', element: 'necrotic', effect: { lifesteal: 0.2 }, desc: 'You reap the life from your enemy and make it your own.' },
  doom:          { name: 'Curse of Doom', type: 'debuff', cost: 2, stat: 'cha', effect: { curse: { atk: -3, turns: 5 } }, desc: 'A doom-word that cripples the cursed.' }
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
  dark_pact:      { name: 'Dark Pact', active: true, cost: 0, cooldown: 4, effect: { payHp: 4, atk: 5, dmgBonus: '2d6' }, desc: 'Spend your own blood for a moment of terrible power.' },
  // ---- higher-tier abilities (unlocked via talents) ----
  cleave:         { name: 'Cleave', active: true, cost: 0, cooldown: 2, effect: { atk: 2, dmgBonus: '2d6' }, desc: 'A sweeping blow that carves deep.' },
  execute:        { name: 'Execute', active: true, cost: 0, cooldown: 3, effect: { atk: 6, dmgBonus: '3d6' }, desc: 'A killing strike aimed at the throat.' },
  rallying_cry:   { name: 'Rallying Cry', active: true, cost: 0, cooldown: 4, effect: { heal: '3d6+6' }, desc: 'You roar defiance and shrug off your wounds.' },
  volley:         { name: 'Volley', active: true, cost: 0, cooldown: 2, effect: { atk: 4, dmgBonus: '2d6' }, desc: 'A storm of arrows loosed in a breath.' },
  crippling_shot: { name: 'Crippling Shot', active: true, cost: 0, cooldown: 2, effect: { mark: { dmgBonus: '1d8', turns: 5 } }, desc: 'A shot to the joint that marks and weakens.' },
  deadeye:        { name: 'Deadeye', active: true, cost: 0, cooldown: 3, effect: { atk: 6, critRange: 3, dmgBonus: '1d8' }, desc: 'One breath, one perfect shot.' },
  deathblow:      { name: 'Deathblow', active: true, cost: 0, cooldown: 3, effect: { atk: 5, critRange: 4, dmgBonus: '2d6' }, desc: 'A practiced strike to a vital point.' },
  vanish:         { name: 'Vanish', active: true, cost: 0, cooldown: 4, effect: { heal: '3d6' }, desc: 'You melt into shadow, binding your wounds unseen.' }
};
