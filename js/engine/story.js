/* build 2026-06-09d */
/* Story engine: drives the 3-act arc + finale, builds scenes from templates +
   generated entities, resolves skill-check & lineage choices, hands fights to combat. */
window.Engine = window.Engine || {};
(function (E) {
  const cap = (s) => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;

  // Class-specific phrasing for "begin the fight" choices ({strike} token).
  const STRIKE = {
    warrior: 'Draw your steel and meet it head-on',
    cleric: 'Raise your weapon and call down your god’s wrath',
    ranger: 'Nock an arrow and loose before it closes the distance',
    rogue: 'Slip into its blind side and strike where it hurts',
    mage: 'Summon the weave and strike with fire and frost',
    warlock: 'Call upon your patron and unleash eldritch ruin'
  };

  /* ---------- slot filling ---------- */
  function fill(text, state, ctx) {
    if (!text) return '';
    const w = state.world, v = w.villain, c = ctx || state.story.ctx || {}, n = c.npc;
    const map = {
      hero: state.hero.name, realm: w.realm, villain: v.name, villainTitle: v.title, threat: v.threat,
      faction: w.villainFaction.name, ally: w.allyFaction.name,
      place: c.place || w.startPlace, wilds: c.wilds || w.wilds[0], dungeon: c.dungeon || w.finalDungeon,
      npc: n ? n.name : 'a stranger', npcRole: n ? n.role : 'wanderer',
      npcRace: n ? n.race.toLowerCase() : 'weary', npcLook: n ? n.appearance : 'a careworn face',
      npcMood: n ? cap(n.personality) : 'Quiet', npcWants: n ? n.motivation : 'to survive', npcQuirk: n ? n.quirk : '',
      monster: c.monster ? c.monster.name : 'a beast', item: c.item ? c.item.name : 'a relic',
      strike: STRIKE[state.hero.classId] || 'Ready yourself and strike first'
    };
    let out = text, pass = 0;
    while (/\{(\w+)\}/.test(out) && pass++ < 4) out = out.replace(/\{(\w+)\}/g, (m, k) => (map[k] !== undefined ? map[k] : m));
    out = out.replace(/\b([Aa]) ([aeiouAEIOU])/g, (m, a, v) => (a === 'A' ? 'An' : 'an') + ' ' + v); // a → an
    return out;
  }
  E.fillText = fill;

  /* ---------- lineage-aware choice visibility ---------- */
  function visibleChoices(state, sc) {
    const rid = state.hero.raceId, bid = state.hero.bgId;
    const match = (v, id) => v === id || (Array.isArray(v) && v.indexOf(id) >= 0);
    return sc.choices.filter((ch) => {
      if (ch.race && !match(ch.race, rid)) return false;
      if (ch.bg && !match(ch.bg, bid)) return false;
      return true;
    });
  }

  /* ---------- start ---------- */
  E.storyStart = function (state) {
    state.story = { actIdx: 0, sceneInAct: 0, phase: 'act_intro', ctx: {}, sceneId: null, recent: [], route: [], fork: null, result: null, afterCombat: null, outcome: null, done: false };
    return E.storyPage(state);
  };

  function newCtx(state) {
    const rng = state.rng, w = state.world;
    return {
      place: rng.pick(w.places).name,
      wilds: rng.pick(w.wilds),
      dungeon: rng.pick(w.dungeons),
      npc: Gen.npc(rng),
      monster: Gen.monster(rng, state.hero.level, { tags: w.biome.monsterTags })
    };
  }

  function isLastAct(st) { return st.actIdx >= DATA_STORY.acts.length - 1; }

  /* ---------- build the current page from phase ---------- */
  E.storyPage = function (state) {
    const st = state.story, acts = DATA_STORY.acts, act = acts[st.actIdx];
    if (st.phase === 'act_intro') {
      return narration(state, 'Act ' + act.id + ' · ' + act.name, fill(act.intro, state), 'Continue', 'after_intro');
    }
    if (st.phase === 'beat') {
      return narration(state, '·  ·  ·', st.beatText, 'Go on', 'after_beat');
    }
    if (st.phase === 'fork') {
      return { kind: 'fork', title: 'Choose Your Path',
        body: 'The road forks ahead of you. Each way promises its own dangers and rewards — where will you go?',
        choices: (st.fork || []).map((o, i) => ({ label: cap(o.teaser) + ' ' + o.name, idx: i })) };
    }
    if (st.phase === 'scene') {
      const sc = DATA_STORY.scenes.find((s) => s.id === st.sceneId), ctx = st.ctx;
      return {
        kind: 'scene', title: fill(sc.title, state, ctx), body: fill(sc.body, state, ctx),
        choices: visibleChoices(state, sc).map((ch, i) => ({ label: fill(ch.label, state, ctx), idx: i }))
      };
    }
    if (st.phase === 'result') {
      return narration(state, st.result.title || 'Outcome', st.result.text, 'Continue', 'after_result', st.result.notes);
    }
    if (st.phase === 'act_outro') {
      return narration(state, act.name, fill(act.outro, state), 'Onward', 'after_outro');
    }
    if (st.phase === 'finale') {
      const v = state.world.villain, fin = DATA_STORY.finale;
      return { kind: 'finale', title: 'The Final Hour · ' + fin.name, body: fill(fin.intro, state),
        choices: [{ label: 'Face ' + v.name + ', ' + v.title, idx: 0, finale: true }] };
    }
    if (st.phase === 'end') {
      const text = st.outcome === 'victory' ? fill(DATA_STORY.endings.victory, state) : fill(DATA_STORY.endings.defeat, state);
      return { kind: 'end', outcome: st.outcome, title: st.outcome === 'victory' ? 'Victory' : 'The Saga Ends',
        body: text, choices: [{ label: 'Begin a New Saga', idx: 0, restart: true }] };
    }
    return narration(state, '...', '...', 'Continue', 'after_intro');
  };

  function narration(state, title, body, label, token, notes) {
    return { kind: 'narration', title: title, body: body, notes: notes || null, choices: [{ label: label, idx: 0, token: token }] };
  }

  /* ---------- scene selection (weighted, avoids recent repeats) ---------- */
  function pickScene(state) {
    const recent = state.story.recent || [];
    let pool = DATA_STORY.scenes.filter((s) => recent.indexOf(s.id) < 0);
    if (pool.length < 3) pool = DATA_STORY.scenes;
    const id = state.rng.weighted(pool.map((s) => ({ item: s.id, weight: s.weight || 5 })));
    state.story.recent = [id].concat(recent).slice(0, 5);
    return id;
  }

  /* ---------- advance through narration phases ---------- */
  const KIND_POOL = { town: ['town', 'dialogue'], wild: ['combat', 'discovery', 'event'], dungeon: ['discovery', 'combat'], road: ['dialogue', 'dilemma', 'event'] };
  const FORK_TEASER = {
    town: ['seek shelter and word in', 'rest and resupply at', 'look for allies in', 'trade and gather rumors in'],
    wild: ['brave the wilds of', 'cut through', 'track your quarry into', 'risk the untamed'],
    dungeon: ['descend into', 'search the depths of', 'dare the dark of', 'plumb the ruins of'],
    road: ['take the long road past', 'follow the open trail by', 'travel the byways near', 'press toward']
  };
  function forkName(state, kind) {
    const rng = state.rng, w = state.world;
    if (kind === 'town') return rng.pick(w.places).name;
    if (kind === 'dungeon') return rng.pick(w.dungeons);
    return rng.pick(w.wilds);
  }
  function buildFork(state) {
    const rng = state.rng;
    const kinds = rng.shuffle(['town', 'wild', 'dungeon', 'road']).slice(0, 3);
    state.story.fork = kinds.map((k) => ({ kind: k, name: forkName(state, k), teaser: rng.pick(FORK_TEASER[k]) }));
  }
  function newCtxFromFork(state, o) {
    const rng = state.rng, w = state.world;
    return {
      place: o.kind === 'town' ? o.name : rng.pick(w.places).name,
      wilds: (o.kind === 'wild' || o.kind === 'road') ? o.name : rng.pick(w.wilds),
      dungeon: o.kind === 'dungeon' ? o.name : rng.pick(w.dungeons),
      npc: Gen.npc(rng),
      monster: Gen.monster(rng, state.hero.level, { tags: w.biome.monsterTags })
    };
  }
  function pickSceneByKind(state, kind) {
    const allow = KIND_POOL[kind] || null, recent = state.story.recent || [];
    let pool = DATA_STORY.scenes.filter((s) => (!allow || allow.indexOf(s.kind) >= 0) && recent.indexOf(s.id) < 0);
    if (pool.length < 2) pool = DATA_STORY.scenes.filter((s) => !allow || allow.indexOf(s.kind) >= 0);
    if (!pool.length) pool = DATA_STORY.scenes;
    const id = state.rng.weighted(pool.map((s) => ({ item: s.id, weight: s.weight || 5 })));
    state.story.recent = [id].concat(recent).slice(0, 5);
    return id;
  }
  function travelHeal(state) {
    const hero = state.hero, eff = E.effective(hero);
    if (hero.hp < eff.maxHp) hero.hp = Math.min(eff.maxHp, hero.hp + state.rng.rollNotation('1d8') + hero.level + 2);
    hero.mana = hero.maxMana;
  }
  function enterFork(state) {
    const st = state.story, act = DATA_STORY.acts[st.actIdx];
    if (st.sceneInAct >= act.scenes) { st.phase = 'act_outro'; return; }
    buildFork(state); st.phase = 'fork';
  }
  function setupNextScene(state) {
    const st = state.story, act = DATA_STORY.acts[st.actIdx];
    if (st.sceneInAct >= act.scenes) { st.phase = 'act_outro'; return; }
    const hero = state.hero, eff = E.effective(hero);
    if (hero.hp < eff.maxHp) hero.hp = Math.min(eff.maxHp, hero.hp + state.rng.rollNotation('1d8') + hero.level + 2);
    hero.mana = hero.maxMana;
    st.ctx = newCtx(state);
    st.sceneId = pickScene(state);
    st.phase = 'scene';
  }

  function advanceNarration(state, token) {
    const st = state.story, act = DATA_STORY.acts[st.actIdx];
    if (token === 'after_intro') {
      const beats = act.id === 1 ? DATA_STORY.beats.hook : act.id === 2 ? DATA_STORY.beats.twist : DATA_STORY.beats.crisis;
      st.beatText = fill(state.rng.pick(beats), state, newCtx(state)); st.phase = 'beat'; return;
    }
    if (token === 'after_beat') { enterFork(state); return; }
    if (token === 'after_result') { st.sceneInAct += 1; enterFork(state); return; }
    if (token === 'after_outro') {
      if (isLastAct(st)) { E.rest(state.hero); st.phase = 'finale'; return; }
      st.actIdx += 1; st.sceneInAct = 0; st.phase = 'act_intro'; return;
    }
  }

  /* ---------- choose ---------- */
  E.storyChoose = function (state, idx) {
    const st = state.story, page = E.storyPage(state), choice = page.choices[idx];
    if (!choice) return { page: page };
    if (choice.restart) return { restart: true };
    if (choice.token) { advanceNarration(state, choice.token); return { page: E.storyPage(state) }; }
    if (st.phase === 'fork') {
      const o = (st.fork || [])[idx]; if (!o) return { page: E.storyPage(state) };
      travelHeal(state);
      st.ctx = newCtxFromFork(state, o);
      st.sceneId = pickSceneByKind(state, o.kind);
      st.route = (st.route || []).concat([{ kind: o.kind, name: o.name }]);
      st.fork = null; st.phase = 'scene';
      return { page: E.storyPage(state) };
    }
    if (st.phase === 'finale' && choice.finale) {
      const v = state.world.villain;
      const boss = Gen.monster(state.rng, state.hero.level + 3, { boss: true, id: v.bossId });
      boss.name = v.name; boss.desc = v.kind + ', ' + v.title;
      E.beginCombat(state, boss);
      state.combat.log.push('This is the end of the road. There is no fleeing now.');
      st.afterCombat = { finale: true };
      return { combat: true };
    }
    const sc = DATA_STORY.scenes.find((s) => s.id === st.sceneId);
    const ch = visibleChoices(state, sc)[idx];
    return resolveSceneChoice(state, ch);
  };

  function resolveSceneChoice(state, ch) {
    const st = state.story, rng = state.rng;
    let branch = ch, checkLine = null;
    if (ch.check) {
      const roll = rng.d20(), mod = E.skillMod(state.hero, ch.check.skill), total = roll + mod;
      const crit = roll === 20, fumble = roll === 1, ok = crit || (!fumble && total >= ch.check.dc);
      checkLine = state.hero.name + ' attempts ' + ch.check.skill + ': d20 (' + roll + ') + ' + mod + ' = ' + total + ' vs DC ' + ch.check.dc + ' — ' + (ok ? 'success' : 'failure') + (crit ? ' (critical!)' : fumble ? ' (fumble!)' : '') + '.';
      branch = ok ? (ch.success || {}) : (ch.fail || {});
    }
    if (branch.fight || branch.fightAdvantage || ch.fight) {
      const enemy = st.ctx.monster || Gen.monster(rng, state.hero.level, {});
      E.beginCombat(state, enemy);
      if (branch.fightAdvantage) { state.combat.buffs.push({ atk: 2, def: 2, turns: 3 }); state.combat.log.push('You seized the advantage!'); }
      st.afterCombat = { effects: branch.effects || (ch.win && ch.win.effects) || {}, winText: (ch.win && ch.win.text) || branch.text };
      if (checkLine) state.combat.log.unshift(fill(checkLine, state));
      return { combat: true };
    }
    const notes = E.applyEffects(state, branch.effects || {}, rng);
    st.result = { title: 'Outcome', text: fill(branch.text || 'You press on.', state), notes: (checkLine ? [fill(checkLine, state)] : []).concat(notes) };
    st.phase = 'result';
    return { page: E.storyPage(state), openTown: !!branch.town };
  }

  /* ---------- after combat ---------- */
  E.storyAfterCombat = function (state, result) {
    const st = state.story, ac = st.afterCombat || {};
    st.afterCombat = null;
    if (ac.finale) {
      st.phase = 'end'; st.outcome = (result === 'victory') ? 'victory' : 'defeat';
      if (result === 'victory') state.won = true; else state.lost = true;
      return E.storyPage(state);
    }
    if (result === 'defeat') { st.phase = 'end'; st.outcome = 'defeat'; state.lost = true; return E.storyPage(state); }
    const notes = [];
    if (result === 'victory') {
      notes.push.apply(notes, E.applyEffects(state, ac.effects || {}, state.rng));
      st.result = { title: 'After the Fight', text: fill(ac.winText || 'The way is clear.', state), notes: notes };
    } else {
      st.result = { title: 'Escaped', text: fill('You break away into the {wilds} and live to fight another day.', state), notes: notes };
    }
    st.phase = 'result';
    return E.storyPage(state);
  };

  /* ---------- journey progress (for the map) ---------- */
  E.journeyProgress = function (state) {
    const st = state.story; if (!st) return { frac: 0, act: 1, acts: DATA_STORY.acts.length, label: '', route: [], fork: null };
    const acts = DATA_STORY.acts;
    const route = st.route || [], curFork = st.phase === 'fork' ? st.fork : null;
    if (st.phase === 'finale' || st.phase === 'end') return { frac: 1, act: acts.length, acts: acts.length, label: st.phase === 'end' ? 'Journey’s End' : 'The Final Hour', route: route, fork: null };
    const act = acts[st.actIdx] || acts[0];
    const within = Math.min(1, st.sceneInAct / Math.max(1, act.scenes));
    const frac = Math.min(0.97, (st.actIdx + within) / acts.length);
    return { frac: frac, act: act.id, acts: acts.length, label: 'Act ' + act.id + ' · ' + act.name, route: route, fork: curFork };
  };

  /* ---------- effects ---------- */
  E.applyEffects = function (state, eff, rng) {
    const hero = state.hero, notes = [];
    if (eff.xp) { const ups = E.gainXp(hero, eff.xp); notes.push('+' + eff.xp + ' XP.'); if (ups.length) notes.push('★ Level up! You are now level ' + hero.level + '.'); }
    if (eff.gold) { hero.gold = Math.max(0, hero.gold + eff.gold); notes.push((eff.gold > 0 ? '+' : '') + eff.gold + ' gold.'); }
    if (eff.heal === 'full') { E.rest(hero); notes.push('You are fully restored.'); }
    else if (eff.heal) { const h = rng.rollNotation(eff.heal); const m = E.effective(hero).maxHp; hero.hp = Math.min(m, hero.hp + h); notes.push('+' + h + ' HP.'); }
    if (eff.damage) { hero.hp = Math.max(1, hero.hp - eff.damage); notes.push('-' + eff.damage + ' HP.'); }
    if (eff.item) { const it = Gen.item(rng, hero.level, { classId: hero.classId, quality: eff.item === 'good' ? 'good' : 'normal' }); hero.inventory.push(it); notes.push('Found: ' + it.name + ' (' + it.rarityName + ').'); }
    if (eff.clue) { hero.clues += 1; notes.push('You uncovered a clue. (' + hero.clues + ')'); }
    if (eff.ally) { hero.flags.allies = (hero.flags.allies || 0) + 1; notes.push('You made an ally.'); }
    if (eff.rep) { hero.rep.ally = (hero.rep.ally || 0) + eff.rep; notes.push('Your reputation ' + (eff.rep > 0 ? 'rises' : 'falls') + '.'); }
    if (eff.flag) hero.flags[eff.flag] = true;
    if (eff.rest) { E.rest(hero); notes.push('Rested.'); }
    if (eff.buffNext) hero.flags.blessed = true;
    return notes;
  };
})(window.Engine);
