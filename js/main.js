// Main loop, input, test hooks, diagnostics (proof-loop).
// The page opens straight into the garden (rule 3): the first scene
// is the game, Ember alive by his lantern, the start sign part of it.
var TD = window.TD || (window.TD = {});

TD.newGame = function (seed) {
  var rng = TD.makeRng(seed || 1234);
  var save = TD.loadSave();
  // seeded decor so the garden is stable frame to frame
  var decor = [];
  for (var i = 0; i < 40; i++) {
    decor.push({ x: rng() * 576, y: rng() * 384, k: Math.floor(rng() * 3) });
  }
  // darker speckles along the path: a second tone for the dirt
  var speckles = [];
  var path = TD.DATA.path;
  for (var s = 0; s < path.length - 1; s++) {
    for (var j = 0; j < 12; j++) {
      var t = j / 12;
      speckles.push({
        x: ((path[s][0] + 0.5) + (path[s + 1][0] - path[s][0]) * t) * TD.DATA.cell + (rng() - 0.5) * 28,
        y: ((path[s][1] + 0.5) + (path[s + 1][1] - path[s][1]) * t) * TD.DATA.cell + (rng() - 0.5) * 28,
      });
    }
  }
  return {
    seed: seed || 1234, rng: rng, decor: decor, speckles: speckles,
    save: save,
    state: 'title', paused: false, place: 1, placeWow: 0,
    gold: TD.DATA.startGold + save.keep.startGold * 25,
    flames: TD.DATA.startFlames + save.keep.maxFlame,
    attack: 0, attacksCleared: 0, kills: 0,
    towers: [], enemies: [], queue: [], parts: [], shots: [],
    selected: 'dart', spawnT: 0, attackActive: false, breatherT: 0, leaks: 0,
    openingT: 0, deathT: 0, shake: 0, emberSquash: 0, hintShown: true,
    settings: save.settings, freezeT: 0, winBurst: 0,
    frame: 0, time: 0, won: false, lost: false,
  };
};

