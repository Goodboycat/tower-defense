// UI, HUD and menus (segment 14, rules 2, 12, 13, 15).
// Over play: icons only, 44 px or more, in the hero's wood and brass.
// Other screens (pause, settings, fail, win): words, with the icon
// beside the word. No plan word ("wave") appears on screen.
var TD = window.TD || (window.TD = {});

function iconCanvas(size) {
  var c = document.createElement('canvas');
  c.width = size; c.height = size;
  return c;
}

function drawCoinIcon(ctx, s) {
  ctx.clearRect(0, 0, s, s);
  ctx.beginPath(); ctx.arc(s / 2, s / 2, s * 0.36, 0, 7);
  ctx.fillStyle = TD.PAL.brass; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = TD.PAL.outline; ctx.stroke();
  ctx.beginPath(); ctx.arc(s / 2, s / 2, s * 0.2, 0, 7);
  ctx.fillStyle = TD.PAL.brassDk; ctx.fill();
}

function drawFlameIcon(ctx, s) {
  ctx.clearRect(0, 0, s, s);
  ctx.beginPath();
  ctx.moveTo(s / 2, s * 0.12);
  ctx.quadraticCurveTo(s * 0.85, s * 0.5, s * 0.68, s * 0.72);
  ctx.quadraticCurveTo(s * 0.55, s * 0.88, s / 2, s * 0.88);
  ctx.quadraticCurveTo(s * 0.45, s * 0.88, s * 0.32, s * 0.72);
  ctx.quadraticCurveTo(s * 0.15, s * 0.5, s / 2, s * 0.12);
  ctx.closePath();
  ctx.fillStyle = TD.PAL.ember; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = TD.PAL.outline; ctx.stroke();
  ctx.beginPath(); ctx.arc(s / 2, s * 0.62, s * 0.14, 0, 7);
  ctx.fillStyle = '#ffe9a3'; ctx.fill();
}

function drawLanternIcon(ctx, s, lit) {
  ctx.clearRect(0, 0, s, s);
  ctx.beginPath(); ctx.arc(s / 2, s / 2, s * 0.3, 0, 7);
  ctx.fillStyle = lit ? '#ffe9a3' : '#3a3a3a'; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = lit ? TD.PAL.brass : '#222'; ctx.stroke();
}

function drawPauseIcon(ctx, s) {
  ctx.clearRect(0, 0, s, s);
  ctx.fillStyle = TD.PAL.brass;
  ctx.fillRect(s * 0.3, s * 0.25, s * 0.14, s * 0.5);
  ctx.fillRect(s * 0.56, s * 0.25, s * 0.14, s * 0.5);
}

