/* build 2026-06-09d */
/* Game state, new-game setup, town shop, and save/load (with resumable RNG). */
window.Engine = window.Engine || {};
(function (E) {
  E.VERSION = 'v2.4';

  E.newGame = function (heroDraft, seed) {
    const hero = E.createHero(heroDraft);
    const world = Gen.world(seed);
    const state = {
      version: E.VERSION, seed: seed, hero: hero, world: world,
      rng: RNG('play:' + seed), log: [], combat: null, shop: null, won: false, lost: false
    };
    E.storyStart(state);
    return state;
  };

  /* ---------- town shop ---------- */
  E.openShop = function (state, placeName) {
    const rng = state.rng, items = [];
    const n = rng.int(4, 6);
    for (let i = 0; i < n; i++) {
      const kind = rng.weighted([['weapon', 3], ['armor', 2], ['consumable', 3]]);
      items.push(Gen.item(rng, state.hero.level, { kind: kind, classId: state.hero.classId, quality: rng.chance(0.3) ? 'good' : 'normal' }));
    }
    state.shop = { place: placeName || (state.world.places[0] && state.world.places[0].name) || 'the market', items: items };
    return state.shop;
  };
  E.shopBuy = function (state, uid) {
    if (!state.shop) return 'No shop open.';
    const it = state.shop.items.find((x) => x.uid === uid); if (!it) return 'Gone.';
    if (state.hero.gold < it.value) return 'Not enough gold.';
    state.hero.gold -= it.value; state.hero.inventory.push(it);
    state.shop.items = state.shop.items.filter((x) => x.uid !== uid);
    return 'Bought ' + it.name + '.';
  };
  E.shopSell = function (state, uid) {
    const inv = state.hero.inventory, i = inv.findIndex((x) => x.uid === uid); if (i < 0) return 'Not found.';
    const it = inv[i];
    if (['weapon', 'armor', 'shield'].indexOf(it.slot) >= 0 && state.hero.equipment[it.slot] === it) return 'Unequip it first.';
    const price = Math.max(1, Math.floor((it.value || 5) / 2));
    state.hero.gold += price; inv.splice(i, 1);
    return 'Sold ' + it.name + ' for ' + price + ' gold.';
  };

  /* ---------- save / load (RNG is rebuilt from seed + saved state) ---------- */
  const KEY = 'sns_save_v1';
  function serialize(state) {
    const copy = {};
    for (const k in state) { if (k === 'rng') continue; copy[k] = state[k]; }
    copy.rngState = state.rng.getState();
    return JSON.stringify(copy);
  }
  function relinkEquipment(hero) {
    if (!hero || !hero.equipment) return;
    const inv = hero.inventory || (hero.inventory = []);
    ['weapon', 'armor', 'shield'].forEach((slot) => {
      const eq = hero.equipment[slot];
      if (!eq) return;
      let match = inv.find((x) => x && x.uid === eq.uid);
      if (!match) { inv.push(eq); match = eq; }
      hero.equipment[slot] = match;
    });
  }
  function deserialize(json) {
    const data = JSON.parse(json);
    data.rng = RNG('play:' + data.seed);
    if (typeof data.rngState === 'number') data.rng.setState(data.rngState);
    delete data.rngState;
    if (data.hero) relinkEquipment(data.hero);
    return data;
  }

  E.Save = {
    save: (state) => { try { localStorage.setItem(KEY, serialize(state)); return true; } catch (e) { return false; } },
    load: () => { try { const r = localStorage.getItem(KEY); return r ? deserialize(r) : null; } catch (e) { return null; } },
    has: () => { try { return !!localStorage.getItem(KEY); } catch (e) { return false; } },
    clear: () => { try { localStorage.removeItem(KEY); } catch (e) {} },
    exportStr: (state) => { try { return btoa(unescape(encodeURIComponent(serialize(state)))); } catch (e) { return serialize(state); } },
    importStr: (str) => { try { return deserialize(decodeURIComponent(escape(atob(str.trim())))); } catch (e) { try { return deserialize(str); } catch (e2) { return null; } } }
  };
})(window.Engine);