TD.restart = function (game) {
  var fresh = TD.newGame(game.seed);
  fresh.settings = game.settings;
  fresh.hintShown = false; // returning players are not taught again
  Object.keys(fresh).forEach(function (k) { game[k] = fresh[k]; });
  TD.hideOverlays(game);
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

// Run end (rule 1): score, best, kept coins, and how near the next
// unlock is. The save is written here and at every change (rule 9).
TD.endRun = function (game) {
  var score = game.kills * 10 + game.attacksCleared * 100 + (game.won ? 500 : 0);
  game.score = score;
  if (score > game.save.best.score) {
    game.save.best.score = score;
    game.save.best.attacks = game.attacksCleared;
  }
  // Quiet help (segment 15 step 9): track repeated failures at one
  // attack so its pests ease off; a win clears the streak.
  if (game.won) {
    game.save.failStreak.attack = 0; game.save.failStreak.n = 0;
  } else {
    var fs = game.save.failStreak;
    if (fs.attack === game.attack) fs.n++; else { fs.attack = game.attack; fs.n = 1; }
  }
  TD.writeSave(game.save);
  var next = TD.nextUnlock(game.save);
  var near = !next ? 'Everything is bought' :
    (next.cost - game.save.coins <= 0 ? 'You can buy ' + next.label + ' now' :
      (next.cost - game.save.coins) + ' more coins to ' + next.label);
  var p = game.won ? 'win' : 'fail';
  function set(id, v) { var el = document.getElementById(id); if (el) el.textContent = v; }
  set(p + '-score', score);
  set(p + '-best', game.save.best.score);
  set(p + '-coins', game.save.coins);
  set(p + '-next', near);
  set('fail-flames', game.flames);
  set('fail-gold', game.gold);
  set('win-gold', game.gold);
};

TD.update = function (game, dt) {
  game.frame++;
  game.time += dt;
  if (game.paused) return;
  // brief freeze on a strong hit (segment 03 step 4): time stops, the
  // picture stays, so the hit reads.
  if (game.freezeT > 0) { game.freezeT -= dt; return; }
  if (game.winBurst > 0) game.winBurst -= dt * 0.8;
  if (game.placeWow > 0) game.placeWow -= dt * 0.5;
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
      TD.endRun(game);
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
      game.leaks++;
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
    // a lantern lights only for an attack survived with no leaks:
    // leaking everything through is not surviving it
    if (game.leaks === 0) game.attacksCleared++;
    // clearing the attack that kept beating the player clears the
    // quiet-help streak too
    if (game.save.failStreak.attack === game.attack) {
      game.save.failStreak.attack = 0; game.save.failStreak.n = 0;
      TD.writeSave(game.save);
    }
    TD.refreshUI(game);
    if (game.attack >= TD.DATA.attacks) {
      game.state = 'won'; game.won = true;
      // the win gets the biggest response in the game (segment 03 step 8)
      game.winBurst = 1;
      for (var w = 0; w < 14; w++) {
        var a = w / 14 * Math.PI * 2;
        game.parts.push({ kind: 'pop', x: 11.5 * TD.DATA.cell + Math.cos(a) * 40, y: 6.5 * TD.DATA.cell + Math.sin(a) * 40, t: 0, dur: 0.8 });
      }
      TD.endRun(game);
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
  else if (name === 'shop-open') { TD.showShop(g); }
  else if (name === 'place-1' || name === 'place-2') {
    g.place = Number(name.slice(-1)); g.state = 'playing';
  }
  else if (name.indexOf('spawn-') === 0) {
    // segment 05 step 9: spawn one type alone, or a written pair
    var what = name.slice(6);
    var list = what === 'pair-1' ? ['scuttler', 'bulwark'] :
      what === 'pair-2' ? ['skitter', 'mound'] : [what];
    g.state = 'playing'; g.attackActive = true;
    list.forEach(function (type, i) {
      var e = TD.spawnEnemy(g, type, g.attack || 1);
      e.x = 0.5 * TD.DATA.cell - i * 60; e.y = 1.5 * TD.DATA.cell + i * 30;
      g.enemies.push(e);
    });
  }
};
TD.pause = function (b) { TD.game.paused = !!b; };

TD.boot = function () {
  var canvas = document.getElementById('c');
  var ctx = canvas.getContext('2d');
  var game = TD.newGame(1234);
  TD.game = game;
  TD.buildUI(game);
  TD.refreshUI(game);
  // teaching order (segment 15 step 2): the build hint shows first
  // and the sign hint stays hidden until the first tower is built.
  // A returning player (save.taught) sees neither.
  game.ui.hint.classList.add('hidden');
  if (game.save.taught) game.hintShown = false;
  // input: tap a tower, tap a cell to build (segment 02)
  canvas.addEventListener('click', function (ev) {
    var box = canvas.getBoundingClientRect();
    var x = (ev.clientX - box.left) * canvas.width / box.width;
    var y = (ev.clientY - box.top) * canvas.height / box.height;
    if (game.state !== 'playing' && game.state !== 'between' && game.state !== 'title') return;
    var cell = TD.cellAt(x, y);
    if (TD.buildTower(game, game.selected, cell.c, cell.r)) {
      TD.refreshUI(game);
      // the build hint goes away the moment it is used; the sign
      // hint then appears (segment 15 step 2)
      if (game.hintShown) game.ui.hint.classList.remove('hidden');
    }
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
  document.getElementById('opt-motion').checked = game.settings.reduceMotion;
  document.getElementById('opt-motion').addEventListener('change', function (ev) {
    game.settings.reduceMotion = ev.target.checked;
    TD.writeSave(game.save);
  });
  document.getElementById('btn-close-shop').addEventListener('click', function () { TD.hideOverlays(game); });
  // Erase saved data (rule 12): confirmed twice inside the game,
  // a second press within 3 seconds, never a browser dialog.
  var eraseBtn = document.getElementById('btn-erase');
  var eraseArmed = 0;
  eraseBtn.addEventListener('click', function () {
    if (Date.now() - eraseArmed < 3000) {
      TD.eraseSave();
      location.reload();
    } else {
      eraseArmed = Date.now();
      eraseBtn.textContent = 'Tap again to erase';
      setTimeout(function () { eraseBtn.textContent = 'Erase saved data'; }, 3000);
    }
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
