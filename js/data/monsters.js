/* build 2026-06-09d */
/* Bestiary. Stats scale with the hero's level when a monster is generated. */
window.DATA_MONSTERS = [
  // tier 1 (early)
  { id: 'goblin', name: 'Goblin', tags: ['humanoid'], tier: 1, hp: 8, atk: 2, dmg: '1d6', def: 1, xp: 20, desc: 'a snarling, knife-eared scavenger', loot: 0.4 },
  { id: 'wolf', name: 'Dire Wolf', tags: ['beast'], tier: 1, hp: 11, atk: 3, dmg: '1d6+1', def: 0, xp: 22, desc: 'a lean grey hunter with too-clever eyes', loot: 0.2 },
  { id: 'bandit', name: 'Bandit', tags: ['humanoid'], tier: 1, hp: 10, atk: 3, dmg: '1d8', def: 2, xp: 25, desc: 'a road-thief in mismatched armor', loot: 0.5 },
  { id: 'skeleton', name: 'Skeleton', tags: ['undead'], tier: 1, hp: 9, atk: 2, dmg: '1d6', def: 2, xp: 22, desc: 'a clattering thing of yellowed bone', loot: 0.3 },
  { id: 'giant_spider', name: 'Giant Spider', tags: ['beast'], tier: 1, hp: 9, atk: 3, dmg: '1d6', def: 1, xp: 24, special: 'poison', desc: 'a hound-sized horror dripping venom', loot: 0.25 },
  { id: 'cultist', name: 'Cultist', tags: ['humanoid'], tier: 1, hp: 9, atk: 2, dmg: '1d6', def: 1, xp: 26, special: 'curse', desc: 'a robed zealot chanting in the old tongue', loot: 0.45 },
  // tier 2 (mid)
  { id: 'orc_raider', name: 'Orc Raider', tags: ['humanoid'], tier: 2, hp: 18, atk: 4, dmg: '1d10+1', def: 3, xp: 45, desc: 'a slab of muscle and tusk and bad temper', loot: 0.5 },
  { id: 'ghoul', name: 'Ghoul', tags: ['undead'], tier: 2, hp: 16, atk: 4, dmg: '1d8', def: 2, xp: 48, special: 'paralyze', desc: 'a grave-pale eater of the dead', loot: 0.3 },
  { id: 'ogre', name: 'Ogre', tags: ['giant'], tier: 2, hp: 26, atk: 4, dmg: '2d6+2', def: 2, xp: 60, desc: 'a hill of grey flesh swinging a tree', loot: 0.4 },
  { id: 'harpy', name: 'Harpy', tags: ['monstrosity'], tier: 2, hp: 15, atk: 4, dmg: '1d8', def: 1, xp: 50, special: 'charm', desc: 'a shrieking thing of woman and vulture', loot: 0.35 },
  { id: 'wraith', name: 'Wraith', tags: ['undead'], tier: 2, hp: 17, atk: 5, dmg: '1d8', def: 3, xp: 65, special: 'drain', desc: 'a hooded absence that drinks the warmth from a room', loot: 0.45 },
  { id: 'hexblade', name: 'Hexblade Mercenary', tags: ['humanoid'], tier: 2, hp: 20, atk: 5, dmg: '1d10', def: 4, xp: 70, desc: 'a duelist whose sword weeps black smoke', loot: 0.6 },
  // tier 3 (late)
  { id: 'troll', name: 'Troll', tags: ['giant'], tier: 3, hp: 40, atk: 6, dmg: '2d8', def: 3, xp: 110, special: 'regen', desc: 'a rubbery green horror that knits its own wounds', loot: 0.5 },
  { id: 'wight_lord', name: 'Wight Lord', tags: ['undead'], tier: 3, hp: 38, atk: 6, dmg: '2d6+2', def: 5, xp: 120, special: 'drain', desc: 'a dead king crowned in cold iron', loot: 0.6 },
  { id: 'chimera', name: 'Chimera', tags: ['monstrosity'], tier: 3, hp: 45, atk: 6, dmg: '2d8', def: 4, xp: 140, special: 'fire', desc: 'lion, goat, and serpent stitched into one nightmare', loot: 0.5 },
  { id: 'demon', name: 'Bloodthorn Demon', tags: ['fiend'], tier: 3, hp: 42, atk: 7, dmg: '2d8', def: 4, xp: 150, special: 'curse', desc: 'a thing of spite given barbed flesh', loot: 0.65 },
  // bosses (the generated main villain draws from these)
  { id: 'lich', name: 'Lich', tags: ['undead', 'boss'], tier: 4, hp: 44, atk: 6, dmg: '2d8', def: 4, xp: 400, special: 'drain', desc: 'a robed skeleton wreathed in green soul-fire', loot: 1 },
  { id: 'dragon', name: 'Dragon', tags: ['dragon', 'boss'], tier: 4, hp: 52, atk: 7, dmg: '2d8', def: 5, xp: 500, special: 'fire', desc: 'an ancient wyrm whose scales drink the light', loot: 1 },
  { id: 'archfiend', name: 'Archfiend', tags: ['fiend', 'boss'], tier: 4, hp: 48, atk: 7, dmg: '2d8', def: 4, xp: 480, special: 'curse', desc: 'a lord of the lower planes, beautiful and ruinous', loot: 1 },
  { id: 'warlord', name: 'Iron Warlord', tags: ['humanoid', 'boss'], tier: 4, hp: 46, atk: 6, dmg: '2d8', def: 5, xp: 420, desc: 'a conqueror in black plate who has never lost', loot: 1 }
];
