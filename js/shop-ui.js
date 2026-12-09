// Shop windows (rule 10): what changes play and what changes looks
// sit in separate windows. Split out of ui.js by the files rule:
// one job each, none above 300 lines or 10 kB.
var TD = window.TD || (window.TD = {});

// Shop (rule 10): what changes play and what changes looks sit in
// separate windows, not sections of one. Every row has words with
// the icon beside them (segment 14 step 5).
function rowIcon(draw) {
  var c = document.createElement('canvas');
  c.width = 36; c.height = 36;
  draw(c.getContext('2d'));
  return c;
}
function coinIcon(ctx) {
  ctx.fillStyle = TD.PAL.brass;
  ctx.beginPath(); ctx.arc(18, 18, 13, 0, 7); ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = TD.PAL.outline; ctx.stroke();
  ctx.fillStyle = TD.PAL.brassDk;
  ctx.beginPath(); ctx.arc(18, 18, 7, 0, 7); ctx.fill();
}
function flameIcon(ctx) {
  ctx.fillStyle = TD.PAL.ember;
  ctx.beginPath();
  ctx.moveTo(18, 4);
  ctx.quadraticCurveTo(30, 18, 26, 26);
  ctx.quadraticCurveTo(18, 34, 10, 26);
  ctx.quadraticCurveTo(6, 18, 18, 4);
  ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = TD.PAL.outline; ctx.stroke();
}
function swatchIcon(name) {
  return function (ctx) {
    var sk = TD.SKINS[name];
    ctx.fillStyle = sk.base;
    ctx.fillRect(4, 4, 28, 28);
    ctx.fillStyle = sk.lt;
    ctx.fillRect(4, 4, 28, 8);
    ctx.lineWidth = 3; ctx.strokeStyle = TD.PAL.outline;
    ctx.strokeRect(4, 4, 28, 28);
  };
}

TD.buildShop = function (game) {
  var save = game.save;
  var root = document.getElementById('shop-body');
  root.innerHTML = '';
  document.getElementById('shop-coins').textContent = save.coins;
  function section(title) {
    var h = document.createElement('h3'); h.textContent = title;
    root.appendChild(h);
  }
  function row(icon, label, detail, cost, canBuy, owned, fn, rebuild) {
    var d = document.createElement('div'); d.className = 'shop-row';
    d.appendChild(rowIcon(icon));
    var l = document.createElement('span'); l.textContent = label + ' — ' + detail;
    var b = document.createElement('button');
    b.textContent = owned ? 'Owned' : cost + ' coins';
    b.disabled = owned || !canBuy;
    b.addEventListener('click', function () { if (fn()) rebuild(game); });
    d.appendChild(l); d.appendChild(b);
    root.appendChild(d);
  }
  section('Tower strength');
  TD.DATA.towerOrder.forEach(function (type) {
    var lv = save.up[type];
    row(function (ctx) { TD.drawTower(ctx, type, 18, 22, 34, 1, 1, save.skin); },
      TD.DATA.towers[type].name + ' +' + (lv + 1),
      'damage +' + Math.round((1 + 0.25 * (lv + 1)) * 100 - 100) + '% (now +' + Math.round(0.25 * lv * 100) + '%)',
      TD.upgradeCost(save, type), save.coins >= TD.upgradeCost(save, type), false,
      function () { return TD.buyUpgrade(game, type); }, TD.buildShop);
  });
  section('The keep');
  row(coinIcon, '+25 starting gold', 'now +' + (save.keep.startGold * 25) + ' gold',
    TD.keepCost(save, 'startGold'), save.coins >= TD.keepCost(save, 'startGold'), false,
    function () { return TD.buyKeep(game, 'startGold'); }, TD.buildShop);
  var flameMax = save.keep.maxFlame + TD.DATA.startFlames >= TD.DATA.shop.keep.maxFlame.cap;
  row(flameIcon, '+1 max flame', 'now ' + (save.keep.maxFlame + TD.DATA.startFlames) + ' flames',
    TD.keepCost(save, 'maxFlame'), save.coins >= TD.keepCost(save, 'maxFlame'), flameMax,
    function () { return TD.buyKeep(game, 'maxFlame'); }, TD.buildShop);
};

TD.buildLooks = function (game) {
  var save = game.save;
  var root = document.getElementById('looks-body');
  root.innerHTML = '';
  document.getElementById('looks-coins').textContent = save.coins;
  Object.keys(TD.DATA.shop.skins).forEach(function (name) {
    var owned = save.skinsOwned.indexOf(name) >= 0;
    var worn = save.skin === name;
    var d = document.createElement('div'); d.className = 'shop-row';
    d.appendChild(rowIcon(swatchIcon(name)));
    var l = document.createElement('span');
    l.textContent = name + (worn ? ' (worn)' : '') + ' — a new coat for every tower';
    var b = document.createElement('button');
    b.textContent = owned && worn ? 'Owned' : TD.skinCost(name) + ' coins';
    b.disabled = (owned && worn) || (!owned && save.coins < TD.skinCost(name));
    b.addEventListener('click', function () { if (TD.buySkin(game, name)) TD.buildLooks(game); });
    d.appendChild(l); d.appendChild(b);
    root.appendChild(d);
  });
};

TD.showShop = function (game) {
  TD.buildShop(game);
  TD.showOverlay(game, 'overlay-shop');
  game.paused = true;
};

TD.showLooks = function (game) {
  TD.buildLooks(game);
  TD.showOverlay(game, 'overlay-looks');
  game.paused = true;
};
