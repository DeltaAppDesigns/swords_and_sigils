/* build 2026-06-08b */
/* Authored 5-act arc skeleton + a pool of branching scene templates.
   Slot tokens filled by the story engine: {hero} {villain} {villainTitle} {threat}
   {faction} {place} {wilds} {dungeon} {npc} {npcRole} {item} {monster} {realm} */
window.DATA_STORY = {
  // The arc gives procedural content a satisfying shape. Each act has a target length.
  acts: [
    { id: 1, name: 'The Gathering Dark', scenes: 4,
      intro: 'It begins, as these things do, with a road and a rumor. {hero} comes to {place} as the bells toll for the dead. They speak in low voices of {villain} {villainTitle}, and of {threat}. No one will say the words too loudly, as if naming it might call it closer.',
      outro: 'The shape of it is clear now: {villain} must be stopped, or {realm} will not see another spring. But a lone blade is not enough. Not yet.' },
    { id: 2, name: 'Blade and Bargain', scenes: 5,
      intro: 'To stand against {villain}, {hero} must grow sharper and gather what strength the dying realm still offers — allies, secrets, steel.',
      outro: 'Stronger now, and less alone, {hero} turns toward the heart of the matter. But the dark has been watching too.' },
    { id: 3, name: 'The Turning', scenes: 4,
      intro: 'A truth surfaces that changes everything {hero} believed about {villain} and {threat}.',
      outro: 'Nothing is as it seemed. The path ahead is darker, and there is no walking back.' },
    { id: 4, name: 'The Long Night', scenes: 4,
      intro: 'This is the hour {hero} feared. {villain} moves openly now, and the cost of resistance comes due in blood.',
      outro: 'Battered, grieving, but unbroken, {hero} stands at the threshold of the end. Only {villain} remains.' },
    { id: 5, name: 'Sword and Sigil', scenes: 1,
      intro: 'At the heart of {dungeon}, beneath a sky gone wrong, {villain} {villainTitle} waits. This is what every road has led to. There will be no second chance, and no one else to do it.',
      outro: '' }
  ],
  // Authored story beats inserted at key act transitions (slot-filled).
  beats: {
    hook: [
      'An old {npcRole}, dying of a wound that will not close, grips {hero}\'s wrist and gasps: "It was {villain}. {villainTitle}. I saw the {threat} with my own eyes — and now you must see it ended."',
      'A child of {place} hands {hero} a token wrapped in bloodied cloth — the sigil of {faction} — and says only, "They said you would come. They said you were the last one who could."'
    ],
    twist: [
      'The truth lands like a blade between the ribs: {villain} was once a hero of {faction}, the very kind {hero} aspires to be — and the {threat} was meant to *save* {realm}, not end it. The road to ruin was paved with someone\'s desperate hope.',
      'In the dark of {dungeon}, {hero} finds the proof: {villain} is not the architect of {threat} but its first victim — bound, used, and blamed. The true hand behind it all still wears a friendly face.'
    ],
    crisis: [
      'They came for {place} in the night. By dawn there was little left but smoke and the names of the dead. {villain} wanted {hero} to see the price of standing. The lesson did not take — it only made the blade heavier, and the resolve harder.',
      '{villain}\'s lieutenant offers {hero} a choice no one should have to make: kneel and let {realm} be spared a while longer, or fight and watch everyone {hero} has saved be unmade. There is no good answer. Only a chosen one.'
    ]
  },
  // The reusable scene pool. kind drives how the engine resolves it.
  scenes: [
    { id: 'ambush', kind: 'event', weight: 10,
      title: 'Ambush on the {wilds} Road',
      body: 'The {wilds} closes in on both sides of the trail. Then movement — {monster}, and it has already seen you. There is no slipping past.',
      choices: [
        { label: 'Draw steel and meet it head-on', fight: true },
        { label: 'Try to read the ground and turn the ambush back on them', check: { skill: 'survival', dc: 13 },
          success: { text: 'You spot their poor footing and strike from the high ground — the fight is yours before it begins.', fightAdvantage: true },
          fail: { text: 'A branch cracks under your boot. So much for surprise.', fight: true } }
      ] },
    { id: 'stranger', kind: 'dialogue', weight: 10,
      title: 'A Stranger at the Crossroads',
      body: 'A {npcRole} waits at the crossroads — {npc}. They claim to know something of {villain}, but their eyes promise the knowing will cost you.',
      choices: [
        { label: 'Win their trust with honest words', check: { skill: 'persuasion', dc: 12 },
          success: { text: '{npc} unclenches, and tells you where {villain}\'s strength is thinnest. The road ahead is a little clearer.', effects: { xp: 30, clue: true } },
          fail: { text: '{npc} spits and walks on. You\'ve learned nothing but the back of a stranger.', effects: { xp: 8 } } },
        { label: 'Lean on them, hard', check: { skill: 'intimidation', dc: 13 },
          success: { text: 'Fear loosens the tongue. You get your answer — and an enemy you may meet again.', effects: { xp: 30, clue: true, rep: -1 } },
          fail: { text: 'They call your bluff and vanish into the {wilds}. Threats are cheap when you can\'t back them.', effects: {} } },
        { label: 'Pay for what they know', check: { skill: 'persuasion', dc: 8 },
          success: { text: 'Coin changes hands. {npc} keeps their word, more or less.', effects: { gold: -15, xp: 25, clue: true } },
          fail: { text: 'Coin changes hands. {npc} does not keep their word.', effects: { gold: -15 } } }
      ] },
    { id: 'ruin', kind: 'discovery', weight: 9,
      title: 'The {dungeon}',
      body: 'You come upon {dungeon}, half-swallowed by the earth. Something glints in the dark of it — and something else breathes.',
      choices: [
        { label: 'Search carefully for what was left behind', check: { skill: 'perception', dc: 12 },
          success: { text: 'Your patience is rewarded — a relic of the old world, untouched for an age.', effects: { item: 'good', xp: 25 } },
          fail: { text: 'You disturb something better left sleeping.', fight: true } },
        { label: 'Pry the old arcana for its secrets', check: { skill: 'arcana', dc: 14 },
          success: { text: 'The runes give up their meaning, and a fragment of the truth about {threat}.', effects: { xp: 35, clue: true } },
          fail: { text: 'The wards bite back, and pain lances up your arm.', effects: { damage: 6, xp: 10 } } },
        { label: 'Leave it be — some doors should stay shut', effects: { xp: 5, text: 'You turn away. The {dungeon} keeps its secrets, and you keep your skin.' } }
      ] },
    { id: 'town', kind: 'town', weight: 8,
      title: '{place}',
      body: 'The walls of {place} are a small mercy after the road. There is an inn, a smith who eyes your gear, and folk who go quiet when you pass — they know what you\'re hunting.',
      choices: [
        { label: 'Rest at the inn and tend your wounds', effects: { rest: true, text: 'A hot meal, a hard bed, and a night without one ear open. You wake whole.' } },
        { label: 'Visit the smith and the market', town: true },
        { label: 'Listen for word of {villain} in the taproom', check: { skill: 'insight', dc: 11 },
          success: { text: 'Between the lies and the ale, you sift out something true. The hunt sharpens.', effects: { xp: 25, clue: true } },
          fail: { text: 'Rumors, drunk and useless, every one.', effects: { xp: 5 } } }
      ] },
    { id: 'dilemma', kind: 'event', weight: 8,
      title: 'The Weight of a Choice',
      body: 'On the {wilds} path you find {npc}, a {npcRole}, cornered by men wearing the mark of {faction}. They are about to die for a crime you cannot judge from here.',
      choices: [
        { label: 'Intervene — no one dies on your watch', fight: true,
          win: { text: '{npc} lives, and will not forget it. Word travels.', effects: { xp: 20, ally: true, rep: 1 } } },
        { label: 'Talk the killers down', check: { skill: 'persuasion', dc: 14 },
          success: { text: 'Somehow, your words land. The men lower their blades and {npc} walks free.', effects: { xp: 40, ally: true } },
          fail: { text: 'They laugh at you — and now their blades are pointed your way.', fight: true } },
        { label: 'Walk on. It is not your fight.', effects: { xp: 5, rep: -1, text: 'You walk on. The sounds behind you do not last long. They stay with you longer.' } }
      ] },
    { id: 'shrine', kind: 'event', weight: 6,
      title: 'A Shrine to a Forgotten God',
      body: 'A weathered shrine stands at the edge of the {wilds}, its god long nameless. The air around it hums with something patient.',
      choices: [
        { label: 'Make an offering and pray', check: { skill: 'religion', dc: 10 },
          success: { text: 'Warmth floods you — a blessing from a god glad to be remembered.', effects: { heal: 'full', buffNext: true, xp: 15 } },
          fail: { text: 'The silence answers. If anything heard, it kept its own counsel.', effects: { gold: -5 } } },
        { label: 'Study the shrine for lost lore', check: { skill: 'lore', dc: 12 },
          success: { text: 'You piece together a name, and a warning, that bear on {threat}.', effects: { xp: 30, clue: true } },
          fail: { text: 'The carvings are too worn to read.', effects: { xp: 5 } } }
      ] }
  ],
  // Closing lines by outcome.
  endings: {
    victory: 'It is done. {villain} {villainTitle} is undone, the {threat} broken, and {realm} — bloodied, grieving, but alive — will see the spring after all. They will tell stories of {hero} in {place} for a hundred years, and most of them will even be true. The sword goes back to its sheath. For now.',
    defeat: 'Here, at the last, {hero}\'s saga ends. The dark that was {villain} rolls on across {realm}, and the name of the one who tried will be remembered only in the quiet of those who were saved, however briefly. Somewhere, another road waits, and another blade. But not this one. Not today.'
  }
};
