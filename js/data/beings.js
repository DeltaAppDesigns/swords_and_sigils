/* build 2026-06-08c */
/* Playable races, classes, and backgrounds. Stat keys: str dex con int wis cha. */
window.DATA_RACES = [
  { id: 'human', name: 'Human', nameStyle: 'human',
    desc: 'Ambitious and adaptable, humans spread to every corner of the realm and master every craft.',
    statMods: { str: 1, dex: 1, con: 1, int: 1, wis: 1, cha: 1 }, traits: ['Versatile — a little good at everything'] },
  { id: 'elf', name: 'Elf', nameStyle: 'elf',
    desc: 'Ageless folk of moonlit forests and high spires, keen of eye and long of memory.',
    statMods: { dex: 2, int: 1 }, traits: ['Keen Senses', 'Fey-touched — resistant to enchantment'] },
  { id: 'dwarf', name: 'Dwarf', nameStyle: 'dwarf',
    desc: 'Stone-stubborn miners and smiths whose grudges and craftsmanship both outlast kingdoms.',
    statMods: { con: 2, str: 1 }, traits: ['Stoneblood — +2 max HP per level', 'Darkvision'] },
  { id: 'halfling', name: 'Halfling', nameStyle: 'halfling',
    desc: 'Small, cheerful, and impossibly lucky wanderers who slip through danger unnoticed.',
    statMods: { dex: 2, cha: 1 }, traits: ['Lucky — reroll natural 1s once per fight', 'Nimble'] },
  { id: 'half_orc', name: 'Half-Orc', nameStyle: 'orc',
    desc: 'Caught between two worlds, half-orcs carry a fury and endurance few can match.',
    statMods: { str: 2, con: 1 }, traits: ['Savage Critical — crits deal extra damage', 'Relentless'] },
  { id: 'ashborn', name: 'Ashborn', nameStyle: 'infernal',
    desc: 'Marked by an infernal pact in their bloodline, the ashborn smolder with stolen fire.',
    statMods: { cha: 2, int: 1 }, traits: ['Fire Resistance', 'Ember Sight — see in darkness'] }
];

window.DATA_CLASSES = [
  { id: 'warrior', name: 'Warrior', role: 'martial', primary: 'str', hpDie: 12, baseAttack: 'str',
    desc: 'A master of blade and shield who answers every problem with steel and will.',
    abilities: ['power_strike', 'second_wind'], spells: [], gear: { weapon: 'sword', armor: 'mail' } },
  { id: 'ranger', name: 'Ranger', role: 'martial', primary: 'dex', hpDie: 10, baseAttack: 'dex',
    desc: 'A hunter of the wilds, deadly at range and at home where roads end.',
    abilities: ['aimed_shot', 'hunters_mark'], spells: ['entangle'], gear: { weapon: 'bow', armor: 'leather' } },
  { id: 'rogue', name: 'Rogue', role: 'martial', primary: 'dex', hpDie: 8, baseAttack: 'dex',
    desc: 'A shadow with a knife, paid in coin and secrets, who strikes where it hurts most.',
    abilities: ['sneak_attack', 'evasion'], spells: [], gear: { weapon: 'dagger', armor: 'leather' } },
  { id: 'mage', name: 'Mage', role: 'caster', primary: 'int', hpDie: 10, baseAttack: 'int',
    desc: 'A scholar of the deep arts who bends fire, frost, and force to a trained will.',
    abilities: ['arcane_recovery'], spells: ['firebolt', 'frost_lance', 'arcane_shield', 'mend_wounds'], gear: { weapon: 'staff', armor: 'robes' } },
  { id: 'cleric', name: 'Cleric', role: 'caster', primary: 'wis', hpDie: 8, baseAttack: 'wis',
    desc: 'A vessel of a chosen god, mending allies and smiting the unworthy.',
    abilities: ['turn_undead'], spells: ['heal', 'radiant_smite', 'bless'], gear: { weapon: 'mace', armor: 'mail' } },
  { id: 'warlock', name: 'Warlock', role: 'caster', primary: 'cha', hpDie: 10, baseAttack: 'cha',
    desc: 'A mortal bound to a patron beyond the stars, trading whispers for forbidden power.',
    abilities: ['dark_pact'], spells: ['eldritch_blast', 'hex', 'drain_life'], gear: { weapon: 'dagger', armor: 'robes' } }
];

window.DATA_BACKGROUNDS = [
  { id: 'soldier', name: 'Soldier', desc: 'You marched under a banner and learned the weight of a blade and an order.', skills: ['athletics', 'intimidation'], bonus: 'str' },
  { id: 'outlander', name: 'Outlander', desc: 'Raised beyond the maps, you read weather, beast, and trail like words on a page.', skills: ['survival', 'perception'], bonus: 'con' },
  { id: 'scholar', name: 'Scholar', desc: 'Ink-stained and curious, you traded sleep for the secrets of dead empires.', skills: ['lore', 'arcana'], bonus: 'int' },
  { id: 'thief', name: 'Thief', desc: 'The gutters taught you locks, lies, and the exact price of every silence.', skills: ['stealth', 'sleight'], bonus: 'dex' },
  { id: 'acolyte', name: 'Acolyte', desc: 'You kept the candles and the faith, and heard more confessions than any priest knows.', skills: ['insight', 'religion'], bonus: 'wis' },
  { id: 'noble', name: 'Noble', desc: 'Born to a name, you wield manners and menace with equal ease.', skills: ['persuasion', 'history'], bonus: 'cha' },
  { id: 'sailor', name: 'Sailor', desc: 'Salt-cured and storm-tested, you can knot a rope, a riddle, or a brawl.', skills: ['athletics', 'perception'], bonus: 'dex' },
  { id: 'hermit', name: 'Hermit', desc: 'Years of solitude gave you a strange wisdom and one unforgettable revelation.', skills: ['survival', 'insight'], bonus: 'wis' },
  { id: 'entertainer', name: 'Entertainer', desc: 'You lived on applause and quick exits, charming crowds and picking their moods.', skills: ['persuasion', 'sleight'], bonus: 'cha' },
  { id: 'smith', name: 'Smith', desc: 'You shaped iron and your own hard hands, and know good steel from a liar\'s promise.', skills: ['athletics', 'lore'], bonus: 'con' },
  { id: 'urchin', name: 'Urchin', desc: 'No one fed you but the streets, and the streets keep no secrets from you now.', skills: ['stealth', 'survival'], bonus: 'dex' },
  { id: 'witch_kin', name: 'Witch-Kin', desc: 'Your grandmother spoke to things in the dark, and some of them still answer you.', skills: ['arcana', 'insight'], bonus: 'cha' }
];

/* The six core skills' governing stat, used for dialogue/skill-check choices. */
window.DATA_SKILLS = {
  athletics: 'str', intimidation: 'str', stealth: 'dex', sleight: 'dex', perception: 'wis',
  survival: 'wis', insight: 'wis', lore: 'int', arcana: 'int', history: 'int', religion: 'wis',
  persuasion: 'cha', deception: 'cha'
};
