/* build 2026-06-09d */
/* Authored 3-act arc + a large pool of branching, detailed scene templates.
   Slot tokens (filled by the story engine):
   {hero} {villain} {villainTitle} {threat} {faction} {ally} {realm} {place} {wilds} {dungeon}
   {npc} {npcRole} {npcRace} {npcLook} {npcMood} {npcWants} {npcQuirk} {monster} {item} {strike}
   Choices may carry race:'<lineageId>' to appear only for that lineage. */
window.DATA_STORY = {
  // Three longer acts. The finale is reached after the last act's scenes.
  acts: [
    { id: 1, name: 'The Gathering Dark', scenes: 8,
      intro: 'It begins, as these things do, with a road and a rumor.\n\n{hero} comes to {place} as the bells toll for the dead. The market is half-shuttered; folk speak in the clipped, careful way of people who have learned that some words carry weight. They speak of {villain} {villainTitle}. They speak of {threat}. And when they speak of it, they touch iron, or salt, or the old warding-signs their grandmothers taught them — as if naming the thing too loudly might turn its attention this way.\n\nThe innkeeper pours {hero} a cup unasked, and does not meet their eyes. "You\'ve the look of someone come to do something about it," they murmur. "Gods keep you. Most who try don\'t come back to {place} at all."',
      outro: 'The shape of it is clearer now, and uglier. {villain} is no rumor, no bandit lord to be bought off or bargained with. The {threat} is spreading like frost across {realm}, and every road {hero} walks ends in the same cold truth: this must be stopped, or there will be no {realm} left to save.\n\nBut a single blade against the dark is a short story, and a sad one. Before the end, {hero} will need more — more strength, more steel, more allies, and more of the truth than anyone in {place} is willing to tell.' },
    { id: 2, name: 'The Turning', scenes: 8,
      intro: 'There is a moment in every road when the ground shifts beneath you, and you understand that the story you thought you were in was never the real one.\n\nFor {hero}, that moment comes now.',
      outro: 'Nothing is as it was. The lies have been peeled back to show the wound beneath, and there is no un-knowing it. The path forward runs into the dark heart of the matter — and the dark, by now, knows {hero}\'s name as well as {hero} knows its own.' },
    { id: 3, name: 'The Long Night', scenes: 6,
      intro: 'This is the hour {hero} has dreaded since the bells of {place} first tolled. {villain} moves openly now. The {threat} has become a tide, and the cost of standing against it comes due in coin and blood and grief.\n\nNo more rumors. No more half-truths. Only the long night, and what waits at the end of it.',
      outro: 'Bloodied, grieving, and very far from the road-weary wanderer who first walked into {place}, {hero} stands at the threshold of the end. Every choice, every fight, every name learned and lost has led to this single door — and beyond it, {villain}.' }
  ],
  // The finale, reached after Act 3's scenes.
  finale: {
    name: 'Sword & Sigil',
    intro: 'At the heart of {dungeon}, beneath a sky gone the wrong color, the air itself seems to hold its breath.\n\n{villain} {villainTitle} waits — {hero} can feel it the way one feels a storm before it breaks, a pressure behind the eyes, a wrongness in the marrow. Every road has led here. There is no army at {hero}\'s back, no clever plan left to spring, no one else in all of {realm} who can do what must be done.\n\nJust a hero. Just a blade. Just the dark, and the will to end it.\n\n{hero} draws breath, and steps into the light of the green soul-fire.' },
  // Authored beats inserted at act transitions (multiple variants for variety).
  beats: {
    hook: [
      'A bell-ringer of {place}, hoarse from crying the names of the dead, catches {hero}\'s sleeve. "You\'re the one, then. The one come to end it." It is not quite a question and not quite a prayer. "I\'ve naught to give but this: {villain} fears something. I don\'t know what. But I\'ve seen the {threat} stop at a threshold and turn back from a door, as if even it answers to a master it dreads. Find what frightens the thing that frightens us all."',
      'An old {npcRole}, {npcLook}, dying of a wound that simply will not close no matter how it is bound, grips {hero}\'s wrist with surprising strength. "It was {villain}," they gasp, the words wet and urgent. "{villainTitle}. I saw the {threat} begin with my own two eyes — saw what it did to my village, to my own family. The healers can\'t close this. Nothing born of {villain}\'s work ever truly heals." Their grip tightens. "Promise me. Promise me you\'ll see it ended."',
      'A child of {place} — no more than nine, with the solemn eyes of someone who has seen too much — presses a token into {hero}\'s hand. It is wrapped in cloth stiff with old blood: the sigil of {faction}. "The grey lady said you\'d come," the child whispers. "She said you\'d be the last one. She said to give you this, and to tell you the rest of us are already counting on you. Then she went into the dark, and she didn\'t come out." The child does not cry. That, somehow, is worse.',
      'In the taproom of {place}, a hooded figure {npcLook} sets a heavy purse on {hero}\'s table without a word, and then, after a long moment, speaks: "I represent people who would rather not be named. We have watched {villain} for a long time. We have watched the {threat} spread. And we have watched a great many braver souls than you go to stop it and never return. You have something they lacked — I can see it. Take the coin. Take the warning. And for the love of whatever you hold holy, do not fail."'
    ],
    twist: [
      'The name in the ledger of the dead tilts the floor beneath {hero}. The {threat}\'s first victims were never random — every one had, in some small forgotten way, crossed {villain} long ago. This was no plague. It is a settling of scores, patient and vast. And {hero}\'s own name, in a hand {hero} half-knows, waits three pages from the end.',
      'The truth lands like a blade slipped between the ribs — quiet, and then agony.\n\n{villain} was once a hero of {faction}. The very kind {hero} aspires to be: oath-sworn, celebrated, beloved. And the {threat} — the horror unspooling across {realm} — was never meant to end the world. It was meant to *save* it. Someone, somewhere, made a desperate bargain with a desperate hope, and the road to this ruin was paved with the best of intentions and the worst of outcomes. {hero} will not be able to think of {villain} the same way again. That, perhaps, is the cruelest part.',
      'Deep in the dark of {dungeon}, {hero} finds the proof, and wishes they had not.\n\n{villain} is not the architect of the {threat}. {villain} is its first victim — bound, hollowed out, used as a vessel and then blamed for the using. The true hand behind it all still walks free in {realm}, still wears a friendly face, still calls itself an ally. {hero} has been fighting a puppet. Somewhere, the one holding the strings is smiling.',
      'The journal is half-burned, but enough survives. {hero} reads it twice, then a third time, the cold spreading from fingertips inward.\n\nThe {threat} did not come from beyond {realm}. It was *made* here — in a room not unlike this one, by hands not so different from {hero}\'s own, in the name of a cause that sounded, on the page, almost noble. {villain} is the monster the realm needed. The real horror is that {villain} was right about one thing, and {hero} is only now beginning to understand which thing that was.'
    ],
    crisis: [
      'Word comes that the {ally} have fallen — the one faction {hero} counted on, scattered or sworn to the dark, their banners burning. No relief. No reinforcements. No clever alliance to turn the tide. Whatever is done about {villain} now, {hero} does alone, or it is not done at all. The realm has spent its last other hope.',
      'They came for {place} in the dark of the new moon. By the time {hero} arrived there was little left but smoke, and the long silence that follows when there is no one left to scream. {villain} wanted {hero} to see this — wanted the lesson written in the only language that cannot be argued with. The lesson did not take the way {villain} intended. It did not break {hero}\'s resolve. It only made the blade heavier in the hand, and the road ahead a thing to be walked not in hope, but in grim, unkillable purpose.',
      '{villain}\'s lieutenant — {npc}, {npcLook} — stands over the people {hero} swore to protect and offers a choice that no one should ever have to make. "Kneel," they say, almost gently, "and {realm} is spared. For a while. Or fight, and watch everything you\'ve saved be unmade in front of you." There is no good answer here. There is no clever third path. There is only {hero}, and a decision, and the certain knowledge that it will be remembered.',
      'The ally {hero} trusted most — the one who opened doors, who knew the safe roads, who always seemed to be one step ahead — is gone. In their place is a letter, and the letter explains everything, and {hero} understands at last that the dark has been at the table the entire time, pouring the wine. There is no one left to trust now but the blade in {hero}\'s own hand. Strangely, that simplifies things.'
    ]
  },
  // The reusable scene pool. Far larger and more detailed for variety.
  scenes: [
    /* ---------- ambush / combat (class-aware) ---------- */
    { id: 'ambush', kind: 'combat', weight: 9,
      title: 'Ambush on the {wilds} Road',
      body: 'The {wilds} presses close on either side of the trail, and {hero} knows the shape of trouble before it shows itself — the birdsong stopped some time ago, and nothing in a place like this stops singing for no reason.\n\nThen the brush erupts: {monster}, already moving, already too close. There is no slipping past this. There is only the next few breaths, and who is left standing at the end of them.',
      choices: [
        { label: '{strike}', fight: true },
        { label: 'Read the ground first — turn their ambush back on them', check: { skill: 'survival', dc: 13 },
          success: { text: 'You see it in an instant: the soft footing where they\'ll have to commit, the deadfall they did not account for. You move to the high ground and let them come to their own undoing. The fight is half-won before the first blow lands.', fightAdvantage: true },
          fail: { text: 'A root catches your heel. A branch cracks. Whatever advantage you hoped for is gone, and now they know exactly where you are.', fight: true } },
        { label: 'Stand tall and bare your tusks — let your blood do the talking', race: 'half_orc', check: { skill: 'intimidation', dc: 10 },
          success: { text: 'You let the orc in you rise to the surface — the low growl, the wide stance, the promise of violence written in every line of you. The creature hesitates. That hesitation is all you need.', fightAdvantage: true },
          fail: { text: 'It is not as easily cowed as you hoped. It comes anyway.', fight: true } }
      ] },
    { id: 'beast_den', kind: 'combat', weight: 7,
      title: 'The Thing in the Hollow',
      body: 'A trail of bones leads off the path — small ones, then larger, then a boot with the foot still in it. {hero} follows it, because that is the kind of person {hero} has become, to a hollow beneath a fallen oak where something has made its home and its larder.\n\n{monster} lifts its head from its feeding and fixes {hero} with eyes like wet coins.',
      choices: [
        { label: '{strike}', fight: true },
        { label: 'Back away slowly and leave it to its meal', effects: { xp: 6, text: 'Some fights are not worth the having. You step back, slow and silent, until the hollow and its horror are behind you. Discretion, your old teacher used to say, is the better part of staying alive.' } },
        { label: 'Trust your uncanny luck and slip past while it feeds', race: 'halfling', check: { skill: 'stealth', dc: 11 },
          success: { text: 'You have always been lucky in the small, life-saving ways your folk are known for. You ghost past the creature close enough to count its teeth, and it never knows you were there — and you pocket something it was guarding besides.', effects: { item: 'good', xp: 20 } },
          fail: { text: 'Lucky, but not invincible. A twig betrays you, and the thing lunges.', fight: true } }
      ] },
    /* ---------- NPC dialogue (more of these) ---------- */
    { id: 'crossroads_stranger', kind: 'dialogue', weight: 10,
      title: 'A Meeting at the Crossroads',
      body: 'Where two roads cross beneath a leaning gallows-post, {npc} waits — a {npcRace} {npcRole}, {npcLook}. {npcMood}, and watching {hero}\'s approach with the frank appraisal of someone deciding how much trouble you might be.\n\n"You\'re hunting {villain}," they say. It is not a question. "I know things. Where the strength is thin. Where the bodies are buried. But knowing is a kind of coin, friend, and I don\'t spend mine for free."',
      choices: [
        { label: 'Win their trust with honest words', check: { skill: 'persuasion', dc: 12 },
          success: { text: '{npc} studies you a long moment, then something in them unclenches. "Aye. All right. You\'ve an honest face, and I\'ve buried too many friends to keep secrets that might save one." They tell you where {villain}\'s reach falters — and why. The road ahead is a shade clearer.', effects: { xp: 32, clue: true } },
          fail: { text: '{npc} spits in the dust between you. "Honest faces are a copper a dozen, and they\'ve lied to me before." They shoulder past and are gone down the dark road, taking their knowing with them.', effects: { xp: 8 } } },
        { label: 'Lean on them, hard', check: { skill: 'intimidation', dc: 13 },
          success: { text: 'You step in close and let the threat hang unspoken in the air, the way a drawn blade does not need to be used to be understood. Fear loosens the tongue. You get your answer — and an enemy who will remember your face.', effects: { xp: 30, clue: true, rep: -1 } },
          fail: { text: 'They call your bluff with a thin smile. "Bigger than you have tried that, and I\'m still here." They melt into the {wilds}, and you are left with nothing but the sound of your own breathing.', effects: {} } },
        { label: 'Pay for what they know', check: { skill: 'persuasion', dc: 8 },
          success: { text: 'Coin changes hands — more than you\'d like, less than the knowing is worth. {npc} keeps their word, mostly, and what they tell you sets your feet on a surer path.', effects: { gold: -18, xp: 26, clue: true } },
          fail: { text: 'Coin changes hands. {npc} smiles, pockets it, and tells you a beautiful, useless lie. You realize it three miles down the road.', effects: { gold: -18 } } },
        { label: 'Read the truth behind their eyes — your kind sees what others miss', race: 'elf', check: { skill: 'insight', dc: 9 },
          success: { text: 'The long sight of your people is not only for distances. You watch the small tells — the flicker, the held breath — and you simply *know* which of their words are true and which are bait. You take the truth and leave the rest. {npc} never even realizes they\'ve been read.', effects: { xp: 35, clue: true } },
          fail: { text: 'Even elven eyes can be fooled by a practiced liar. You take their words at face value, and the face is a mask.', effects: { xp: 8 } } },
        { label: 'Speak to them plainly, soldier to soldier — you know how hard lives think', bg: 'soldier', check: { skill: 'insight', dc: 9 },
          success: { text: 'You drop the dance and talk to them the way you\'d talk to someone in the next bedroll before a dawn assault — no airs, no leverage, just two people who\'ve seen the worst. Something in {npc} answers to it, and they tell you straight.', effects: { xp: 33, clue: true } },
          fail: { text: 'Old soldier or not, they\'ve no fondness for the breed, and they keep their counsel.', effects: { xp: 8 } } }
      ] },
    { id: 'wounded_traveler', kind: 'dialogue', weight: 9,
      title: 'A Stranger in Need',
      body: 'By the roadside, {npc} sits slumped against a milestone, one hand pressed to a wound that has soaked their side dark. A {npcRace} {npcRole}, {npcLook}. {npcMood}. They look up at {hero} with the wary hope of someone who has learned that help and harm wear the same traveling cloak.\n\n"Please," they manage. "I\'m no one. But I know who did this — and where they were going."',
      choices: [
        { label: 'Tend their wound and hear their story', check: { skill: 'survival', dc: 10 },
          success: { text: 'You clean and bind the wound with the patience of someone who has done it before, and {npc} talks while you work — about the riders who came in the night, about the sigil they wore, about a road you had not known to watch. By the time the blood stops, you know more than you did, and you have made a friend who will not forget it.', effects: { xp: 30, clue: true, ally: true } },
          fail: { text: 'Your hands do their best, but the wound is beyond field-mending. {npc} tells you what they can before the grey takes them — a name, a direction, a warning — and then they tell you nothing at all, ever again. You close their eyes and walk on heavier than you came.', effects: { xp: 20, clue: true } } },
        { label: 'Share what little you carry and simply sit with them', effects: { xp: 18, gold: -5, ally: true, text: 'You have no healer\'s gift, so you give what you have: water, bread, and the simple refusal to let a stranger die alone on a cold road. It is not nothing. {npc} grips your hand, and when they are gone, you feel the loss of someone you barely knew.' } },
        { label: 'You have heard enough lures to know a trap when you see one', check: { skill: 'insight', dc: 12 },
          success: { text: 'Something is wrong with the scene — the wound too clean, the eyes too clear. You step back, hand on your weapon, and the "dying" traveler\'s face hardens as the ambush they\'d laid fails to spring. You leave with your purse and your skin both intact.', effects: { xp: 22 } },
          fail: { text: 'You harden your heart and walk past, telling yourself it\'s a trap. Perhaps it was. Perhaps it wasn\'t. You\'ll never know, and that not-knowing will keep you company for a long while.', effects: { xp: 5, rep: -1 } } }
      ] },
    { id: 'tavern_tales', kind: 'town', weight: 8,
      title: 'The Taproom of {place}',
      body: 'The common room of {place} is warm and loud and smells of woodsmoke, spilled ale, and wet wool — and after the road, it is a small and welcome kind of heaven. The folk here know what {hero} hunts; word travels, and so do wary looks. But ale loosens tongues, and a taproom holds more truths than any library, if you know how to listen for them.',
      choices: [
        { label: 'Buy a round and listen for word of {villain}', check: { skill: 'insight', dc: 11 },
          success: { text: 'You buy a round, and then another, and you let the talk wash over you until the useful thread surfaces from the noise: a name dropped too quickly, a road no one will take after dark, a man who came into coin he shouldn\'t have. By last call, you have something worth the silver it cost.', effects: { gold: -8, xp: 26, clue: true } },
          fail: { text: 'You buy the rounds, but the talk is all weather and grievance and old feuds, and the one useful word, if it was ever spoken, drowns in the din.', effects: { gold: -8, xp: 6 } } },
        { label: 'Rest the night in a real bed', effects: { rest: true, text: 'A hot meal, a hard mattress, and for once a night without one ear cocked for danger. You wake with the road\'s ache eased from your bones and your strength your own again.' } },
        { label: 'Visit the smith and the market stalls', town: true },
        { label: 'Stand a round for the house and let your folk\'s reputation precede you', race: 'dwarf', effects: { xp: 24, gold: -10, ally: true, text: 'You call for ale all round in the manner of your people — loud, generous, and brooking no refusal — and the room warms to you at once, for everyone knows a dwarf\'s open purse means an open heart. Old hands clap your shoulder; secrets come easier among friends, and friends are exactly what you make tonight.' } },
        { label: 'Work the room the quiet way the gutters taught you', bg: 'thief', check: { skill: 'sleight', dc: 11 },
          success: { text: 'You drift through the taproom unnoticed — a lifted purse here, an overheard secret there, the old skills coming back like a song you never forgot. You leave richer in coin and in knowing both, and no one the wiser.', effects: { gold: 18, xp: 26, clue: true } },
          fail: { text: 'A barmaid catches your hand halfway into a stranger\'s coat. You smile, apologize, and leave before it becomes a matter for the watch — empty-handed.', effects: { xp: 6 } } }
      ] },
    { id: 'suspicious_merchant', kind: 'dialogue', weight: 7,
      title: 'The Merchant\'s Smile',
      body: '{npc}, a {npcRace} {npcRole} {npcLook}, has set up a stall where no stall should be — out here, on the lonely {wilds} road, with wares too fine for the company. {npcMood}. "Ah, a discerning eye!" they call to {hero}, though {hero} has not so much as slowed. "I have exactly what you need, friend. I always do. The only question is the price."',
      choices: [
        { label: 'Browse their wares with coin in hand', town: true, effects: { text: 'You let the merchant lay out their goods. Some of it is junk dressed up; some of it, surprisingly, is not.' } },
        { label: 'Haggle hard — you weren\'t born yesterday', check: { skill: 'persuasion', dc: 13 },
          success: { text: 'You match their patter with your own, find the seams in their pricing, and walk away with rather more than they meant to part with. The merchant\'s smile never wavers, but it tightens at the corners. A small victory, and a sweet one.', effects: { item: 'good', xp: 24 } },
          fail: { text: 'You think you\'ve struck a clever bargain. You have not. The merchant\'s smile is exactly as wide as it should be for someone who has just fleeced you politely.', effects: { gold: -15, xp: 6 } } },
        { label: 'Ask what they really know — merchants who travel this road hear things', check: { skill: 'insight', dc: 12 },
          success: { text: '"Information?" The smile sharpens into something almost honest. "Now *that* I give away — it makes a body memorable, and memorable is good for trade." They tell you of riders on the {wilds} road, of {villain}\'s sigil glimpsed where it should not be. Worth more than anything on the stall.', effects: { xp: 28, clue: true } },
          fail: { text: '"Know? I know cloth and coin, friend, and the value of minding my own affairs." They will say no more, and you suspect they could say a great deal.', effects: { xp: 6 } } }
      ] },
    { id: 'rival_adventurer', kind: 'dialogue', weight: 7,
      title: 'Another Blade for Hire',
      body: 'You are not the only one hunting in these lands. {npc}, a {npcRace} {npcRole}, {npcLook}, leans against a dead tree with the easy arrogance of someone good at violence and aware of it. {npcMood}. "So you\'re the one everyone\'s whispering about," they drawl. "The one who\'s going to stop {villain}. I\'ve a contract on the same head, friend. The realm\'s only big enough for one hero in this story — so. What do we do about that?"',
      choices: [
        { label: 'Propose you hunt together — two blades are better than one', check: { skill: 'persuasion', dc: 13 },
          success: { text: 'You make the case — the danger, the size of the task, the foolishness of two would-be heroes bleeding each other dry while {villain} laughs. {npc} considers, then offers a calloused hand. "Aye. Glory split is better than no glory at all — or no living to spend it." You have a comrade for the road ahead.', effects: { xp: 34, ally: true } },
          fail: { text: '{npc} laughs, short and cold. "Pretty words. But I don\'t share." They shoulder their pack and stalk off — and you both know your paths will cross again, and not so peaceably.', effects: { xp: 10, rep: -1 } } },
        { label: 'Settle the matter with steel', fight: true,
          win: { text: 'It is an ugly, close-run thing, two professionals taking each other\'s measure in blood — but you are the one still standing when it\'s done. {npc} grunts a bitter, grudging respect through bloodied teeth. "Go on, then. Finish what we both started." You leave them their life, and take their respect.', effects: { xp: 25, item: 'good' } } },
        { label: 'Wish them well and go your separate ways', effects: { xp: 12, text: 'You tip an imaginary hat. "Realm\'s big enough if we don\'t make it small. Good hunting." {npc} blinks, plainly expecting a fight, and then barks a surprised laugh. "Huh. Good hunting, fool." Sometimes the bravest thing is to simply refuse the quarrel.' } }
      ] },
    { id: 'captured_scout', kind: 'dialogue', weight: 6,
      title: 'The Prisoner',
      body: 'Bound to a stake at the edge of a burned-out camp, {npc} — a {npcRace} {npcRole}, {npcLook} — watches {hero} approach with eyes that have already made peace with dying. {npcMood}. They wear {villain}\'s sigil, faded and torn. "Come to gloat, or come to gut me?" they rasp. "Either way, be quick. I\'ve nothing left to lose, which makes me the most honest soul you\'ll meet on this whole cursed road."',
      choices: [
        { label: 'Cut them loose and ask for the truth', check: { skill: 'persuasion', dc: 12 },
          success: { text: 'You sever the ropes. The simple shock of unexpected mercy does what no threat could: {npc} talks, and keeps talking — about {villain}\'s plans, about the {threat}, about a weakness no one outside the inner circle is meant to know. Mercy, it turns out, is its own kind of key.', effects: { xp: 34, clue: true, ally: true } },
          fail: { text: 'You cut them loose, and they bolt the instant the rope parts, vanishing into the trees with a wild backward laugh. You\'ve gained nothing but a lighter conscience — and perhaps that\'s worth something.', effects: { xp: 10 } } },
        { label: 'Press them hard for what they know', check: { skill: 'intimidation', dc: 12 },
          success: { text: 'You loom, you threaten, you let them imagine the worst — and a soul with nothing to lose turns out to have one thing left after all: the wish to make it stop. They give you a fragment of the truth, and hate you for taking it.', effects: { xp: 28, clue: true, rep: -1 } },
          fail: { text: '"Threats?" They laugh, raw and unafraid. "I told you — nothing left to lose. You\'ll have to do better, hero." They\'re right. You don\'t have it in you.', effects: { xp: 6 } } },
        { label: 'Speak to the fire in their blood, ember to ember', race: 'ashborn', effects: { xp: 32, clue: true, text: 'You let the heat in your veins rise to your eyes — the old infernal mark of your line — and {npc}\'s defiance falters into something like recognition, and fear, and strange relief. "You\'re marked too," they whisper. "Then you\'ll understand." And they tell you what they would have told no one else: the truth of what {villain} truly serves.' } }
      ] },
    /* ---------- discovery / lore ---------- */
    { id: 'ancient_ruin', kind: 'discovery', weight: 8,
      title: 'The {dungeon}',
      body: '{dungeon} rises from the earth like the ribs of some vast dead thing — older than {realm}, older than the names of {realm}\'s gods. The stones remember a craft long lost, and something in the dark of it remembers being fed.\n\nWind moves through the broken halls with a sound too much like breathing. And there, half-buried in the muck of ages, something catches the failing light.',
      choices: [
        { label: 'Search the ruin with patience and care', check: { skill: 'perception', dc: 12 },
          success: { text: 'You move slowly, methodically, the way a tomb demands — testing each stone, reading each shadow — and your patience is rewarded with a relic of the old world, untouched since the hands that made it turned to dust.', effects: { item: 'good', xp: 26 } },
          fail: { text: 'In your searching you set your weight on the wrong stone, and something that was sleeping in the dark of {dungeon} is sleeping no longer.', fight: true } },
        { label: 'Pry the old arcana for its secrets', check: { skill: 'arcana', dc: 14 },
          success: { text: 'The runes give up their meaning grudgingly, but they give it — and what they spell out is a fragment of the truth about the {threat}, written by someone who saw it begin and lived just long enough to carve a warning.', effects: { xp: 36, clue: true } },
          fail: { text: 'The wards do not care for prying fingers. Old protective magic bites up your arm in a lash of cold fire, and you stagger back, hand numb to the elbow.', effects: { damage: 6, xp: 10 } } },
        { label: 'Read the stonework — your people raised halls like these', race: 'dwarf', effects: { xp: 38, clue: true, item: 'good', text: 'Your fingers find the mason\'s-marks where another would see only weathered stone, and you read them the way you\'d read a letter from a kinsman long dead. This was dwarf-work, once. The marks tell you where the makers hid their treasures from the dark — and, more usefully, what the dark was that they hid them from.' } },
        { label: 'Leave it be — some doors are shut for good reason', effects: { xp: 8, text: 'You stand at the threshold of {dungeon} and feel, bone-deep, that some thresholds are not meant to be crossed by the living. You turn away. The ruin keeps its secrets, and you keep your skin.' } },
        { label: 'Cross-reference the carvings with the dusty tomes you have read', bg: 'scholar', effects: { xp: 36, clue: true, text: 'Where another would see only weathered scratches, you see a citation. You have read of this place — a footnote in a banned chronicle, a margin-note in a dead scholar\'s hand — and the two halves of the knowing click together into a single, chilling truth about the {threat}.' } }
      ] },
    { id: 'forgotten_shrine', kind: 'discovery', weight: 6,
      title: 'A Shrine to a Nameless God',
      body: 'At the edge of the {wilds} stands a shrine so weathered that whatever god it once honored has been worn from memory along with its face. And yet the air around it hums — patient, attentive, as though something here has been waiting a very long time to be remembered.',
      choices: [
        { label: 'Kneel, make an offering, and pray', check: { skill: 'religion', dc: 10 },
          success: { text: 'You kneel and offer what you have, and speak the old words half-remembered from a childhood you rarely think on. Warmth answers — sudden, total, undeserved — the blessing of a god simply, achingly glad to be remembered at last. You rise renewed in body and spirit.', effects: { heal: 'full', xp: 16 } },
          fail: { text: 'You kneel and pray, and the silence answers. If anything heard, it kept its own counsel, and you rise with cold knees and an emptier purse.', effects: { gold: -5 } } },
        { label: 'Study the carvings for lost lore', check: { skill: 'lore', dc: 12 },
          success: { text: 'Beneath the moss and the centuries, the carvings still hold their tale — and woven through the prayers is a name, and a warning, that bear directly on the {threat}. The dead god, it seems, knew what was coming long ago.', effects: { xp: 30, clue: true } },
          fail: { text: 'The carvings are too far gone, the story worn down to suggestion and stain. Whatever the nameless god wished to tell you, time told it first to the rain.', effects: { xp: 5 } } }
      ] },
    { id: 'battlefield', kind: 'discovery', weight: 6,
      title: 'The Quiet After',
      body: 'The field has gone quiet in the way only a battlefield can — that thick, held silence, broken by the carrion-birds and the wind in the grass. Here and there a banner still leans drunk against the dead. {hero} walks among them, and the dead do not mind the company.',
      choices: [
        { label: 'Search the fallen for anything of use', check: { skill: 'perception', dc: 11 },
          success: { text: 'The dead have no use for steel or coin, and the living have great need of both. You search with a soldier\'s practicality and a mourner\'s respect, and you do not leave empty-handed.', effects: { item: 'good', gold: 15, xp: 18 } },
          fail: { text: 'Others came before you, and the crows after them. There is little left but grief, and grief weighs nothing in a pack.', effects: { xp: 6 } } },
        { label: 'Read the field — what happened here, and who won', check: { skill: 'insight', dc: 12 },
          success: { text: 'You read the dead the way a scholar reads a page: the fall of the bodies, the cut of the wounds, the sigils on the slain. The story they tell is grim and useful — {villain}\'s hand was here, and now you know how that hand moves.', effects: { xp: 28, clue: true } },
          fail: { text: 'It is only carnage, and carnage keeps its meaning to itself. You learn nothing but the old lesson every field teaches, and you already knew it.', effects: { xp: 5 } } }
      ] },
    { id: 'standing_stones', kind: 'discovery', weight: 5,
      title: 'The Standing Stones',
      body: 'A ring of standing stones crowns the hill, older than the {wilds} that have grown up around them, leaning now like a circle of grey elders deep in some endless argument. The light falls strangely here. Time, {hero} feels, falls strangely too.',
      choices: [
        { label: 'Walk the ring and let the old magic speak', race: 'elf', effects: { xp: 34, clue: true, buffNext: true, text: 'Your people remember when stones like these were raised, and the memory is in your blood if not your mind. You walk the ring sunwise, as is proper, and the stones *answer* — a whisper of the old fey magic, a vision of the {threat}\'s root, and a blessing that will lend your next deeds an uncanny grace.' } },
        { label: 'Decipher the markings', check: { skill: 'arcana', dc: 13 },
          success: { text: 'The spiral-marks are a calendar, a warning, and a map all at once — and read together, they point like a compass-needle toward the heart of the {threat}.', effects: { xp: 30, clue: true } },
          fail: { text: 'The markings resist you, and the longer you stare the more your head aches and the light bends. You leave before the place decides to keep you.', effects: { damage: 4, xp: 6 } } },
        { label: 'Meditate in the circle and simply rest', effects: { heal: 'full', xp: 10, text: 'You sit within the ring as the light wheels overhead, and something about the place quiets the noise behind your eyes. You rise hours later, you could not say how many, whole and clear and ready for the road.' } }
      ] },
    /* ---------- dilemmas ---------- */
    { id: 'the_dilemma', kind: 'dilemma', weight: 8,
      title: 'A Weight Upon the Scales',
      body: 'On the {wilds} path, {hero} comes upon {npc} — a {npcRace} {npcRole}, {npcLook} — cornered by armed men wearing the mark of {faction}. {npcMood}. Whatever the truth of it, they are moments from death, and the truth is not a thing {hero} can weigh from here. Only the deed can be chosen, not the certainty behind it.',
      choices: [
        { label: 'Intervene — no one dies on your watch', fight: true,
          win: { text: '{npc} lives, gasping their thanks, and the men of {faction} who walked away will carry the tale of the stranger who would not stand aside. Word of such things travels, and shapes how the realm sees you.', effects: { xp: 24, ally: true, rep: 1 } } },
        { label: 'Talk the killers down before blood is spilled', check: { skill: 'persuasion', dc: 14 },
          success: { text: 'You step between drawn blades and *talk* — fast, sure, finding the thread of doubt in hard men and pulling it. Somehow, impossibly, the blades lower. {npc} walks free, and not one drop is shed. It is the hardest kind of victory, and the cleanest.', effects: { xp: 42, ally: true } },
          fail: { text: 'Your words land in the wrong ears. The leader sneers — "and who asked you?" — and now there are blades pointed your way as well.', fight: true } },
        { label: 'Walk on. You cannot save everyone', effects: { xp: 6, rep: -1, text: 'You walk on, telling yourself the cold arithmetic of it: you cannot save everyone, and a dead hero saves no one at all. The sounds behind you do not last long. They will, however, stay with you considerably longer than that.' } },
        { label: 'Invoke your name and your rank to halt the killing', bg: 'noble', effects: { xp: 38, ally: true, rep: 1, text: 'You draw yourself up and speak in the voice your tutors drilled into you — the voice of someone who has never once been disobeyed. You name your house. You name the consequences. The killers hesitate, and a lifetime\'s breeding does the rest: they lower their blades and slink away rather than cross a name like yours. {npc} stares at you as though you have performed magic. Perhaps, in a way, you have.' } }
      ] },
    { id: 'cursed_bargain', kind: 'dilemma', weight: 5,
      title: 'The Offer in the Dark',
      body: 'It speaks from the shadow of a dead tree, and {hero} cannot quite make out its shape, only its hunger and its patience. "I can give you what you need to win," it murmurs, in a voice like silk over a blade. "Power. More than your little gods would dare. The cost is small — to you. Only a piece of what you are. You\'d hardly miss it. The realm is dying, hero. Pride is a luxury for the living."',
      choices: [
        { label: 'Refuse. Some prices are too high, whatever the stakes', effects: { xp: 24, heal: 'full', buffNext: true, text: 'You name the thing for what it is and turn your back on it — and the simple, stubborn refusal seems to clarify something in you, a line held that will not be crossed. The shadow hisses and is gone, and you walk on lighter, surer, and entirely your own.' } },
        { label: 'Accept its bargain — the realm needs winning, not your scruples', effects: { item: 'good', xp: 30, damage: 8, flag: 'bargain', text: 'You speak the word, and the dark obliges. Power floods you — real, terrible, useful — and something else flows the other way, out of you and into the shadow, and the place where it was aches like a pulled tooth. You are stronger now. You are also, in some small and permanent way, less.' } },
        { label: 'Answer its hunger with your own — your blood was promised long ago', race: 'ashborn', effects: { xp: 36, item: 'good', text: 'You laugh, and the laugh has fire in it. "You think to bargain with an ashborn? My line signed its pact before your kind learned to crawl from the dark." The shadow recoils — it knows the old contracts, and it knows you are already spoken for. It pays *you*, to be rid of the debt, and slinks away.' } }
      ] },
    { id: 'refugees', kind: 'dilemma', weight: 6,
      title: 'The Road of the Fleeing',
      body: 'They come in a ragged line out of the smoke on the horizon — families, old folk, children carried and dragged and stumbling: the people of some {place} that no longer exists, fleeing the {threat} with whatever they could carry on their backs. They look at {hero}, armed and whole and walking toward the danger, and in their eyes is a terrible, fragile hope.',
      choices: [
        { label: 'Guard them to safety, though it costs you time', effects: { xp: 30, gold: -5, rep: 1, ally: true, text: 'You turn aside from your road and walk theirs awhile, a blade at the column\'s edge, and the small comfort of your presence is worth more to them than you can know. You lose a day you could not spare. You gain something you did not know you needed: a reason, with faces, walking beside you.' } },
        { label: 'Give them what supplies and guidance you can spare', effects: { xp: 18, gold: -10, text: 'You cannot escort them all, but you can point them to the safe road, share your bread and your water, and tell them what to fear and what to trust. It is not enough. It is what you have. They bless your name as you part, and the blessing is sincere.' } },
        { label: 'Press on — every hour lost is an hour {villain} gains', effects: { xp: 10, rep: -1, text: 'You harden yourself to their faces and walk on, because the surest way to doom them all is to fail at the thing only you can do. It is the right choice, probably. It does not feel like one.' } }
      ] },
    /* ---------- travel / atmosphere ---------- */
    { id: 'storm_night', kind: 'event', weight: 6,
      title: 'A Night Under the Storm',
      body: 'The sky opens without warning, the way it does in the high {wilds} — a wall of cold rain and wind that turns the world to grey roar in moments. {hero} needs shelter, and needs it before the cold does the {villain}\'s work for free.',
      choices: [
        { label: 'Find shelter and weather the night', check: { skill: 'survival', dc: 11 },
          success: { text: 'You read the land in the lightning-flashes and find it: a dry overhang, a defensible niche, a place to build a small stubborn fire against the dark. You wait out the storm in relative comfort, and wake to a washed-clean world and your strength restored.', effects: { rest: true } },
          fail: { text: 'There is no good shelter, only a bad one, and you spend the night wet to the bone and shivering. Dawn finds you exhausted and the worse for it.', effects: { damage: 5, xp: 8 } } },
        { label: 'Press on through the storm — you have walked through worse', effects: { damage: 4, xp: 14, clue: true, text: 'You lower your head and walk into the teeth of it, because the road does not wait for fair weather and neither, anymore, do you. The storm punishes you for it — but in a lightning-flash you glimpse something the daylight would have hidden: a marker, a sign, a thread of the trail you\'d have missed in the dry.' } }
      ] },
    { id: 'omen', kind: 'event', weight: 5,
      title: 'An Ill Omen',
      body: 'It is a small thing, the way the worst warnings often are: a hare frozen mid-road, staring; the carrion-birds wheeling in a shape that is almost, but not quite, a word; a cold that has nothing to do with the season. The land itself is uneasy, and the land has been right about such things before.',
      choices: [
        { label: 'Heed the omen and move with care', check: { skill: 'perception', dc: 12 },
          success: { text: 'You slow, you watch, you trust the prickle at the back of your neck — and so you see the trap before it closes, the trip-cord, the waiting shapes. Your caution costs you nothing and saves you everything.', effects: { xp: 24, clue: true } },
          fail: { text: 'You search the road and find nothing but your own nerves, and you walk on feeling foolish — though the unease does not quite leave you.', effects: { xp: 6 } } },
        { label: 'Press on — you make your own luck', race: 'halfling', effects: { xp: 26, item: 'good', text: 'Other folk fear omens. Your people have always known a secret about luck: it bends, just slightly, toward those who refuse to be cowed by it. You walk on whistling into the teeth of the warning, and the road, almost sheepishly, rewards your nerve with a traveler\'s lost purse and a clear way through.' } },
        { label: 'Adapt — turn the omen to your advantage', race: 'human', effects: { xp: 24, clue: true, text: 'Where others see only dread, you see information — the birds flee from something, the cold flows from somewhere, and a clever mind can read a map in fear itself. You follow the omen back to its source, and find a clue waiting there like a gift.' } }
      ] },
    { id: 'haunted_mire', kind: 'combat', weight: 7,
      title: 'The Drowned Dead',
      body: 'The {wilds} gives way to a black mire where the water lies still as glass and the air hangs thick with rot. Shapes move beneath the surface — and then, with a sucking groan, they rise: the drowned dead, called up by the {threat}, reaching for {hero} with grey and dripping hands.',
      choices: [
        { label: '{strike}', fight: true },
        { label: 'Find firm ground and fight on your terms', check: { skill: 'survival', dc: 12 },
          success: { text: 'You read the bog in the failing light — the tussocks that hold, the sucking mud that does not — and back onto a spit of solid earth where the dead must come at you one slow step at a time.', fightAdvantage: true },
          fail: { text: 'The mud takes your boot and nearly your leg, and the dead are upon you before you can pull free.', fight: true } }
      ] },
    { id: 'witch_of_the_wood', kind: 'dialogue', weight: 7,
      title: 'The Witch of the Wood',
      body: 'Deep in the {wilds}, a crooked hut stands on a foundation of old roots, and {npc} — a {npcRace} {npcRole}, {npcLook} — waits in the doorway as though she has expected {hero} for a hundred years. {npcMood}. "The realm sent another," she says, not unkindly. "Ask, and I will tell you one true thing. But truth has a weight, child, and you will carry whatever I give you."',
      choices: [
        { label: 'Ask how {villain} may be undone', check: { skill: 'arcana', dc: 13 },
          success: { text: 'She traces a sign and the hut goes cold, and she tells you — plainly, terribly — the one binding that holds {villain} to this world, and how it might be cut. The knowing settles on you like a stone. But it is true, and it is yours.', effects: { xp: 38, clue: true, buffNext: true } },
          fail: { text: 'She studies you and shakes her head. "No. You are not ready to hold that one without breaking. Come back when the road has hardened you."', effects: { xp: 10 } } },
        { label: 'Trade a memory for power, the old way', race: 'ashborn', effects: { xp: 34, item: 'good', text: 'She knows your line and what it can pay. You give her something — a face, a name, a warm afternoon you will never recall again — and she gives you a charm that hums with borrowed fire. The trade leaves a small cold hollow where the memory was.' } },
        { label: 'Decline the bargain; ask only for the way through', effects: { xp: 16, clue: true, text: '"Wise," she says, almost approving. "Some knowing is a hook, not a gift." She points you to a path you would never have found, and asks nothing in return.' } }
      ] },
    { id: 'collapsed_span', kind: 'event', weight: 6,
      title: 'The Broken Bridge',
      body: 'The old bridge over the gorge has half-fallen. The far side holds the road onward; below, a long drop and white water. What remains is a tangle of rotten timber and frayed rope, and the wind does not help.',
      choices: [
        { label: 'Climb across with care and nerve', check: { skill: 'athletics', dc: 12 },
          success: { text: 'You test each handhold, commit only when sure, and cross the ruin of the span hand over hand with the gorge howling beneath you. On the far side you allow yourself one long breath, and walk on.', effects: { xp: 24 } },
          fail: { text: 'A timber gives. You catch yourself — barely — and finish the crossing battered and bleeding, heart hammering against your ribs.', effects: { damage: 7, xp: 12 } } },
        { label: 'Find another way around, however long', effects: { xp: 14, text: 'You will not gamble your life on rotten rope. You turn downstream and walk the long miles to a ford, losing hours you cannot spare — but nothing you cannot replace.' } },
        { label: 'Rig a safer crossing the way the sea taught you', bg: 'sailor', effects: { xp: 30, clue: true, text: 'Rope and timber and a drop below — this is Tuesday, for a sailor. You knot a line as you would aloft in a gale, rig a handhold true and taut, and cross dry-eyed and sure. On the far side you find what the bridge\'s breaking was meant to hide.' } }
      ] },
    { id: 'plague_village', kind: 'dilemma', weight: 7,
      title: 'The Stricken Village',
      body: 'The village of {place} is quiet in the worst way. The {threat} has touched it: doors marked, windows shuttered, a silence broken only by coughing and the low keening of the bereaved. They look at {hero} — armed, healthy, free to leave — with a mix of hope and resentment that is hard to bear.',
      choices: [
        { label: 'Stay a night and do what little can be done', effects: { xp: 28, gold: -8, rest: true, rep: 1, ally: true, text: 'You are no healer, but you can haul water, dig graves, sit with the dying so they are not alone. You lose a day and some coin and a measure of sleep — and gain the fierce, quiet gratitude of people the realm forgot, and an elder who tells you what they have seen of {villain}\'s work.' } },
        { label: 'Search for the source of the sickness', check: { skill: 'lore', dc: 13 },
          success: { text: 'You walk the village like a question, and the answer is in the well — fouled, deliberately, with something not quite poison and not quite a curse. You cannot cure it, but you can name it, and naming is the first cut against the {threat}.', effects: { xp: 34, clue: true } },
          fail: { text: 'You search and find only suffering with no clear cause. Whatever seeds the sickness hides itself well, and you leave no wiser, only heavier.', effects: { xp: 8 } } },
        { label: 'You cannot help them, and cannot stay', effects: { xp: 8, rep: -1, text: 'You harden your heart with cold logic: every hour here is an hour {villain} works unopposed. You leave food and what comfort words can give, and you go. The marked doors watch you out of sight.' } }
      ] },
    { id: 'old_knight', kind: 'dialogue', weight: 6,
      title: 'The Last of an Order',
      body: 'By a roadside fire sits {npc}, a {npcRace} {npcRole}, {npcLook} — old, scarred, wearing the faded surcoat of an order that no longer exists. {npcMood}. "I knew {villain} once. Before. When the name still meant something other than fear. You\'ve the look of someone walking the same road we did. Let me give you what we never had: a warning, and a trick or two to keep you breathing."',
      choices: [
        { label: 'Learn what you can from an old hand', check: { skill: 'insight', dc: 11 },
          success: { text: 'You listen the way a wise traveler listens to someone who survived what you are about to face. The old knight shows you a guard, a footwork, a way of reading a foe\'s intent — and names, between the lessons, the mistake that doomed their order. You will not make it.', effects: { xp: 40, clue: true } },
          fail: { text: 'Pride or impatience gets the better of you, and you only half-listen. The old knight sees it, and falls silent. "Aye. We thought we knew better too." The fire pops. They say no more.', effects: { xp: 12 } } },
        { label: 'Trade war stories, soldier to soldier', bg: 'soldier', effects: { xp: 34, ally: true, text: 'You trade the shorthand of people who have both stood in a shield-wall and watched friends fall — no boasting, just the grim communion of the trade. The old knight names you comrade and gives you a token of the dead order, "for luck, and for remembering."' } }
      ] },
    { id: 'shrine_vigil', kind: 'discovery', weight: 5,
      title: 'A Vigil Kept',
      body: 'A wayshrine stands at a lonely bend, its lantern long cold. Something in {hero} — weariness, or reverence, or simple human need — bids you stop and keep a vigil here, through the dark hours when the {threat} feels closest and the realm most alone.',
      choices: [
        { label: 'Keep the vigil and tend the cold lantern', check: { skill: 'religion', dc: 10 },
          success: { text: 'You light the lantern with patient hands and keep the watch, and somewhere in the long dark something keeps it with you — a warmth, a steadiness, a sense of not being the only light left. You rise at dawn clearer than you have been in days.', effects: { heal: 'full', xp: 18, buffNext: true } },
          fail: { text: 'The lantern will not catch, and the night is long and cold and empty of any comfort but your own stubbornness. You keep the watch anyway. That, perhaps, is its own small prayer.', effects: { xp: 10 } } },
        { label: 'Rest under the shrine\'s shelter', effects: { rest: true, text: 'You make no ceremony of it; you simply sleep, sheltered by old stone and older intent, and wake with the road\'s weight lifted from your bones.' } }
      ] }
  ],
  endings: {
    victory: 'It is done.\n\n{villain} {villainTitle} is undone — the green soul-fire guttering out, the wrongness draining from the sky, the {threat} that gnawed at the roots of {realm} broken at last and forever. It cost more than {hero} can yet bear to count. There are names that will not be spoken again, faces the morning will not bring back. But there is a morning. There will be a spring.\n\nIn {place}, and in a hundred places like it, they will tell the story of {hero} for a hundred years, and most of the tellings will even be true. The blade goes back into its sheath. The road goes quiet. And somewhere, a bell rings — not for the dead this time, but for the living, and for the one who walked into the dark so that they might keep the light.',
    defeat: 'Here, at the very last, {hero}\'s saga ends.\n\nThe dark that was {villain} rolls on across {realm}, unchecked now, and the name of the one who dared to stand against it will be remembered only in the quiet — in the prayers of those who were saved, however briefly, by the trying. It was not enough. It was never going to be easy, and tonight it was not enough.\n\nSomewhere, another road waits, and another blade, and another soul foolish and brave enough to walk into the gathering dark. But not this one. Not tonight.'
  }
};
