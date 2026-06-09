/* build 2026-06-08b */
/* Name banks. Syllable fragments combine into thousands of names per style. */
window.DATA_NAMES = {
  styles: {
    human:    { pre: ['Al','Bran','Cor','Dun','Ed','Gar','Hal','Jor','Kel','Mar','Os','Ran','Theo','Wil','Bert','Ced','Rod','Var'],
                mid: ['a','o','e','wi','en','ric','mun','der','la','vi'],
                suf: ['ric','wen','dor','mund','win','ric','beth','las','ton','field','ric'] },
    elf:      { pre: ['Ae','Cael','El','Fae','Il','Lor','My','Syl','Thal','Ven','Aer','Lai','Eil'],
                mid: ['an','ar','en','ith','ya','wy','oth','ael','in'],
                suf: ['wen','riel','dir','las','thas','viel','andor','wyn','ael'] },
    dwarf:    { pre: ['Bal','Dur','Grim','Thor','Brom','Kaz','Mor','Dwal','Hror','Bof','Nar','Var'],
                mid: ['in','un','ar','grim','dor','um','az'],
                suf: ['din','grim','nar','beard','fist','helm','forge','dorn','vik'] },
    orc:      { pre: ['Gor','Mor','Ur','Thok','Gru','Raz','Karg','Brak','Dro','Vra','Sner','Hok'],
                mid: ['ash','og','ul','gar','um','nak'],
                suf: ['gash','nak','tooth','maw','rok','grim','luk','dak'] },
    halfling: { pre: ['Bil','Pip','Tom','Mer','Ros','Sam','Hob','Fen','Dai','Nel','Bun','Per'],
                mid: ['li','o','er','wy','en','fo'],
                suf: ['bo','wise','foot','buck','tom','kin','berry','wick'] },
    infernal: { pre: ['Az','Mal','Vex','Zar','Nyx','Kael','Mor','Sel','Var','Ix','Tha','Zal'],
                mid: ['ar','eth','ix','ul','az','en','ir'],
                suf: ['eth','ius','ax','oth','iel','as','ryx','un'] }
  },
  surnamesByStyle: {
    human: ['of the Vale','Blackwood','Stormwell','Ashford','the Bold','Greycastle','Thornton','Ironhand'],
    elf: ['Moonwhisper','of the Silver Wood','Dawnsong','Starweave','Nightbreeze'],
    dwarf: ['Ironbeard','Stonefist','Deepdelver','Anvilborn','Coalheart'],
    orc: ['Skullcleaver','of the Red Maw','Bonebreaker','Ash-walker'],
    halfling: ['Goodbarrel','Greenbottle','of Little Hollow','Underhill'],
    infernal: ['the Forsaken','Emberveil','of the Pact','Cinderborn']
  },
  titles: ['the Wanderer','the Grim','the Kind','the Cunning','Oathbreaker','the Lost','Dawnbringer','the Quiet','Witchbane','the Twice-Born','Storm-touched','the Veiled'],
  places: {
    pre: ['Black','Grey','Storm','Iron','Thorn','Raven','Wolf','Ash','Frost','Red','Gold','Moon','Bone','Mist','Dread','Holl','Bram','Oak'],
    suf: ['moor','haven','hollow','crest','ford','reach','vale','watch','fell','mere','gate','barrow','spire','keep','hold','wick','marsh','wood'],
    wilds: ['the Sunken Fen','the Howling Steppe','the Ember Wastes','the Whispering Wood','the Broken Teeth (mountains)','the Glass Desert','the Drowned Coast','the Veil Mire','the Frostbarrens','the Thorntangle'],
    dungeons: ['the Sunless Vault','the Barrow of Kings','the Drowned Temple','the Ashen Catacombs','the Spider Halls','the Forge of the Dead','the Weeping Cave','the Obsidian Spire','the Hollow Crypt','the Gloomwarren']
  },
  itemPrefix: ['Whisper','Doom','Dawn','Grave','Storm','Ember','Frost','Soul','Blood','Star','Night','Oath','Venom','Sun','Moon','Bane','Wraith','Glory'],
  itemSuffix: ['render','bane','song','fang','call','weaver','shard','keeper','thorn','light','reaver','heart','whisper','edge','brand','ward','seeker','end']
};
