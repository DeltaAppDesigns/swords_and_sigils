/* build 2026-06-09d */
/* Item building blocks. Generated gear = type + material + affixes + rarity + lore. */
window.DATA_ITEMS = {
  weapons: [
    { id: 'sword', name: 'sword', kind: 'weapon', dmg: '1d8', stat: 'str', icon: 'blade', for: ['warrior','ranger','rogue','cleric'], desc: 'a straight, well-balanced blade' },
    { id: 'greatsword', name: 'greatsword', kind: 'weapon', dmg: '2d6', stat: 'str', icon: 'blade', two: true, for: ['warrior'], desc: 'a massive two-handed blade' },
    { id: 'axe', name: 'battleaxe', kind: 'weapon', dmg: '1d10', stat: 'str', icon: 'axe', for: ['warrior'], desc: 'a brutal bearded axe' },
    { id: 'mace', name: 'mace', kind: 'weapon', dmg: '1d8', stat: 'str', icon: 'mace', for: ['warrior','cleric'], desc: 'a flanged head on an oak haft' },
    { id: 'dagger', name: 'dagger', kind: 'weapon', dmg: '1d4', stat: 'dex', icon: 'dagger', for: ['rogue','ranger','warlock','mage'], desc: 'a quick, cruel little blade' },
    { id: 'rapier', name: 'rapier', kind: 'weapon', dmg: '1d8', stat: 'dex', icon: 'blade', for: ['rogue','ranger'], desc: 'a slender thrusting blade' },
    { id: 'bow', name: 'longbow', kind: 'weapon', dmg: '1d8', stat: 'dex', icon: 'bow', ranged: true, for: ['ranger','rogue'], desc: 'a tall yew bow' },
    { id: 'staff', name: 'staff', kind: 'weapon', dmg: '1d6', stat: 'int', icon: 'staff', focus: true, for: ['mage','warlock','cleric'], desc: 'a rune-carved walking staff' },
    { id: 'spear', name: 'spear', kind: 'weapon', dmg: '1d8', stat: 'str', icon: 'spear', for: ['warrior','ranger'], desc: 'a long ash-shafted spear' }
  ],
  armors: [
    { id: 'robes', name: 'warded robes', kind: 'armor', def: 4, icon: 'robe', desc: 'cloth woven with protective wards' },
    { id: 'leather', name: 'leather armor', kind: 'armor', def: 2, icon: 'leather', desc: 'supple boiled leather' },
    { id: 'mail', name: 'chainmail', kind: 'armor', def: 4, icon: 'mail', desc: 'interlocking steel rings' },
    { id: 'plate', name: 'plate armor', kind: 'armor', def: 6, icon: 'plate', desc: 'articulated steel plate' },
    { id: 'shield', name: 'shield', kind: 'shield', def: 2, icon: 'shield', desc: 'a banded wooden shield' }
  ],
  // material -> visual tint + minor modifiers
  materials: [
    { name: 'iron', tint: '#9aa0a6', mod: {}, weight: 8 },
    { name: 'steel', tint: '#b9c0c8', mod: { atk: 1 }, weight: 7 },
    { name: 'silvered', tint: '#d9e0e8', mod: { atk: 1 }, tag: 'silver', weight: 4 },
    { name: 'bronze', tint: '#b5894a', mod: {}, weight: 4 },
    { name: 'obsidian', tint: '#2b2b33', mod: { dmgBonus: '1d2' }, weight: 3 },
    { name: 'dwarf-forged', tint: '#c2a06a', mod: { atk: 1, def: 1 }, weight: 3 },
    { name: 'elven', tint: '#a7d8c0', mod: { atk: 1 }, weight: 3 },
    { name: 'star-metal', tint: '#8fb6ff', mod: { atk: 2, dmgBonus: '1d4' }, weight: 1 },
    { name: 'bone', tint: '#e6e0cf', mod: {}, weight: 2 }
  ],
  rarities: [
    { id: 'common', name: 'Common', color: '#cfcfcf', affixes: 0, value: 1 },
    { id: 'uncommon', name: 'Uncommon', color: '#5fbf6f', affixes: 1, value: 3 },
    { id: 'rare', name: 'Rare', color: '#5b9be8', affixes: 2, value: 8 },
    { id: 'epic', name: 'Epic', color: '#b06fe0', affixes: 2, value: 20, named: true },
    { id: 'legendary', name: 'Legendary', color: '#e0a23a', affixes: 3, value: 60, named: true }
  ],
  prefixes: [
    { name: 'Burning', effect: { dmgBonus: '1d6', element: 'fire' }, lore: 'Its edge runs with a heat that never cools.' },
    { name: 'Frostbound', effect: { dmgBonus: '1d6', element: 'frost' }, lore: 'Rime creeps across it even in summer.' },
    { name: 'Vicious', effect: { atk: 2 }, lore: 'It seems to lean toward flesh of its own accord.' },
    { name: 'Keen', effect: { critRange: 1 }, lore: 'It finds the gaps no smith intended.' },
    { name: 'Warded', effect: { def: 2 }, lore: 'Old protective runes ring its surface.' },
    { name: 'Vampiric', effect: { lifesteal: 0.3 }, lore: 'Wounds it makes feed the wielder.' },
    { name: 'Thunderous', effect: { dmgBonus: '1d4', element: 'storm', stun: 0.15 }, lore: 'Each blow lands with a crack of distant thunder.' },
    { name: 'Blessed', effect: { dmgBonus: '1d4', element: 'radiant', vsUndead: 2 }, lore: 'It was sanctified at an altar long since fallen.' }
  ],
  suffixes: [
    { name: 'of the Bear', effect: { stat: { str: 2 } }, lore: 'Strength flows up the wielder\'s arm.' },
    { name: 'of the Fox', effect: { stat: { dex: 2 } }, lore: 'The hand that holds it grows impossibly quick.' },
    { name: 'of the Owl', effect: { stat: { int: 2 } }, lore: 'Thoughts sharpen to a knife\'s point.' },
    { name: 'of Vigor', effect: { hp: 10 }, lore: 'Its bearer simply refuses to fall.' },
    { name: 'of Warding', effect: { def: 2 }, lore: 'Blows seem to slide away from its keeper.' },
    { name: 'of the Wolf', effect: { atk: 1, stat: { str: 1 } }, lore: 'It hungers, and lends that hunger.' },
    { name: 'of Souls', effect: { lifesteal: 0.25, dmgBonus: '1d4' }, lore: 'Faint faces swim beneath its surface.' },
    { name: 'of the Pact', effect: { atk: 2, curseRisk: true }, lore: 'Something answered when it was forged.' }
  ],
  curses: [
    { name: 'the Hungering', effect: { hpDrain: 1 }, lore: 'It feeds on its wielder, a little each night.' },
    { name: 'the Coward\'s Mark', effect: { fearOnLowHp: true }, lore: 'In true danger, the will to fight drains away.' },
    { name: 'the Bound', effect: { cannotUnequip: true }, lore: 'Once held, it does not wish to be set down.' },
    { name: 'the Whispering', effect: { stat: { wis: -2 } }, lore: 'It speaks, and what it says is never wholly true.' }
  ],
  origins: [
    'forged in the drowned smithies of a sunken city',
    'looted from the tomb of a king whose name is forbidden',
    'a gift from a dying god to a mortal who failed it',
    'carried by a hero who walked into the Veil and never returned',
    'won in a wager against a creature that does not lie',
    'pulled from the ashes of a village that no map remembers',
    'wept over by a widow for forty years before it was buried',
    'hammered from a star that fell the night the realm changed'
  ],
  consumables: [
    { id: 'potion_minor', name: 'Minor Healing Draught', kind: 'consumable', use: { heal: '2d4+2' }, icon: 'potion', tint: '#d65b5b', desc: 'a red tonic that knits flesh' },
    { id: 'potion_greater', name: 'Greater Healing Draught', kind: 'consumable', use: { heal: '4d4+4' }, icon: 'potion', tint: '#e0394d', desc: 'a deep crimson elixir' },
    { id: 'potion_mana', name: 'Draught of Focus', kind: 'consumable', use: { mana: 3 }, icon: 'potion', tint: '#5b7be0', desc: 'a cold blue infusion that clears the mind' },
    { id: 'elixir_fury', name: 'Elixir of Fury', kind: 'consumable', use: { buff: { atk: 3, turns: 3 } }, icon: 'potion', tint: '#e08a2a', desc: 'liquid wrath in a vial' },
    { id: 'antidote', name: 'Antidote', kind: 'consumable', use: { cure: 'poison' }, icon: 'potion', tint: '#5fbf6f', desc: 'a bitter green cure' },
    { id: 'scroll_fire', name: 'Scroll of Firestorm', kind: 'consumable', use: { spell: 'firebolt', power: 2 }, icon: 'scroll', tint: '#e0702a', desc: 'a sealed vellum scroll, warm to the touch' },
    { id: 'scroll_ward', name: 'Scroll of Warding', kind: 'consumable', use: { buff: { def: 4, turns: 3 } }, icon: 'scroll', tint: '#5fb0c9', desc: 'sigils that flare when read aloud' }
  ]
};
