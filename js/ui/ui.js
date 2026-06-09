/* build 2026-06-09a */
/* Rendering layer. Pure DOM; interactions delegate to window.App. */
window.UI = (function () {
  const $ = (id) => document.getElementById(id);
  const E = window.Engine;
  const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

  function show(id) { document.querySelectorAll('.screen').forEach((s) => s.classList.toggle('active', s.id === id)); }
  let toastT = null;
  function toast(m) { const t = $('toast'); t.textContent = m; t.classList.remove('hidden'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.add('hidden'), 1700); }

  function titleSigil() { Art.sigil($('title-sigil'), 'title', '#4a2d6e'); $('title-ver').textContent = '· ' + (E.VERSION || 'v1'); }

  /* ---------- creation ---------- */
  function renderCreation(d) {
    const pg = (host, list, key, sub) => {
      $(host).innerHTML = list.map((x) => '<div class="pick' + (d[key] === x.id ? ' sel' : '') + '" onclick="App.pickCreate(\'' + key + '\',\'' + x.id + '\')"><b>' + esc(x.name) + '</b><small>' + esc(sub(x)) + '</small></div>').join('');
    };
    pg('pick-race', DATA_RACES, 'raceId', (x) => x.desc);
    pg('pick-class', DATA_CLASSES, 'classId', (x) => x.desc);
    pg('pick-bg', DATA_BACKGROUNDS, 'bgId', (x) => x.desc);
    $('hero-name').value = d.name || '';
    // sigil + summary
    Art.sigil($('create-sigil'), d.sigilSeed);
    const r = E.raceById(d.raceId), c = E.classById(d.classId), b = E.bgById(d.bgId);
    $('create-desc').innerHTML = '<b>' + esc(r.name) + ' ' + esc(c.name) + '</b><br>' + esc(c.desc) + '<br><span style="color:var(--gold2)">' + esc(b.desc) + '</span>';
    // stats with class assignment preview
    const stats = d.stats;
    $('stat-block').innerHTML = E.STAT_KEYS.map((k) => {
      const v = stats[k] + (r.statMods[k] || 0) + (b.bonus === k ? 1 : 0);
      const mod = E.mod(v);
      return '<div class="stat"><div class="s-name">' + k.toUpperCase() + '</div><div class="s-val">' + v + '</div><div class="s-mod">' + (mod >= 0 ? '+' : '') + mod + '</div></div>';
    }).join('');
  }

  /* ---------- HUD ---------- */
  function renderHUD(state) {
    const hero = state.hero, eff = E.effective(hero);
    Art.sigil($('hud-sigil'), hero.sigilSeed);
    $('hud-name').textContent = hero.name;
    $('hud-sub').textContent = 'Lv ' + hero.level + ' ' + hero.raceName + ' ' + hero.className;
    $('hud-gold').textContent = hero.gold;
    bar('hp-fill', 'hp-text', hero.hp, eff.maxHp);
    bar('mana-fill', 'mana-text', hero.mana, hero.maxMana);
    $('mana-bar').classList.toggle('zero', hero.maxMana <= 0);
  }
  function bar(fillId, textId, cur, max) { const p = max > 0 ? Math.max(0, Math.min(1, cur / max)) : 0; $(fillId).style.width = (p * 100) + '%'; $(textId).textContent = Math.max(0, Math.round(cur)) + '/' + max; }

  function setTab(tab) {
    document.querySelectorAll('#tabs .tab').forEach((t) => t.classList.toggle('active', t.dataset.tab === tab));
    document.querySelectorAll('#screen-play .panel').forEach((p) => p.classList.remove('active'));
    if ($('tab-' + tab)) $('tab-' + tab).classList.add('active');
  }

  /* ---------- story ---------- */
  function renderStory(page) {
    const art = $('scene-art');
    if (page.kind === 'end') { art.innerHTML = ''; }
    else {
      art.innerHTML = '<canvas id="journey-canvas"></canvas>';
      try { Art.journeyMap($('journey-canvas'), Engine.state.world, Engine.journeyProgress(Engine.state)); } catch (e) {}
    }
    $('scene-title').textContent = page.title || '';
    $('scene-body').textContent = page.body || '';
    $('scene-notes').innerHTML = (page.notes || []).map((n) => '<div class="note">' + esc(n) + '</div>').join('');
    $('scene-choices').innerHTML = page.choices.map((ch) => '<button class="choice" onclick="App.choose(' + ch.idx + ')">' + esc(ch.label) + '</button>').join('');
  }

  /* ---------- hero sheet ---------- */
  function renderHero(state) {
    const hero = state.hero, eff = E.effective(hero);
    const kv = (k, v) => '<div class="kv"><span>' + k + '</span><span class="v">' + v + '</span></div>';
    const statCells = E.STAT_KEYS.map((k) => { const v = eff.stats[k], m = E.mod(v); return '<div class="stat"><div class="s-name">' + k.toUpperCase() + '</div><div class="s-val">' + v + '</div><div class="s-mod">' + (m >= 0 ? '+' : '') + m + '</div></div>'; }).join('');
    const spells = (hero.spells || []).map((id) => DATA_SPELLS[id]).filter(Boolean);
    const abil = (hero.abilities || []).map((id) => DATA_ABILITIES[id]).filter(Boolean);
    const sp = hero.skillPoints || 0;
    const skillBtn = '<div class="block" style="text-align:center">' +
      (sp > 0 ? '<div style="color:var(--gold2);font-weight:700;margin-bottom:8px">✦ ' + sp + ' skill point' + (sp > 1 ? 's' : '') + ' to spend!</div>' : '<div style="color:var(--dim);font-size:12px;margin-bottom:8px">No skill points available.</div>') +
      '<button class="btn btn-primary" onclick="App.openSkills()">Talents &amp; Abilities</button></div>';
    $('hero-sheet').innerHTML =
      '<div class="block" style="padding:8px"><canvas id="hero-portrait"></canvas></div>' +
      '<div class="block"><h4>' + esc(hero.name) + '</h4>' +
        kv('Race / Class', hero.raceName + ' ' + hero.className) +
        kv('Background', hero.bgName) +
        kv('Level', hero.level + '  (XP ' + hero.xp + '/' + E.xpForNext(hero.level) + ')') +
        kv('HP', hero.hp + ' / ' + eff.maxHp) + (hero.maxMana > 0 ? kv('Spell Points', hero.mana + ' / ' + hero.maxMana) : '') +
        kv('Defense', eff.defense) + kv('Attack Bonus', '+' + eff.attackBonus) + (hero.maxMana > 0 ? kv('Spell Attack', '+' + eff.spellAtk) : '') +
        kv('Gold', hero.gold) + kv('Clues uncovered', hero.clues || 0) +
      '</div>' +
      skillBtn +
      '<div class="block"><h4>Attributes</h4><div class="statline">' + statCells + '</div></div>' +
      '<div class="block"><h4>Equipped</h4>' +
        ['weapon', 'armor', 'shield'].map((s) => kv(s[0].toUpperCase() + s.slice(1), hero.equipment[s] ? hero.equipment[s].name : '—')).join('') +
      '</div>' +
      (abil.length ? '<div class="block"><h4>Abilities</h4>' + abil.map((a) => '<div class="kv"><span><b>' + esc(a.name) + '</b><br><small style="color:var(--dim)">' + esc(a.desc) + '</small></span></div>').join('') + '</div>' : '') +
      (spells.length ? '<div class="block"><h4>Spells</h4>' + spells.map((s) => '<div class="kv"><span><b>' + esc(s.name) + '</b> <small style="color:var(--dim)">(' + s.cost + ' SP)</small><br><small style="color:var(--dim)">' + esc(s.desc) + '</small></span></div>').join('') + '</div>' : '');
    try { Art.portrait($('hero-portrait'), hero); } catch (e) {}
  }

  /* ---------- talents / skills overlay ---------- */
  function renderSkills(state) {
    const hero = state.hero, talents = E.talentsFor(hero);
    $('skills-title').textContent = hero.className + ' Talents — ✦ ' + (hero.skillPoints || 0) + ' points';
    if (!talents.length) { $('skills-body').innerHTML = '<div class="block">No talents available for this class.</div>'; return; }
    $('skills-body').innerHTML = talents.map((t) => {
      const st = E.talentState(hero, t);
      let action;
      if (st.unlocked) action = '<span class="equipped-tag">✓ Learned</span>';
      else if (!st.levelOk) action = '<button class="btn btn-sm" disabled>🔒 Lv ' + t.reqLevel + '</button>';
      else if (!st.prereqOk) action = '<button class="btn btn-sm" disabled>🔒 Needs prior</button>';
      else action = '<button class="btn btn-sm btn-primary" ' + (st.affordable ? '' : 'disabled') + ' onclick="App.unlockTalent(\'' + t.id + '\')">Learn · ✦' + t.cost + '</button>';
      return '<div class="item"><div class="item-mid"><div class="item-name" style="color:' + (st.unlocked ? 'var(--good)' : 'var(--gold2)') + '">' + esc(t.name) + '</div>' +
        '<div class="item-sub">' + esc(t.desc) + '</div></div><div class="item-actions">' + action + '</div></div>';
    }).join('');
  }

  /* ---------- bag ---------- */
  function itemRow(it, ctx) {
    const eq = ctx.hero.equipment[it.slot] === it;
    const sub = it.kind === 'weapon' ? ('Weapon · ' + it.dmg + (it.effects && it.effects.dmgBonus ? '+' + it.effects.dmgBonus : '') + ' · ' + it.rarityName)
      : (it.kind === 'armor' || it.kind === 'shield') ? ((it.kind === 'shield' ? 'Shield' : 'Armor') + ' · +' + it.def + ' DEF · ' + it.rarityName)
      : (it.use ? 'Consumable' : (it.rarityName || ''));
    const fx = it.effects ? Object.keys(it.effects).filter((k) => ['atk', 'def', 'hp', 'lifesteal', 'critRange'].indexOf(k) >= 0).map((k) => k + '+' + it.effects[k]).join(' ') : '';
    let acts = '';
    if (it.slot === 'weapon' || it.slot === 'armor' || it.slot === 'shield') acts = eq ? '<span class="equipped-tag">Equipped</span>' : '<button class="btn btn-sm" onclick="App.equip(' + it.uid + ')">Equip</button>';
    else if (it.use && it.use.heal) acts = '<button class="btn btn-sm" onclick="App.useOut(' + it.uid + ')">Use</button>';
    if (!eq) acts += '<button class="btn btn-sm btn-ghost" onclick="App.sell(' + it.uid + ')">Sell</button>';
    return '<div class="item"><canvas width="44" height="44" id="ic-' + it.uid + '"></canvas><div class="item-mid">' +
      '<div class="item-name" style="color:' + (it.rarityColor || '#ece0c8') + '">' + esc(it.name) + (it.curse ? ' <span style="color:var(--bad)">⚠</span>' : '') + '</div>' +
      '<div class="item-sub">' + esc(sub) + (fx ? ' · ' + esc(fx) : '') + '</div>' +
      (it.lore ? '<div class="item-lore">' + esc(it.lore) + '</div>' : '') +
      '</div><div class="item-actions">' + acts + '</div></div>';
  }
  function renderBag(state) {
    const hero = state.hero, inv = hero.inventory;
    if (!inv.length) { $('bag').innerHTML = '<div class="block">Your pack is empty.</div>'; return; }
    $('bag').innerHTML = '<div class="block" style="padding:10px 14px"><b>Gold:</b> ' + hero.gold + ' · ' + inv.length + ' items</div>' + inv.map((it) => itemRow(it, { hero })).join('');
    inv.forEach((it) => { const c = $('ic-' + it.uid); if (c) Art.itemIcon(c, it); });
  }

  /* ---------- journal ---------- */
  function renderJournal(state) {
    const w = state.world, v = w.villain;
    const kv = (k, val) => '<div class="kv"><span>' + k + '</span><span class="v">' + esc(val) + '</span></div>';
    $('journal').innerHTML =
      '<div class="block" style="padding:8px"><canvas id="journal-map"></canvas></div>' +
      '<div class="block"><h4>The Saga</h4>' +
        '<div class="scene-body" style="font-size:14px">You walk the roads of <b>' + esc(w.realm) + '</b>, a land of ' + esc(w.biome.name) + ', ' + esc(w.biome.mood) + '. The shadow over it all is <b style="color:var(--bad)">' + esc(v.name) + ', ' + esc(v.title) + '</b> — and ' + esc(E.fillText(v.threat, state)) + '.</div></div>' +
      '<div class="block"><h4>Settlements</h4>' + w.places.map((p) => kv(p.name, p.size)).join('') + '</div>' +
      '<div class="block"><h4>Wild Places</h4>' + w.wilds.map((x) => '<div class="tag" style="margin:3px 4px 3px 0;display:inline-block">' + esc(x) + '</div>').join('') +
        '<div style="margin-top:8px"></div>' + w.dungeons.map((x) => '<div class="tag" style="margin:3px 4px 3px 0;display:inline-block">' + esc(x) + '</div>').join('') + '</div>' +
      '<div class="block"><h4>Factions</h4>' + kv(w.allyFaction.name, w.allyFaction.goal) + kv(w.villainFaction.name, w.villainFaction.goal) + '</div>' +
      '<div class="block" style="text-align:center;color:var(--dim);font-size:12px">Seed: <b>' + esc(String(w.seed)) + '</b></div>';
    try { Art.journeyMap($('journal-map'), w, E.journeyProgress(state), 160); } catch (e) {}
  }

  /* ---------- combat ---------- */
  function renderCombat(state) {
    const c = state.combat, hero = state.hero, eff = E.effective(hero), en = c.enemy;
    Art.sigil($('enemy-sigil'), 'foe:' + en.name + en.maxHp, en.boss ? '#5a2d6e' : '#4a2d6e');
    $('enemy-name').textContent = en.name;
    $('enemy-desc').textContent = en.desc;
    $('enemy-hp').style.width = Math.max(0, Math.min(100, (en.hp / en.maxHp) * 100)) + '%';
    bar('c-hp-fill', 'c-hp-text', hero.hp, eff.maxHp);
    bar('c-mana-fill', 'c-mana-text', hero.mana, hero.maxMana);
    $('c-mana-bar').classList.toggle('zero', hero.maxMana <= 0);
    const log = c.log.slice(-12);
    $('combat-log').innerHTML = log.map((l, i) => '<div class="log-line' + (i === log.length - 1 ? ' hot' : '') + '">' + esc(l) + '</div>').join('');
    $('combat-log').scrollTop = 1e6;
    renderCombatActions(state, null);
  }
  function renderCombatActions(state, sub) {
    const hero = state.hero;
    if (sub === 'spell' || sub === 'item' || sub === 'ability') {
      const menu = $('combat-submenu'); menu.classList.remove('hidden');
      let html = '';
      if (sub === 'spell') html = (hero.spells || []).map((id) => { const s = DATA_SPELLS[id]; return '<button class="cm-item" onclick="App.combat(\'spell\',\'' + id + '\')"><b>' + esc(s.name) + '</b> (' + s.cost + ' SP)<small>' + esc(s.desc) + '</small></button>'; }).join('');
      if (sub === 'ability') html = (hero.abilities || []).filter((id) => DATA_ABILITIES[id].active).map((id) => { const a = DATA_ABILITIES[id]; const cd = hero.cooldowns[id] || 0; return '<button class="cm-item" ' + (cd > 0 ? 'disabled' : '') + ' onclick="App.combat(\'ability\',\'' + id + '\')"><b>' + esc(a.name) + '</b>' + (cd > 0 ? ' (CD ' + cd + ')' : '') + '<small>' + esc(a.desc) + '</small></button>'; }).join('');
      if (sub === 'item') { const cons = hero.inventory.filter((x) => x.use); html = cons.length ? cons.map((it) => '<button class="cm-item" onclick="App.combat(\'item\',' + it.uid + ')"><b>' + esc(it.name) + '</b><small>' + esc(it.desc) + '</small></button>').join('') : '<div class="cm-item">No usable items.</div>'; }
      menu.innerHTML = html + '<button class="cm-item" style="text-align:center" onclick="App.combatMenu(null)">↩ Back</button>';
      $('combat-actions').innerHTML = '';
      return;
    }
    $('combat-submenu').classList.add('hidden');
    const acts = [['attack', '⚔ Attack']];
    if ((hero.spells || []).length) acts.push(['_spell', '✶ Spell']);
    if ((hero.abilities || []).filter((id) => DATA_ABILITIES[id].active).length) acts.push(['_ability', '★ Skill']);
    acts.push(['_item', '🧪 Item'], ['defend', '🛡 Defend'], ['flee', '🏃 Flee']);
    $('combat-actions').innerHTML = acts.map((a) => '<button class="btn" onclick="' + (a[0][0] === '_' ? 'App.combatMenu(\'' + a[0].slice(1) + '\')' : 'App.combat(\'' + a[0] + '\')') + '">' + a[1] + '</button>').join('');
  }

  /* ---------- end ---------- */
  function renderEnd(page, state) {
    show('screen-end');
    const win = page.outcome === 'victory';
    $('end-title').textContent = win ? '⚔ ' + page.title + ' ⚔' : page.title;
    $('end-title').className = 'end-title ' + (win ? 'win' : 'lose');
    $('end-body').textContent = page.body;
    const h = state.hero;
    $('end-stats').innerHTML = h.name + ' · Level ' + h.level + ' ' + h.raceName + ' ' + h.className + '<br>Gold ' + h.gold + ' · ' + h.inventory.length + ' items · Seed ' + esc(String(state.world.seed));
  }

  /* ---------- town ---------- */
  function renderTown(state) {
    const shop = state.shop, hero = state.hero;
    $('town-title').textContent = 'Market of ' + (shop.place || '');
    let html = '<div class="block" style="padding:10px 14px"><b>Your gold:</b> ' + hero.gold + ' &nbsp; <button class="btn btn-sm" onclick="App.townRest()">Rest (heal)</button></div>';
    html += '<h4 style="color:var(--gold2);font-family:var(--serif)">For Sale</h4>';
    html += shop.items.length ? shop.items.map((it) => '<div class="item"><canvas width="44" height="44" id="sh-' + it.uid + '"></canvas><div class="item-mid"><div class="item-name" style="color:' + (it.rarityColor || '#ece0c8') + '">' + esc(it.name) + '</div><div class="item-sub">' + (it.kind === 'weapon' ? it.dmg : it.kind ? '+' + (it.def || 0) + ' DEF' : '') + ' · ' + (it.rarityName || '') + '</div>' + (it.lore ? '<div class="item-lore">' + esc(it.lore) + '</div>' : '') + '</div><div class="item-actions"><button class="btn btn-sm" onclick="App.buy(' + it.uid + ')">Buy ' + it.value + '🪙</button></div></div>').join('') : '<div class="block">Sold out.</div>';
    html += '<h4 style="color:var(--gold2);font-family:var(--serif);margin-top:14px">Sell from your pack</h4>';
    const sellable = hero.inventory.filter((x) => hero.equipment[x.slot] !== x);
    html += sellable.length ? sellable.map((it) => '<div class="item"><canvas width="44" height="44" id="sl-' + it.uid + '"></canvas><div class="item-mid"><div class="item-name">' + esc(it.name) + '</div><div class="item-sub">' + (it.rarityName || '') + '</div></div><div class="item-actions"><button class="btn btn-sm btn-ghost" onclick="App.sell(' + it.uid + ')">Sell ' + Math.max(1, Math.floor((it.value || 5) / 2)) + '🪙</button></div></div>').join('') : '<div class="block">Nothing to sell.</div>';
    $('town-body').innerHTML = html;
    shop.items.forEach((it) => { const c = $('sh-' + it.uid); if (c) Art.itemIcon(c, it); });
    sellable.forEach((it) => { const c = $('sl-' + it.uid); if (c) Art.itemIcon(c, it); });
  }

  return { show, toast, titleSigil, renderCreation, renderHUD, setTab, renderStory, renderHero, renderBag, renderJournal, renderCombat, renderCombatActions, renderEnd, renderTown, renderSkills };
})();
