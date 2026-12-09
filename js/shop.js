// Shop (rule 10): currency buys three kinds of thing at growing
// prices, and never runs out of things to buy. What changes play
// (upgrades, keep) and what changes looks (skins) sit apart.
var TD = window.TD || (window.TD = {});

TD.upgradeCost = function (save, type) {
  var base = TD.DATA.shop.upgrades[type].base;
  return base * Math.pow(2, save.up[type]);
};

TD.upgradeDmg = function (save, type, base) {
  return base * (1 + 0.25 * save.up[type]);
};

TD.skinCost = function (name) { return TD.DATA.shop.skins[name]; };

TD.keepCost = function (save, kind) {
  var base = TD.DATA.shop.keep[kind].base;
  var n = save.keep[kind === 'startGold' ? 'startGold' : 'maxFlame'];
  return base * (n + 1);
};

// The cheapest thing the player does not own yet: the run-end screen
// shows how near it is (rule 1).
TD.nextUnlock = function (save) {
  var best = null;
  TD.DATA.towerOrder.forEach(function (type) {
    var c = TD.upgradeCost(save, type);
    if (!best || c < best.cost) best = { cost: c, label: TD.DATA.towers[type].name + ' +' + (save.up[type] + 1) };
  });
  Object.keys(TD.DATA.shop.skins).forEach(function (name) {
    if (save.skinsOwned.indexOf(name) < 0) {
      var c = TD.skinCost(name);
      if (!best || c < best.cost) best = { cost: c, label: name + ' skin' };
    }
  });
  ['startGold', 'maxFlame'].forEach(function (kind) {
    if (kind === 'maxFlame' && save.keep.maxFlame + TD.DATA.startFlames >= TD.DATA.shop.keep.maxFlame.cap) return;
    var c = TD.keepCost(save, kind);
    var label = kind === 'startGold' ? '+25 starting gold' : '+1 max flame';
    if (!best || c < best.cost) best = { cost: c, label: label };
  });
  return best;
};

TD.buyUpgrade = function (game, type) {
  var cost = TD.upgradeCost(game.save, type);
  if (game.save.coins < cost) return false;
  game.save.coins -= cost;
  game.save.up[type]++;
  TD.writeSave(game.save);
  return true;
};

TD.buySkin = function (game, name) {
  if (game.save.skinsOwned.indexOf(name) >= 0) {
    game.save.skin = name;
    TD.writeSave(game.save);
    return true;
  }
  var cost = TD.skinCost(name);
  if (game.save.coins < cost) return false;
  game.save.coins -= cost;
  game.save.skinsOwned.push(name);
  game.save.skin = name;
  TD.writeSave(game.save);
  return true;
};

TD.buyKeep = function (game, kind) {
  if (kind === 'maxFlame' && game.save.keep.maxFlame + TD.DATA.startFlames >= TD.DATA.shop.keep.maxFlame.cap) return false;
  var cost = TD.keepCost(game.save, kind);
  if (game.save.coins < cost) return false;
  game.save.coins -= cost;
  game.save.keep[kind]++;
  TD.writeSave(game.save);
  return true;
};
