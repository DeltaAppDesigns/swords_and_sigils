<!-- build 2026-06-09c -->
# Add real artwork (this is how you get true, painted monsters)

The game draws every creature, hero, and item in code. That art is stylized by
design — it can't look like a painting. **To use real artwork, just drop image
files into the folders here.** If a file exists, the game shows it. If it
doesn't, the game falls back to the drawn art. Nothing else to change.

It stays fully offline: the app caches each image the first time you open it
online after adding the files.

---

## Quick steps

1. Get an image you're allowed to use (see free sources below).
2. **Rename it** to match the game (the exact names are in the table).
3. Drop it in `art/monsters/` (or `art/items/`).
4. Re-upload to GitHub, open the app online once so it caches, done.

**File types:** `.png` (best), `.webp`, `.jpg`, `.svg`.
**Good size:** ~400×400, transparent background looks best.

---

## Best free source for a painted (non-blocky) look

**FreeGameSprites.com**
- Everything is **CC0** — free, no account, no credit required.
- Has an **Enemies** category plus **"Illustrated Fantasy"** and **"Dark Gothic"**
  styles (256–512px). The Dark Gothic set matches this game's grim tone well.
- Search the monster name (or browse Enemies), download the PNG, rename it, drop
  it in `art/monsters/`.

**Alternative: OpenGameArt.org**
- Search **"Roguelike Monsters"** and **"Roguelike Bosses"** for one cohesive
  creature set, or the "Animated Orcs / Skeleton / Goblins" series.
- Most OGA art is **CC-BY**: free, but credit the artist somewhere (e.g. in the
  main README). Some is **CC0** (no credit needed) — check each asset's license.

> Tip: pick ONE style/pack and use it for everything, so the game looks
> consistent instead of mismatched.

---

## Monster file names (save each download as exactly this)

| Save as (`art/monsters/…`) | Search the art site for | Notes |
|---|---|---|
| `goblin.png`        | goblin                     |       |
| `wolf.png`          | dire wolf / wolf           |       |
| `bandit.png`        | bandit / rogue             |       |
| `skeleton.png`      | skeleton                   |       |
| `giant_spider.png`  | giant spider               |       |
| `cultist.png`       | hooded cultist             |       |
| `orc_raider.png`    | orc                        |       |
| `ghoul.png`         | ghoul / zombie             |       |
| `ogre.png`          | ogre                       |       |
| `harpy.png`         | harpy                      |       |
| `wraith.png`        | wraith / ghost             |       |
| `hexblade.png`      | dark knight                |       |
| `troll.png`         | troll                      |       |
| `wight_lord.png`    | death knight / undead king |       |
| `chimera.png`       | chimera                    |       |
| `demon.png`         | demon                      |       |
| `lich.png`          | lich / necromancer         | boss  |
| `dragon.png`        | dragon                     | boss  |
| `archfiend.png`     | demon lord / archdemon     | boss  |
| `warlord.png`       | armored warlord            | boss  |

You don't have to do all of them. Add a few; the rest keep the drawn art until
you get to them.

---

## Item pictures (optional)

Drop images in `art/items/` named after the item type:

```
blade  dagger  axe  mace  spear  bow  staff
robe  leather  mail  plate  shield  potion  scroll
```

e.g. `art/items/staff.png`, `art/items/potion.png`.

---

## Licensing, in plain terms

- **CC0 / Public Domain:** do anything, no credit needed. Easiest.
- **CC-BY:** free to use, just credit the artist (a line in your README is fine).
- Avoid anything that isn't clearly free to use — don't grab random images off a
  search engine.
