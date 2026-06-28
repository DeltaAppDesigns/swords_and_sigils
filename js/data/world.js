/* build 2026-06-09d */
/* Region building blocks: biomes, settlements, points of interest, and factions. */
window.DATA_WORLD = {
  realmNames: ['the Riven Reach','the Ashlands','Karovia','the Sundered Marches','Wraithmoor','the Thornward','Eldhollow','the Grey Dominion','Vael','the Hollow Kingdoms'],
  biomes: [
    { id: 'forest', name: 'tangled woodland', monsterTags: ['beast', 'humanoid', 'monstrosity'], mood: 'green and watchful' },
    { id: 'moor', name: 'fog-drowned moor', monsterTags: ['undead', 'beast'], mood: 'grey and grieving' },
    { id: 'mountain', name: 'broken highlands', monsterTags: ['giant', 'humanoid', 'dragon'], mood: 'cold and merciless' },
    { id: 'waste', name: 'ember-scarred waste', monsterTags: ['fiend', 'undead', 'monstrosity'], mood: 'cracked and burning' },
    { id: 'marsh', name: 'sunken mire', monsterTags: ['beast', 'undead', 'fiend'], mood: 'wet and whispering' },
    { id: 'coast', name: 'storm-battered coast', monsterTags: ['humanoid', 'monstrosity', 'beast'], mood: 'salt-bitten and loud' }
  ],
  settlementKinds: [
    { kind: 'hamlet', size: 'a handful of huts', services: ['inn', 'healer'] },
    { kind: 'village', size: 'a muddy village', services: ['inn', 'smith', 'healer'] },
    { kind: 'town', size: 'a walled town', services: ['inn', 'smith', 'healer', 'market', 'temple'] },
    { kind: 'city', size: 'a crowded city', services: ['inn', 'smith', 'healer', 'market', 'temple', 'guild'] },
    { kind: 'outpost', size: 'a lonely outpost', services: ['inn', 'smith'] }
  ],
  poiKinds: ['ruin', 'shrine', 'battlefield', 'tower', 'crossroads', 'standing stones', 'gallows', 'old bridge'],
  factionArchetypes: [
    { id: 'order', name: ['Order of', 'Knights of', 'Wardens of'], theme: ['the Dawn', 'the Silver Flame', 'the Last Oath'], goal: 'to hold back the dark, whatever the cost', align: 'good', color: '#d9c27a' },
    { id: 'crown', name: ['the Crown of', 'House', 'the Throne of'], theme: ['Karn', 'Vael', 'the Vale'], goal: 'to rule, and to be seen to rule', align: 'neutral', color: '#9b3a3a' },
    { id: 'cult', name: ['the Cult of', 'the Children of', 'the Choir of'], theme: ['the Worm', 'the Black Star', 'the Unmaker'], goal: 'to wake a thing that should stay sleeping', align: 'evil', color: '#5a2d6e' },
    { id: 'guild', name: ['the Guild of', 'the Company of', 'the Free'], theme: ['Daggers', 'Coin', 'the Open Road'], goal: 'to profit from every war and every peace', align: 'neutral', color: '#2f6e5a' },
    { id: 'horde', name: ['the Horde of', 'the Warband of', 'the Banner of'], theme: ['the Red Maw', 'Broken Tusk', 'the Iron Warlord'], goal: 'to burn the soft kingdoms to ash', align: 'evil', color: '#7a3a1a' },
    { id: 'circle', name: ['the Circle of', 'the Coven of', 'the Keepers of'], theme: ['Thorns', 'the Old Ways', 'the Green'], goal: 'to keep a balance older than any throne', align: 'neutral', color: '#3a6e2f' },
    { id: 'undead', name: ['the Court of', 'the Dead of', 'the Pale'], theme: ['Bones', 'the Sunless King', 'Ash'], goal: 'to add the living to its endless ranks', align: 'evil', color: '#4a5560' },
    { id: 'scholars', name: ['the College of', 'the Seekers of', 'the Hidden'], theme: ['the Veil', 'Lost Names', 'the Deep Arts'], goal: 'to know what was never meant to be known', align: 'neutral', color: '#3a5a8a' }
  ]
};
