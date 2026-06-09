/* build 2026-06-09b */
/* Per-class talent trees. Spend skill points (earned on level-up) to unlock.
   grant: { type:'spell'|'ability'|'passive', value:<id> | <bonusObject> }
   passive bonus keys: hp, atk, def, critRange, lifesteal, spellDmg, stat:{...} */
window.DATA_TALENTS = {
  warrior: [
    { id: 'w_tough', name: 'Toughness', cost: 1, reqLevel: 2, grant: { type: 'passive', value: { hp: 6 } }, desc: '+6 maximum HP.' },
    { id: 'w_cleave', name: 'Cleave', cost: 1, reqLevel: 2, grant: { type: 'ability', value: 'cleave' }, desc: 'Learn Cleave — a sweeping 2d6 strike.' },
    { id: 'w_weapon', name: 'Weapon Master', cost: 1, reqLevel: 3, grant: { type: 'passive', value: { atk: 1 } }, desc: '+1 to all attack rolls.' },
    { id: 'w_rally', name: 'Rallying Cry', cost: 1, reqLevel: 4, grant: { type: 'ability', value: 'rallying_cry' }, desc: 'Learn Rallying Cry — heal 3d6+6.' },
    { id: 'w_execute', name: 'Execute', cost: 2, reqLevel: 5, prereq: 'w_cleave', grant: { type: 'ability', value: 'execute' }, desc: 'A devastating killing strike (needs Cleave).' },
    { id: 'w_berserk', name: 'Berserker', cost: 2, reqLevel: 6, grant: { type: 'passive', value: { dmgBonus: '1d4' } }, desc: '+1d4 weapon damage.' }
  ],
  ranger: [
    { id: 'r_keen', name: 'Keen Eye', cost: 1, reqLevel: 2, grant: { type: 'passive', value: { critRange: 1 } }, desc: 'Your crit range widens by 1.' },
    { id: 'r_volley', name: 'Volley', cost: 1, reqLevel: 2, grant: { type: 'ability', value: 'volley' }, desc: 'Learn Volley — a storm of arrows.' },
    { id: 'r_cripple', name: 'Crippling Shot', cost: 1, reqLevel: 3, grant: { type: 'ability', value: 'crippling_shot' }, desc: 'Mark a foe; every hit bites deeper.' },
    { id: 'r_beast', name: 'Beast Bond', cost: 1, reqLevel: 4, grant: { type: 'passive', value: { atk: 1, hp: 6 } }, desc: '+1 attack and +6 HP.' },
    { id: 'r_deadeye', name: 'Deadeye', cost: 2, reqLevel: 5, prereq: 'r_volley', grant: { type: 'ability', value: 'deadeye' }, desc: 'One perfect, near-certain crit (needs Volley).' }
  ],
  rogue: [
    { id: 'g_opp', name: 'Opportunist', cost: 1, reqLevel: 2, grant: { type: 'passive', value: { critRange: 1 } }, desc: '+1 to your crit range.' },
    { id: 'g_death', name: 'Deathblow', cost: 1, reqLevel: 3, grant: { type: 'ability', value: 'deathblow' }, desc: 'A practiced strike to a vital point.' },
    { id: 'g_venom', name: 'Envenom', cost: 1, reqLevel: 4, grant: { type: 'passive', value: { dmgBonus: '1d4' } }, desc: 'Coat your blade — +1d4 damage on hits.' },
    { id: 'g_vanish', name: 'Vanish', cost: 1, reqLevel: 5, grant: { type: 'ability', value: 'vanish' }, desc: 'Slip into shadow and bind your wounds.' },
    { id: 'g_assassin', name: 'Assassin', cost: 2, reqLevel: 6, prereq: 'g_death', grant: { type: 'passive', value: { atk: 1, critRange: 1 } }, desc: '+1 attack and a wider crit range (needs Deathblow).' }
  ],
  mage: [
    { id: 'm_arcane', name: 'Arcane Power', cost: 1, reqLevel: 2, grant: { type: 'passive', value: { spellDmg: 1 } }, desc: '+1 damage to every spell.' },
    { id: 'm_fireball', name: 'Fireball', cost: 1, reqLevel: 2, grant: { type: 'spell', value: 'fireball' }, desc: 'Learn Fireball (4d6 fire).' },
    { id: 'm_ice', name: 'Ice Nova', cost: 1, reqLevel: 3, grant: { type: 'spell', value: 'ice_nova' }, desc: 'Learn Ice Nova (3d8 frost, slows).' },
    { id: 'm_armor', name: 'Mage Armor', cost: 1, reqLevel: 4, grant: { type: 'passive', value: { def: 2, hp: 6 } }, desc: '+2 defense and +6 HP.' },
    { id: 'm_lightning', name: 'Lightning Bolt', cost: 2, reqLevel: 5, prereq: 'm_fireball', grant: { type: 'spell', value: 'lightning_bolt' }, desc: 'Learn Lightning Bolt (5d6, needs Fireball).' },
    { id: 'm_meteor', name: 'Meteor', cost: 2, reqLevel: 7, prereq: 'm_lightning', grant: { type: 'spell', value: 'meteor' }, desc: 'Call a meteor (6d6, needs Lightning Bolt).' }
  ],
  cleric: [
    { id: 'c_faith', name: 'Steadfast Faith', cost: 1, reqLevel: 2, grant: { type: 'passive', value: { hp: 12 } }, desc: '+12 maximum HP.' },
    { id: 'c_zeal', name: 'Zeal', cost: 1, reqLevel: 3, grant: { type: 'passive', value: { atk: 2, spellDmg: 2 } }, desc: '+2 attack and +2 spell damage.' },
    { id: 'c_greater', name: 'Greater Heal', cost: 1, reqLevel: 3, grant: { type: 'spell', value: 'greater_heal' }, desc: 'Learn Greater Heal (4d8+6).' },
    { id: 'c_nova', name: 'Holy Nova', cost: 1, reqLevel: 4, grant: { type: 'spell', value: 'holy_nova' }, desc: 'Learn Holy Nova (4d6 radiant).' },
    { id: 'c_sanc', name: 'Sanctuary', cost: 2, reqLevel: 5, prereq: 'c_nova', grant: { type: 'spell', value: 'sanctuary' }, desc: 'A great divine ward (needs Holy Nova).' }
  ],
  warlock: [
    { id: 'k_pact', name: 'Pact Vigor', cost: 1, reqLevel: 2, grant: { type: 'passive', value: { hp: 8, lifesteal: 0.03 } }, desc: '+8 HP and a touch of lifesteal.' },
    { id: 'k_chaos', name: 'Chaos Bolt', cost: 1, reqLevel: 2, grant: { type: 'spell', value: 'chaos_bolt' }, desc: 'Learn Chaos Bolt (3d8, lifesteal).' },
    { id: 'k_doom', name: 'Curse of Doom', cost: 1, reqLevel: 3, grant: { type: 'spell', value: 'doom' }, desc: 'Cripple a foe with a doom-word.' },
    { id: 'k_dread', name: 'Dread Power', cost: 1, reqLevel: 4, grant: { type: 'passive', value: { spellDmg: 1 } }, desc: '+1 damage to every spell.' },
    { id: 'k_harvest', name: 'Soul Harvest', cost: 2, reqLevel: 5, prereq: 'k_chaos', grant: { type: 'spell', value: 'soul_harvest' }, desc: 'Reap life from your foe (needs Chaos Bolt).' }
  ]
};