function drawGearIcon(ctx, s) {
  ctx.clearRect(0, 0, s, s);
  ctx.fillStyle = TD.PAL.brass;
  for (var i = 0; i < 8; i++) {
    var a = i * Math.PI / 4;
    ctx.save(); ctx.translate(s / 2, s / 2); ctx.rotate(a);
    ctx.fillRect(-s * 0.07, -s * 0.48, s * 0.14, s * 0.18);
    ctx.restore();
  }
  ctx.beginPath(); ctx.arc(s / 2, s / 2, s * 0.28, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(s / 2, s / 2, s * 0.13, 0, 7);
  ctx.fillStyle = '#241a12'; ctx.fill();
}

function drawBagIcon(ctx, s) {
  ctx.clearRect(0, 0, s, s);
  ctx.fillStyle = TD.PAL.brass;
  ctx.beginPath();
  ctx.moveTo(s * 0.28, s * 0.3);
  ctx.quadraticCurveTo(s * 0.5, s * 0.14, s * 0.72, s * 0.3);
  ctx.lineTo(s * 0.82, s * 0.78);
  ctx.quadraticCurveTo(s * 0.5, s * 0.92, s * 0.18, s * 0.78);
  ctx.closePath(); ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = TD.PAL.outline; ctx.stroke();
  ctx.strokeStyle = TD.PAL.brassDk; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(s * 0.28, s * 0.32); ctx.lineTo(s * 0.72, s * 0.32); ctx.stroke();
}

TD.buildUI = function (game) {
  var hud = document.getElementById('hud');
  var bar = document.getElementById('tower-bar');
  var coin = iconCanvas(44); drawCoinIcon(coin.getContext('2d'), 44);
  var flame = iconCanvas(44); drawFlameIcon(flame.getContext('2d'), 44);
  var pause = iconCanvas(44); drawPauseIcon(pause.getContext('2d'), 44);
  var gear = iconCanvas(44); drawGearIcon(gear.getContext('2d'), 44);
  hud.innerHTML = '';
  function readout(icon, id) {
    var d = document.createElement('div'); d.className = 'readout';
    d.appendChild(icon);
    var n = document.createElement('span'); n.id = id; n.textContent = '0';
    d.appendChild(n); hud.appendChild(d); return n;
  }
  game.ui = {};
  game.ui.goldNum = readout(coin, 'gold-num');
  game.ui.flameNum = readout(flame, 'flame-num');
  var lanterns = document.createElement('div');
  lanterns.id = 'lanterns'; lanterns.className = 'readout';
  hud.appendChild(lanterns);
  game.ui.lanterns = lanterns;
  function iconBtn(icon, label, fn) {
    var b = document.createElement('button');
    b.className = 'icon-btn'; b.setAttribute('aria-label', label);
    b.appendChild(icon); b.addEventListener('click', fn);
    hud.appendChild(b); return b;
  }
  iconBtn(pause, 'Pause', function () { TD.togglePause(game); });
  iconBtn(gear, 'Settings', function () { TD.showSettings(game); });
  var bag = iconCanvas(44); drawBagIcon(bag.getContext('2d'), 44);
  iconBtn(bag, 'Shop', function () { TD.showShop(game); });
  // tower buttons: wood, icon canvas, cost number beside it
  bar.innerHTML = '';
  TD.DATA.towerOrder.forEach(function (type, i) {
    var d = TD.DATA.towers[type];
    var b = document.createElement('button');
    b.className = 'tower-btn'; b.id = 'tower-' + type;
    b.setAttribute('aria-label', d.name + ' tower, ' + d.cost + ' gold');
    var ic = iconCanvas(44);
    TD.drawTowerIcon(ic, type);
    b.appendChild(ic);
    var cost = document.createElement('span'); cost.textContent = d.cost;
    b.appendChild(cost);
    b.addEventListener('click', function () { game.selected = type; TD.refreshUI(game); });
    bar.appendChild(b);
    game.ui['btn_' + type] = b;
  });
  // keyboard shortcuts 1/2/3 are wired in main.js
  game.ui.hint = document.getElementById('hint');
};

// A lit lantern joins the row for each attack survived.
// No empty slots, no total, no counter (rules 15, 16).
TD.refreshUI = function (game) {
  if (!game.ui) return;
  game.ui.goldNum.textContent = game.gold;
  game.ui.flameNum.textContent = game.flames;
  var lit = game.attacksCleared;
  while (game.ui.lanterns.children.length < lit) {
    var c = iconCanvas(28);
    drawLanternIcon(c.getContext('2d'), 28, true);
    game.ui.lanterns.appendChild(c);
  }
  TD.DATA.towerOrder.forEach(function (type) {
    var b = game.ui['btn_' + type];
    b.classList.toggle('selected', game.selected === type);
    b.classList.toggle('poor', game.gold < TD.DATA.towers[type].cost);
  });
  var sign = document.getElementById('sign');
  sign.classList.toggle('ready', game.state === 'title' || game.state === 'between');
  sign.classList.toggle('hidden', !(game.state === 'title' || game.state === 'between'));
};

TD.showOverlay = function (game, id) {
  ['overlay-pause', 'overlay-settings', 'overlay-fail', 'overlay-win', 'overlay-shop'].forEach(function (x) {
    document.getElementById(x).classList.add('hidden');
  });
  if (id) document.getElementById(id).classList.remove('hidden');
};

// Shop (rule 10): what changes play and what changes looks sit in
// separate sections. Words with icons beside them (segment 14 step 5).
TD.buildShop = function (game) {
  var save = game.save;
  var root = document.getElementById('shop-body');
  root.innerHTML = '';
  document.getElementById('shop-coins').textContent = save.coins;
  function section(title) {
    var h = document.createElement('h3'); h.textContent = title;
    root.appendChild(h);
  }
  function row(label, detail, cost, canBuy, owned, fn) {
    var d = document.createElement('div'); d.className = 'shop-row';
    var l = document.createElement('span'); l.textContent = label + ' — ' + detail;
    var b = document.createElement('button');
    b.textContent = owned ? 'Owned' : cost + ' coins';
    b.disabled = owned || !canBuy;
    b.addEventListener('click', function () { if (fn()) TD.buildShop(game); });
    d.appendChild(l); d.appendChild(b);
    root.appendChild(d);
  }
  section('Tower strength');
  TD.DATA.towerOrder.forEach(function (type) {
    var lv = save.up[type];
    row(TD.DATA.towers[type].name + ' +' + (lv + 1),
      'damage +' + Math.round((1 + 0.25 * (lv + 1)) * 100 - 100) + '% (now +' + Math.round(0.25 * lv * 100) + '%)',
      TD.upgradeCost(save, type), save.coins >= TD.upgradeCost(save, type), false,
      function () { return TD.buyUpgrade(game, type); });
  });
  section('Tower looks');
  Object.keys(TD.DATA.shop.skins).forEach(function (name) {
    var owned = save.skinsOwned.indexOf(name) >= 0;
    var worn = save.skin === name;
    row(name + (worn ? ' (worn)' : ''), 'a new coat for every tower',
      TD.skinCost(name), save.coins >= TD.skinCost(name), owned && worn,
      function () { return TD.buySkin(game, name); });
  });
  section('The keep');
  row('+25 starting gold', 'now +' + (save.keep.startGold * 25) + ' gold',
    TD.keepCost(save, 'startGold'), save.coins >= TD.keepCost(save, 'startGold'), false,
    function () { return TD.buyKeep(game, 'startGold'); });
  var flameMax = save.keep.maxFlame + TD.DATA.startFlames >= TD.DATA.shop.keep.maxFlame.cap;
  row('+1 max flame', 'now ' + (save.keep.maxFlame + TD.DATA.startFlames) + ' flames',
    TD.keepCost(save, 'maxFlame'), save.coins >= TD.keepCost(save, 'maxFlame'), flameMax,
    function () { return TD.buyKeep(game, 'maxFlame'); });
};

TD.showShop = function (game) {
  TD.buildShop(game);
  TD.showOverlay(game, 'overlay-shop');
  game.paused = true;
};

TD.showSettings = function (game) {
  TD.showOverlay(game, 'overlay-settings');
  game.paused = true;
};

TD.hideOverlays = function (game) {
  TD.showOverlay(game, null);
  game.paused = false;
};

TD.togglePause = function (game) {
  if (game.state !== 'playing' && game.state !== 'between') return;
  if (game.paused) { TD.hideOverlays(game); }
  else { TD.showOverlay(game, 'overlay-pause'); game.paused = true; }
};
