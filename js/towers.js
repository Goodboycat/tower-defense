// Towers: build, aim, fire. One job each, data in TD.DATA.
var TD = window.TD || (window.TD = {});

TD.cellAt = function (x, y) {
  return { c: Math.floor(x / TD.DATA.cell), r: Math.floor(y / TD.DATA.cell) };
};

TD.isPathCell = function (c, r) {
  var p = TD.DATA.path;
  for (var i = 0; i < p.length - 1; i++) {
    var a = p[i], b = p[i + 1];
    if (a[1] === b[1] && r === a[1] && c >= Math.min(a[0], b[0]) && c <= Math.max(a[0], b[0])) return true;
    if (a[0] === b[0] && c === a[0] && r >= Math.min(a[1], b[1]) && r <= Math.max(a[1], b[1])) return true;
  }
  return false;
};

TD.canBuild = function (game, c, r) {
  if (c < 0 || r < 0 || c >= TD.DATA.cols || r >= TD.DATA.rows) return false;
  if (TD.isPathCell(c, r)) return false;
  if (c === 11 && r === 6) return false; // the lantern's cell
  // this place's obstacles block building (segment 06)
  var obs = TD.DATA.obstacles[game.place || 1] || [];
  for (var o = 0; o < obs.length; o++) {
    if (obs[o][0] === c && obs[o][1] === r) return false;
  }
  for (var i = 0; i < game.towers.length; i++) {
    if (game.towers[i].c === c && game.towers[i].r === r) return false;
  }
  return true;
};

TD.buildTower = function (game, type, c, r) {
  var d = TD.DATA.towers[type];
  if (!TD.canBuild(game, c, r) || game.gold < d.cost) return false;
  game.gold -= d.cost;
  game.towers.push({
    type: type, c: c, r: r,
    x: (c + 0.5) * TD.DATA.cell, y: (r + 0.5) * TD.DATA.cell,
    cool: 0, squash: 0,
  });
  game.shots.push({ kind: 'build', x: (c + 0.5) * TD.DATA.cell, y: (r + 0.5) * TD.DATA.cell, t: 0, dur: 0.3 });
  if (!game.save.taught) { // first tower built: the teaching is done
    game.save.taught = true;
    TD.writeSave(game.save);
  }
  return true;
};

// Furthest-along enemy in range (progress = waypoint index + distance).
TD.pickTarget = function (game, t) {
  var d = TD.DATA.towers[t.type];
  var range = d.range * TD.DATA.cell;
  var best = null, bestScore = -1;
  for (var i = 0; i < game.enemies.length; i++) {
    var e = game.enemies[i];
    if (e.dead) continue;
    var dx = e.x - t.x, dy = e.y - t.y;
    if (dx * dx + dy * dy > range * range) continue;
    var score = e.wi * 1000 - Math.sqrt(dx * dx + dy * dy);
    if (score > bestScore) { bestScore = score; best = e; }
  }
  return best;
};

TD.updateTower = function (game, t, dt, now) {
  var d = TD.DATA.towers[t.type];
  var dmg = TD.upgradeDmg(game.save, t.type, d.dmg);
  t.cool -= dt;
  if (t.squash > 0) t.squash -= dt * 4;
  if (t.cool > 0) return;
  var e = TD.pickTarget(game, t);
  if (!e) return;
  t.cool = 1 / d.rate;
  t.squash = 1;
  game.shots.push({ kind: t.type, x1: t.x, y1: t.y - 10, x2: e.x, y2: e.y, t: 0, dur: 0.12 });
  if (d.splash > 0) {
    var R = d.splash * TD.DATA.cell;
    for (var i = 0; i < game.enemies.length; i++) {
      var o = game.enemies[i];
      if (o.dead) continue;
      var dx = o.x - e.x, dy = o.y - e.y;
      if (dx * dx + dy * dy <= R * R) TD.hurtEnemy(game, o, dmg, now, 6);
    }
    game.parts.push({ kind: 'boom', x: e.x, y: e.y, t: 0, dur: 0.3 });
    // brief freeze on a strong hit that kills (segment 03 step 4)
    if (e.dead) game.freezeT = 0.05;
  } else {
    TD.hurtEnemy(game, e, dmg, now);
    if (d.slow > 0) e.slowUntil = now + d.slowSecs;
  }
};
