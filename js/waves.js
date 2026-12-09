// Attacks: spawn queues from the data table. One attack is a set of
// pests, harder by combination. Layer 3 swaps attacks 5-8 to the
// Ember Hollow types; until then every attack uses the Moss Garden pair.
var TD = window.TD || (window.TD = {});

TD.typesForAttack = function (n) {
  return ['scuttler', 'bulwark'];
};

TD.placeForAttack = function (n) {
  return n <= 4 ? 1 : 2;
};

TD.startAttack = function (game, n) {
  game.attack = n;
  game.place = TD.placeForAttack(n);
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
