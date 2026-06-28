<!-- build 2026-06-09d -->
# Sword & Sigil

A fully **procedural, choose-your-path fantasy RPG** — a blend of sword & sorcery, high fantasy, and magic. Every new saga generates a different world, villain, cast of characters, loot, and quest chain from a **seed**. It runs entirely in your browser, **works fully offline**, and installs on your iPhone home screen like a real app. No App Store, no Mac, no build tools.

---

## How it plays

1. **Forge your hero** — choose a **race** (Human, Elf, Dwarf, Halfling, Half-Orc, Ashborn), a **class** (Warrior, Ranger, Rogue, Mage, Cleric, Warlock), and a **background**. Roll your attributes, name your hero, and get a unique heraldic **sigil** plus a hand-drawn **character portrait**: your race always looks the same, but the weapon in hand changes with what you equip, and the scene behind you matches your background (a battlefield for a Soldier, a library for a Scholar, moonlit rooftops for a Thief, and so on).
2. **A world is born from a seed** — a realm with named towns, wild places, dungeons, rival factions, and a generated **villain** with their own title and dark scheme. No two sagas are alike.
3. **Live the story** — each scene gives you vivid prose and 2–4 choices. Choices trigger:
   - **Choose your path** — at each step you decide where to travel next (a town, the wilds, a dungeon, or the open road), shown on a branching map. Where you go shapes what you meet.
   - **Skill checks** (d20 + your skill vs a difficulty) — persuade, intimidate, sneak, study arcana, and more.
   - **Branching outcomes** that hand out XP, gold, clues, allies, and **loot**.
   - **Turn-based combat** — every enemy has its own illustrated artwork (goblins, skeletons, ogres, dragons, and more, each drawn in code). Attack, cast Spells, use class Skills, quaff potions, Defend, or Flee. Crits, lifesteal, poison, curses, and status effects all matter.
4. **Grow stronger** — gain XP and level up for more HP, better stats, and spell points. Every level grants a **skill point** to spend on your class **Talent tree** (Hero tab): mages unlock higher spells like Fireball and Meteor, warriors learn Cleave and Execute, clerics gain Greater Heal and Holy Nova, and so on. Equip **procedurally generated magic items** — each with a type, material, enchantments, rarity, and its own lore (sometimes a curse). Weapons you find suit your class, so a mage won't be handed a pile of swords.
5. **The saga** unfolds across three acts and a final hour, building to a confrontation with the villain at the heart of the final dungeon. Win and your hero is remembered for an age. Lose, and the saga ends — but a new seed always waits.

Your progress **auto-saves** to your device. The **Journal** tab shows your world, factions, and the **seed** — share it so a friend can play the exact same saga, or **Menu → Export** a save code.

---

## Publish it on GitHub (free, ~3 minutes)

1. Create a new repository (e.g. `sword-and-sigil`).
2. Upload **all the files in this folder** (keep the folder structure — `index.html` at the top level).
3. **Settings → Pages → Build and deployment → Deploy from a branch**, pick **main** and **/(root)**, Save.
4. After ~1 minute you get a URL like `https://YOUR-NAME.github.io/sword-and-sigil/`.

The included `.nojekyll` tells GitHub Pages to serve everything as-is.

## Install it on your iPhone

1. Open the GitHub Pages URL in **Safari**.
2. Tap **Share** → **Add to Home Screen** → **Add**.
3. Open it once while online so it caches itself — after that it **plays with no signal**, anywhere. Saves stay on the device.

> To get an update later, re-open it online once; it refreshes its cache automatically.

---

## Use real artwork (painted monsters)

The monsters, hero, and items are drawn in code, so they look stylized — not
painted. **To use real artwork, drop image files into the `art/` folder** and the
game uses them automatically (with the drawn art as a fallback). One PNG per
monster, named after the monster — e.g. `art/monsters/dragon.png`. It stays fully
offline. See **`art/README.md`** for the exact file names and free art sources.

## Make it your own

Everything is plain HTML/CSS/JavaScript with **no dependencies and no build step**. All the content lives in small data files — add to them and the generators pick it up automatically:

| File | What's inside |
|------|---------------|
| `js/data/beings.js` | Races, classes, backgrounds, skills |
| `js/data/names.js` | Name fragments for people, places, and items |
| `js/data/traits.js` | NPC appearances, personalities, motivations, quirks, rumors |
| `js/data/items.js` | Weapons, armor, materials, magic affixes, rarities, curses, potions |
| `js/data/magic.js` | Spells and class abilities |
| `js/data/monsters.js` | The bestiary (and bosses the villain is drawn from) |
| `js/data/world.js` | Biomes, settlements, factions |
| `js/data/story.js` | The act arc skeleton and the branching scene templates |
| `js/data/talents.js` | Per-class talent trees spent with skill points |
| `js/ui/creatures.js` | Hand-drawn artwork for every monster and boss |

The generators are in `js/gen/`, the rules in `js/engine/`, and the screens/art in `js/ui/`.

### Layout
```
index.html · manifest.webmanifest · service-worker.js · .nojekyll
css/styles.css
js/rng.js                 seeded randomness (the heart of procedural generation)
js/data/*.js              all game content
js/gen/generators.js      builds names, NPCs, items, monsters, factions, the whole world
js/engine/*.js            character, combat, story flow, save/load
js/ui/art.js              procedural sigils & item icons (canvas)
js/ui/ui.js · js/app.js   screens and controller
icons/                    app icons
```

---

*A different legend every time. Sharpen your blade — the realm is waiting.*
