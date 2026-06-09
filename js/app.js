/* build 2026-06-09c */
/* Controller: screen routing, creation, story/combat/town flow, save/load, SW. */
window.App = (function () {
  const $ = (id) => document.getElementById(id);
  const E = window.Engine;
  let state = null, page = null, draft = null, tab = 'story';

  /* ---------- boot ---------- */
  function init() {
    UI.titleSigil();
    if (E.Save.has()) $('btn-continue').classList.remove('hidden');
    $('btn-continue').addEventListener('click', continueGame);
    $('btn-new').addEventListener('click', () => beginCreation(window.randomSeedString()));
    $('btn-seed').addEventListener('click', () => { const s = window.prompt('Enter a seed (any word or phrase):'); if (s) beginCreation(s.trim()); });
    $('btn-import').addEventListener('click', importSave);
    $('btn-back-title').addEventListener('click', () => UI.show('screen-title'));
    $('btn-roll-name').addEventListener('click', rollName);
    $('btn-reroll').addEventListener('click', reroll);
    $('btn-begin').addEventListener('click', begin);
    $('hero-name').addEventListener('input', (e) => { if (draft) draft.name = e.target.value; });
    document.querySelectorAll('#tabs .tab').forEach((t) => t.addEventListener('click', () => setTab(t.dataset.tab)));
    $('btn-end-new').addEventListener('click', () => { E.Save.clear(); UI.show('screen-title'); $('btn-continue').classList.add('hidden'); });
    // menu
    $('m-save').addEventListener('click', () => { E.Save.save(state); $('m-status').textContent = 'Saga saved.'; });
    $('m-export').addEventListener('click', () => { const c = E.Save.exportStr(state); if (navigator.clipboard) navigator.clipboard.writeText(c).catch(() => {}); window.prompt('Save code (copied):', c); });
    $('m-seed').addEventListener('click', () => { $('m-status').textContent = 'Seed: ' + state.world.seed; });
    $('m-abandon').addEventListener('click', () => { if (window.confirm('Abandon this saga?')) { E.Save.clear(); $('overlay-menu').classList.add('hidden'); UI.show('screen-title'); $('btn-continue').classList.add('hidden'); } });
    $('m-close').addEventListener('click', () => $('overlay-menu').classList.add('hidden'));
    $('town-close').addEventListener('click', () => { $('overlay-town').classList.add('hidden'); render(); });
    $('skills-close').addEventListener('click', () => { $('overlay-skills').classList.add('hidden'); if (tab === 'hero') UI.renderHero(state); });
    window.addEventListener('resize', onResize); window.addEventListener('orientationchange', onResize);
    if (window.Art && Art.setRedraw) Art.setRedraw(onResize);
    if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('./service-worker.js').catch(() => {}));
  }

  /* ---------- creation ---------- */
  function beginCreation(seed) {
    draft = { seed: seed, raceId: 'human', classId: 'warrior', bgId: 'soldier', name: '', array: E.rollStatArray(), sigilSeed: Math.floor(Math.random() * 1e9) };
    recomputeStats(); rollName();
    UI.show('screen-create'); UI.renderCreation(draft);
  }
  function recomputeStats() { const s = {}; const o = E.assignByClass(draft.array, draft.classId); E.STAT_KEYS.forEach((k) => s[k] = o[k]); draft.stats = s; }
  function pickCreate(key, id) { draft[key] = id; if (key === 'classId') recomputeStats(); if (key === 'raceId') rollName(); UI.renderCreation(draft); }
  function rollName() { const r = E.raceById(draft.raceId); draft.name = Gen.fullName(RNG(Math.floor(Math.random() * 1e9)), r.nameStyle, { surname: Math.random() < 0.5 }); UI.renderCreation(draft); }
  function reroll() { draft.array = E.rollStatArray(); draft.sigilSeed = Math.floor(Math.random() * 1e9); recomputeStats(); UI.renderCreation(draft); }
  function begin() {
    if (!draft.name || !draft.name.trim()) { UI.toast('Name your hero first.'); return; }
    state = E.newGame({ name: draft.name.trim(), raceId: draft.raceId, classId: draft.classId, bgId: draft.bgId, stats: draft.stats }, draft.seed);
    state.hero.sigilSeed = draft.sigilSeed;
    page = E.storyPage(state);
    E.Save.save(state);
    goPlay();
  }

  /* ---------- resume ---------- */
  function continueGame() {
    const s = E.Save.load(); if (!s) { beginCreation(window.randomSeedString()); return; }
    state = s; window.Engine.state = state; page = E.storyPage(state);
    if (state.combat && !state.combat.over) { UI.show('screen-combat'); UI.renderCombat(state); return; }
    if (page.kind === 'end') { UI.renderEnd(page, state); return; }
    goPlay();
  }
  function importSave() {
    const c = window.prompt('Paste a save code:'); if (!c) return;
    const s = E.Save.importStr(c); if (!s || !s.hero) { UI.toast('That code could not be read.'); return; }
    state = s; E.Save.save(state); page = E.storyPage(state); $('btn-continue').classList.remove('hidden');
    if (state.combat && !state.combat.over) { UI.show('screen-combat'); UI.renderCombat(state); return; }
    goPlay();
  }

  /* ---------- play ---------- */
  function goPlay() { UI.show('screen-play'); tab = 'story'; UI.setTab('story'); render(); }
  function render() { if (!state) return; window.Engine.state = state; UI.renderHUD(state); renderTab(); }
  let rzT = null;
  function onResize() {
    clearTimeout(rzT);
    rzT = setTimeout(function () {
      if (!state) return;
      if ($('screen-combat').classList.contains('active')) UI.renderCombat(state);
      else if ($('screen-play').classList.contains('active')) render();
    }, 150);
  }
  function renderTab() {
    if (tab === 'story') UI.renderStory(page);
    else if (tab === 'hero') UI.renderHero(state);
    else if (tab === 'bag') UI.renderBag(state);
    else if (tab === 'journal') UI.renderJournal(state);
  }
  function setTab(t) { if (t === 'menu') { $('m-status').textContent = ''; $('overlay-menu').classList.remove('hidden'); return; } tab = t; UI.setTab(t); renderTab(); }

  function choose(idx) {
    const res = E.storyChoose(state, idx);
    if (res.restart) { E.Save.clear(); UI.show('screen-title'); $('btn-continue').classList.add('hidden'); return; }
    if (res.combat) { E.Save.save(state); UI.show('screen-combat'); UI.renderCombat(state); return; }
    page = res.page; E.Save.save(state);
    if (page.kind === 'end') { UI.renderEnd(page, state); return; }
    render();
    if (res.openTown) openTown();
  }

  /* ---------- combat ---------- */
  function combatMenu(sub) { UI.renderCombatActions(state, sub); }
  function combat(type, arg) {
    const action = { type: type };
    if (type === 'spell' || type === 'ability') action.id = arg;
    if (type === 'item') action.uid = arg;
    E.combatAction(state, action);
    if (state.combat.over) return finishCombat();
    UI.renderCombat(state); E.Save.save(state);
  }
  function finishCombat() {
    const c = state.combat, result = c.result;
    UI.renderCombat(state);
    setTimeout(() => {
      const after = E.storyAfterCombat(state, result);
      page = after; state.combat = null; E.Save.save(state);
      if (page.kind === 'end') { UI.renderEnd(page, state); return; }
      goPlay();
    }, result === 'victory' ? 850 : 1100);
  }

  /* ---------- inventory / town ---------- */
  function equip(uid) { const it = state.hero.inventory.find((x) => x.uid === uid); if (it && E.equip(state.hero, it)) { UI.toast('Equipped ' + it.name); } else UI.toast('Cannot equip.'); render(); E.Save.save(state); }
  function useOut(uid) {
    const hero = state.hero, it = hero.inventory.find((x) => x.uid === uid); if (!it || !it.use || !it.use.heal) return;
    const eff = E.effective(hero), h = state.rng.rollNotation(it.use.heal); hero.hp = Math.min(eff.maxHp, hero.hp + h);
    hero.inventory.splice(hero.inventory.indexOf(it), 1); UI.toast('+' + h + ' HP'); render(); E.Save.save(state);
  }
  function sell(uid) { UI.toast(E.shopSell(state, uid)); if (!$('overlay-town').classList.contains('hidden')) UI.renderTown(state); else render(); E.Save.save(state); }
  function openTown() { E.openShop(state, state.story && state.story.ctx && state.story.ctx.place); $('overlay-town').classList.remove('hidden'); UI.renderTown(state); }
  function buy(uid) { UI.toast(E.shopBuy(state, uid)); UI.renderTown(state); UI.renderHUD(state); E.Save.save(state); }
  function townRest() { E.rest(state.hero); UI.toast('You rest and recover.'); UI.renderTown(state); UI.renderHUD(state); E.Save.save(state); }

  /* ---------- talents ---------- */
  function openSkills() { UI.renderSkills(state); $('overlay-skills').classList.remove('hidden'); }
  function unlockTalent(id) {
    const r = E.unlockTalent(state.hero, id);
    UI.toast(r.ok ? ('Learned ' + r.name + '!') : r.msg);
    UI.renderSkills(state); UI.renderHUD(state);
    if (tab === 'hero') UI.renderHero(state);
    E.Save.save(state);
  }

  document.addEventListener('DOMContentLoaded', init);
  return { init, pickCreate, choose, combat, combatMenu, setTab, equip, useOut, sell, buy, townRest, openTown, openSkills, unlockTalent };
})();
