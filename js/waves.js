// Attacks: spawn queues from the data table. One attack is a set of
// pests, harder by combination. Layer 3 swaps attacks 5-8 to the
// Ember Hollow types; until then every attack uses the Moss Garden pair.
var TD = window.TD || (window.TD = {});

TD.typesForAttack = function (n) {
  return n <= 4 ? ['scuttler', 'bulwark'] : ['skitter', 'mound'];
};

TD.placeForAttack = function (n) {
  return n <= 4 ? 1 : 2;
};

TD.startAttack = function (game, n) {
  var newPlace = TD.placeForAttack(n);
  // the wow on entering a place (segment 06): the garden shifts
  // palette and embers burst from the lantern, in play, no cut.
  // Nothing can hurt the player yet: this runs between attacks.
  if (game.place !== undefined && newPlace !== game.place) {
    game.placeWow = 1;
    for (var w = 0; w < 20; w++) {
      game.parts.push({ kind: 'pop', x: Math.random() * 576, y: Math.random() * 384, t: 0, dur: 0.9 });
    }
  }
  game.place = newPlace;
  game.attack = n;
  game.leaks = 0;
  var counts = TD.DATA.waves[n - 1];
  var types = TD.typesForAttack(n);
  var q = [];
  var a = counts[0], b = counts[1];
  while (a > 0 || b > 0) {
    if (a > 0) { q.push(types[0]); a--; }
    if (a > 0) { q.push(types[0]); a--; }
    if (b > 0) { q.push(types[1]); b--; }
  }
  game.queue = q;
  game.spawnT = 0.5;
  game.attackActive = true;
  game.breatherT = 0;
};

TD.updateSpawning = function (game, dt) {
  if (!game.attackActive || game.queue.length === 0) return;
  game.spawnT -= dt;
  if (game.spawnT <= 0) {
    game.spawnT = TD.DATA.spawnGap;
    game.enemies.push(TD.spawnEnemy(game, game.queue.shift(), game.attack));
  }
};

TD.attackCleared = function (game) {
  return game.attackActive && game.queue.length === 0 &&
    game.enemies.every(function (e) { return e.dead || e.reached; });
};
