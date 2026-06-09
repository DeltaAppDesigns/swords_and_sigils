/* build 2026-06-08c */
/* Story engine: drives the 5-act arc, builds scenes from templates + generated
   entities, resolves skill-check choices, and hands fights to the combat system. */
window.Engine = window.Engine || {};
(function (E) {
  /* ---------- slot filling ---------- */
  function fill(text, state, ctx) {
    if (!text) return '';
    const w = state.world, v = w.villain, c = ctx || state.story.ctx || {};
    const map = {
      hero: state.hero.name, realm: w.realm, villain: v.name, villainTitle: v.title, threat: v.threat,
      faction: w.villainFaction.name, ally: w.allyFaction.name,
      place: c.place || w.startPlace, wilds: c.wilds || w.wilds[0], dungeon: c.dungeon || w.finalDungeon,
      npc: c.npc ? c.npc.name : 'a stranger', npcRole: c.npc ? c.npc.role : 'wanderer',
      monster: c.monster ? c.monster.name : 'a beast', item: c.item ? c.item.name : 'a relic'
    };
    let out = text, pass = 0;
    while (/\{(\w+)\}/.test(out) && pass++ < 4) out = out.replace(/\{(\w+)\}/g, (m, k) => (map[k] !== undefined ? map[k] : m));
    return out;
  }
  E.fillText = fill;

  /* ---------- start ---------- */
  E.storyStart = function (state) {
    state.story = { actIdx: 0, sceneInAct: 0, phase: 'act_intro', ctx: {}, sceneId: null, result: null, afterCombat: null, outcome: null, done: false };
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

  /* ---------- build the current page from phase ---------- */
  E.storyPage = function (state) {
    const st = state.story, acts = DATA_STORY.acts, act = acts[st.actIdx];
    if (st.phase === 'act_intro') {
      return narration(state, 'Act ' + act.id + ' · ' + act.name, fill(act.intro, state), 'Continue', 'after_intro');
    }
    if (st.phase === 'beat') {
      const beat = st.beatText;
      return narration(state, '·  ·  ·', beat, 'Go on', 'after_beat');
    }
    if (st.phase === 'scene') {
      const sc = DATA_STORY.scenes.find((s) => s.id === st.sceneId);
      const ctx = st.ctx;
      return {
        kind: 'scene', title: fill(sc.title, state, ctx), body: fill(sc.body, state, ctx),
        choices: sc.choices.map((ch, i) => ({ label: fill(ch.label, state, ctx), idx: i }))
      };
    }
    if (st.phase === 'result') {
      return narration(state, st.result.title || 'Outcome', st.result.text, 'Continue', 'after_result', st.result.notes);
    }
    if (st.phase === 'act_outro') {
      return narration(state, act.name, fill(act.outro, state), 'Onward', 'after_outro');
    }
    if (st.phase === 'finale') {
      const v = state.world.villain;
      return { kind: 'finale', title: 'Act 5 · ' + act.name, body: fill(act.intro, state),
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

  /* ---------- advance through narration phases ---------- */
  function setupNextScene(state) {
    const st = state.story, act = DATA_STORY.acts[st.actIdx];
    if (st.sceneInAct >= act.scenes) { st.phase = 'act_outro'; return; }
    // natural recovery from days on the road (keeps attrition from being lethal)
    const hero = state.hero, eff = E.effective(hero);
    if (hero.hp < eff.maxHp) hero.hp = Math.min(eff.maxHp, hero.hp + state.rng.rollNotation('1d8') + hero.level + 2);
    hero.mana = hero.maxMana; // spell points recharge on the road
    st.ctx = newCtx(state);
    st.sceneId = state.rng.pick(DATA_STORY.scenes).id;
    st.phase = 'scene';
  }

  function advanceNarration(state, token) {
    const st = state.story, act = DATA_STORY.acts[st.actIdx];
    if (token === 'after_intro') {
      if (act.id === 5) { E.rest(state.hero); st.phase = 'finale'; return; } // arrive at the end whole
      // beats at act 1 (hook), 3 (twist), 4 (crisis)
      if (act.id === 1) { st.beatText = fill(state.rng.pick(DATA_STORY.beats.hook), state, newCtx(state)); st.phase = 'beat'; return; }
      if (act.id === 3) { st.beatText = fill(state.rng.pick(DATA_STORY.beats.twist), state, newCtx(state)); st.phase = 'beat'; return; }
      if (act.id === 4) { st.beatText = fill(state.rng.pick(DATA_STORY.beats.crisis), state, newCtx(state)); st.phase = 'beat'; return; }
      setupNextScene(state); return;
    }
    if (token === 'after_beat') { setupNextScene(state); return; }
    if (token === 'after_result') {
      st.sceneInAct += 1;
      setupNextScene(state); return;
    }
    if (token === 'after_outro') {
      st.actIdx += 1; st.sceneInAct = 0; st.phase = 'act_intro'; return;
    }
  }

  /* ---------- choose ---------- */
  E.storyChoose = function (state, idx) {
    const st = state.story;
    const page = E.storyPage(state);
    const choice = page.choices[idx];
    if (!choice) return { page: page };

    if (choice.restart) return { restart: true };
    if (choice.token) { advanceNarration(state, choice.token); return { page: E.storyPage(state) }; }

    if (st.phase === 'finale' && choice.finale) {
      const v = state.world.villain;
      const boss = Gen.monster(state.rng, state.hero.level + 2, { boss: true, id: v.bossId });
      boss.name = v.name; boss.desc = v.kind + ', ' + v.title;
      E.beginCombat(state, boss);
      st.afterCombat = { finale: true };
      return { combat: true };
    }

    // scene choice
    const sc = DATA_STORY.scenes.find((s) => s.id === st.sceneId);
    const ch = sc.choices[idx];
    return resolveSceneChoice(state, ch);
  };

  function resolveSceneChoice(state, ch) {
    const st = state.story, rng = state.rng;
    let branch = ch, checkLine = null;
    if (ch.check) {
      const roll = rng.d20(), mod = E.skillMod(state.hero, ch.check.skill), total = roll + mod;
      const crit = roll === 20, fumble = roll === 1;
      const ok = crit || (!fumble && total >= ch.check.dc);
      checkLine = (state.hero.name + ' attempts ' + ch.check.skill + ': rolled ' + roll + ' + ' + mod + ' = ' + total + ' vs DC ' + ch.check.dc + ' — ' + (ok ? 'success' : 'failure') + (crit ? ' (critical!)' : fumble ? ' (fumble!)' : '') + '.');
      branch = ok ? (ch.success || {}) : (ch.fail || {});
    }
    // fight branch?
    if (branch.fight || branch.fightAdvantage || ch.fight) {
      const enemy = st.ctx.monster || Gen.monster(rng, state.hero.level, {});
      E.beginCombat(state, enemy);
      if (branch.fightAdvantage) { state.combat.buffs.push({ atk: 2, def: 2, turns: 3 }); state.combat.log.push('You seized the advantage!'); }
      st.afterCombat = { effects: branch.effects || ch.win && ch.win.effects || {}, winText: (ch.win && ch.win.text) || branch.text };
      if (checkLine) state.combat.log.unshift(fill(checkLine, state));
      return { combat: true };
    }
    // non-combat outcome
    const notes = E.applyEffects(state, branch.effects || {}, rng);
    st.result = { title: 'Outcome', text: fill(branch.text || 'You press on.', state), notes: (checkLine ? [fill(checkLine, state)] : []).concat(notes) };
    st.phase = 'result';
    if (branch.town) st.result.openTown = true;
    return { page: E.storyPage(state), openTown: !!branch.town };
  }

  /* ---------- after combat ---------- */
  E.storyAfterCombat = function (state, result) {
    const st = state.story, ac = st.afterCombat || {};
    st.afterCombat = null;
    if (ac.finale) {
      if (result === 'victory') { st.phase = 'end'; st.outcome = 'victory'; state.won = true; }
      else { st.phase = 'end'; st.outcome = 'defeat'; state.lost = true; }
      return E.storyPage(state);
    }
    if (result === 'defeat') { st.phase = 'end'; st.outcome = 'defeat'; state.lost = true; return E.storyPage(state); }
    // victory or fled -> resolve the scene and continue
    const notes = [];
    if (result === 'victory') {
      notes.push(...E.applyEffects(state, ac.effects || {}, state.rng));
      st.result = { title: 'After the Fight', text: fill(ac.winText || 'The way is clear.', state), notes };
    } else {
      st.result = { title: 'Escaped', text: 'You live to fight another day.', notes };
    }
    st.phase = 'result';
    return E.storyPage(state);
  };

  /* ---------- effects ---------- */
  E.applyEffects = function (state, eff, rng) {
    const hero = state.hero, notes = [];
    if (eff.xp) { const ups = E.gainXp(hero, eff.xp); notes.push('+' + eff.xp + ' XP.'); if (ups.length) notes.push('★ Level up! You are now level ' + hero.level + '.'); }
    if (eff.gold) { hero.gold = Math.max(0, hero.gold + eff.gold); notes.push((eff.gold > 0 ? '+' : '') + eff.gold + ' gold.'); }
    if (eff.heal === 'full') { E.rest(hero); notes.push('You are fully restored.'); }
    else if (eff.heal) { const h = rng.rollNotation(eff.heal); const m = E.effective(hero).maxHp; hero.hp = Math.min(m, hero.hp + h); notes.push('+' + h + ' HP.'); }
    if (eff.damage) { hero.hp = Math.max(1, hero.hp - eff.damage); notes.push('-' + eff.damage + ' HP.'); }
    if (eff.item) { const it = Gen.item(rng, hero.level, { quality: eff.item === 'good' ? 'good' : 'normal' }); hero.inventory.push(it); notes.push('Found: ' + it.name + ' (' + it.rarityName + ').'); }
    if (eff.clue) { hero.clues += 1; notes.push('You uncovered a clue. (' + hero.clues + ')'); }
    if (eff.ally) { hero.flags.allies = (hero.flags.allies || 0) + 1; notes.push('You made an ally.'); }
    if (eff.rep) { hero.rep.ally = (hero.rep.ally || 0) + eff.rep; notes.push('Reputation ' + (eff.rep > 0 ? 'rises' : 'falls') + '.'); }
    if (eff.flag) hero.flags[eff.flag] = true;
    if (eff.rest) { E.rest(hero); notes.push('Rested.'); }
    if (eff.buffNext) hero.flags.blessed = true;
    return notes;
  };
})(window.Engine);
