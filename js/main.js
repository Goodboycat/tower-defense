// Main loop, input, test hooks, diagnostics (proof-loop).
// The page opens straight into the garden (rule 3): the first scene
// is the game, Ember alive by his lantern, the start sign part of it.
var TD = window.TD || (window.TD = {});

TD.newGame = function (seed) {
  var rng = TD.makeRng(seed || 1234);
  // seeded decor so the garden is stable frame to frame
  var decor = [];
  for (var i = 0; i < 40; i++) {
    decor.push({ x: rng() * 576, y: rng() * 384, k: Math.floor(rng() * 3) });
  }
  return {
    seed: seed || 1234, rng: rng, decor: decor,
    state: 'title', paused: false,
    gold: TD.DATA.startGold, flames: TD.DATA.startFlames,
    attack: 0, attacksCleared: 0, kills: 0,
    towers: [], enemies: [], queue: [], parts: [], shots: [],
    selected: 'dart', spawnT: 0, attackActive: false, breatherT: 0,
    openingT: 0, deathT: 0, shake: 0, emberSquash: 0, hintShown: true,
    settings: { reduceMotion: false },
    frame: 0, time: 0, won: false, lost: false,
  };
};

TD.restart = function (game) {
  var fresh = TD.newGame(game.seed);
  fresh.settings = game.settings;
  fresh.hintShown = false; // returning players are not taught again
  Object.keys(fresh).forEach(function (k) { game[k] = fresh[k]; });
  TD.refreshUI(game);
};

TD.startAttackNow = function (game) {
  if (game.state === 'title') {
    game.state = 'opening';
    game.openingT = game.hintShown ? TD.DATA.openingSecs : 0.8;
    TD.hideOverlays(game);
  } else if (game.state === 'between') {
    TD.startAttack(game, game.attack + 1);
    game.state = 'playing';
  }
  TD.refreshUI(game);
};

TD.update = function (game, dt) {
  game.frame++;
  game.time += dt;
  if (game.paused) return;
  if (game.emberSquash > 0) game.emberSquash -= dt * 3;
  if (game.state === 'opening') {
    game.openingT -= dt;
    if (game.openingT <= 0) {
      TD.startAttack(game, 1);
      game.state = 'playing';
    }
    return;
  }
  if (game.state === 'dying') {
    game.deathT -= dt;
    if (game.deathT <= 0) {
      game.state = 'over'; game.lost = true;
      document.getElementById('fail-flames').textContent = game.flames;
      document.getElementById('fail-gold').textContent = game.gold;
      TD.showOverlay(game, 'overlay-fail');
    }
    return;
  }
  if (game.state !== 'playing' && game.state !== 'between') return;
  var now = game.time;
  TD.updateSpawning(game, dt);
  for (var i = game.enemies.length - 1; i >= 0; i--) {
    var e = game.enemies[i];
    TD.updateEnemy(game, e, dt, now);
    if (e.reached && !e.dead) {
      e.dead = true;
      game.flames--;
      game.emberSquash = 1;
      TD.addShake(game, 6);
      if (game.flames <= 0) {
        game.state = 'dying'; game.deathT = TD.DATA.deathSecs;
      }
    }
  }
  game.enemies = game.enemies.filter(function (e) { return !e.dead || e.hp > 0; });
  game.enemies = game.enemies.filter(function (e) { return !e.reached; });
  for (var j = 0; j < game.towers.length; j++) TD.updateTower(game, game.towers[j], dt, now);
  TD.updateParts(game, dt);
  if (game.state === 'playing' && TD.attackCleared(game)) {
    game.attackActive = false;
    game.attacksCleared++;
    TD.refreshUI(game);
    if (game.attack >= TD.DATA.attacks) {
      game.state = 'won'; game.won = true;
      document.getElementById('win-gold').textContent = game.gold;
      TD.showOverlay(game, 'overlay-win');
    } else {
      game.state = 'between';
      game.breatherT = TD.DATA.breather;
      TD.refreshUI(game);
    }
  }
  if (game.state === 'between') {
    game.breatherT -= dt;
    if (game.breatherT <= 0) {
      TD.startAttack(game, game.attack + 1);
      game.state = 'playing';
      TD.refreshUI(game);
    }
  }
  TD.refreshUI(game);
};

// Test hooks (proof-loop): seeded random, state jumps, pause.
TD.seed = function (n) { TD.game = TD.newGame(n); TD.buildUI(TD.game); TD.refreshUI(TD.game); };
TD.setState = function (name) {
  var g = TD.game;
  if (name === 'attack-1') { g.state = 'opening'; g.openingT = 0.01; }
  else if (name === 'fail') { g.flames = 1; g.state = 'playing'; }
  else if (name === 'win') { g.attack = TD.DATA.attacks; g.attackActive = true; g.queue = []; g.enemies = []; g.state = 'playing'; }
  else if (name === 'settings-open') { TD.showSettings(g); }
};
TD.pause = function (b) { TD.game.paused = !!b; };

TD.boot = function () {
  var canvas = document.getElementById('c');
  var ctx = canvas.getContext('2d');
  var game = TD.newGame(1234);
  TD.game = game;
  TD.buildUI(game);
  TD.refreshUI(game);
  // input: tap a tower, tap a cell to build (segment 02)
  canvas.addEventListener('click', function (ev) {
    var box = canvas.getBoundingClientRect();
    var x = (ev.clientX - box.left) * canvas.width / box.width;
    var y = (ev.clientY - box.top) * canvas.height / box.height;
    if (game.state !== 'playing' && game.state !== 'between' && game.state !== 'title') return;
    var cell = TD.cellAt(x, y);
    if (TD.buildTower(game, game.selected, cell.c, cell.r)) TD.refreshUI(game);
  });
  document.getElementById('sign').addEventListener('click', function () {
    TD.startAttackNow(game);
    if (game.hintShown) { game.hintShown = false; game.ui.hint.classList.add('hidden'); }
  });
  document.getElementById('btn-resume').addEventListener('click', function () { TD.hideOverlays(game); });
  document.getElementById('btn-restart-pause').addEventListener('click', function () { TD.hideOverlays(game); TD.restart(game); });
  document.getElementById('btn-close-settings').addEventListener('click', function () { TD.hideOverlays(game); });
  document.getElementById('btn-restart-fail').addEventListener('click', function () { TD.hideOverlays(game); TD.restart(game); });
  document.getElementById('btn-restart-win').addEventListener('click', function () { TD.hideOverlays(game); TD.restart(game); });
  document.getElementById('opt-motion').addEventListener('change', function (ev) {
    game.settings.reduceMotion = ev.target.checked;
  });
  // keyboard: 1/2/3 towers, Space start, Esc pause, R restart
  document.addEventListener('keydown', function (ev) {
    if (ev.key === '1' || ev.key === '2' || ev.key === '3') {
      game.selected = TD.DATA.towerOrder[Number(ev.key) - 1];
      TD.refreshUI(game);
    } else if (ev.key === ' ') { ev.preventDefault(); TD.startAttackNow(game); }
    else if (ev.key === 'Escape') { TD.togglePause(game); }
    else if ((ev.key === 'r' || ev.key === 'R') && (game.state === 'over' || game.state === 'won')) {
      TD.hideOverlays(game); TD.restart(game);
    }
  });
  // stop scroll/zoom/selection on the game surface on phones (segment 02)
  canvas.addEventListener('touchmove', function (ev) { ev.preventDefault(); }, { passive: false });
  var last = performance.now();
  function frame(now) {
    var dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    TD.update(game, dt);
    TD.render(game, ctx);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
};

document.addEventListener('DOMContentLoaded', TD.boot);
