// Enemies: one job per type (segment 05), told apart by shape and
// movement first, colour second. Small state machine per pest:
// approach -> hurt (flash) -> dead; mound splits on death (layer 3).
var TD = window.TD || (window.TD = {});

TD.spawnEnemy = function (game, type, attack) {
  var d = TD.DATA.enemies[type];
  var hp = Math.round(d.hp * (1 + TD.DATA.hpScale * (attack - 1)));
  // Quiet help (segment 15 step 9): after failing the same attack
  // twice, its pests are 10% weaker. No label, no punishment.
  var fs = game.save.failStreak;
  if (fs.n >= 2 && fs.attack === attack) hp = Math.round(hp * 0.9);
  var wp = TD.DATA.path.map(function (p) { return { x: (p[0] + 0.5) * TD.DATA.cell, y: (p[1] + 0.5) * TD.DATA.cell }; });
  return {
    type: type, x: wp[0].x - TD.DATA.cell, y: wp[0].y, wp: wp, wi: 1,
    hp: hp, maxHp: hp, speed: d.speed * TD.DATA.cell, gold: d.gold,
    slowUntil: 0, hurtUntil: 0, dead: false, t: Math.random() * 10,
    splitDone: false, spawnT: 0, squash: 0, dx: 1, dy: 0,
  };
};

TD.updateEnemy = function (game, e, dt, now) {
  if (e.dead) return;
  e.t += dt;
  e.spawnT += dt;
  if (e.squash > 0) e.squash -= dt * 4;
  // motion curve: quick start, soft stop — ramp in over half a second
  var ramp = Math.min(1, e.spawnT / 0.5);
  var sp = e.speed * ramp * (now < e.slowUntil ? 0.6 : 1);
  var target = e.wp[e.wi];
  if (!target) { e.reached = true; return; }
  var dx = target.x - e.x, dy = target.y - e.y;
  var dist = Math.sqrt(dx * dx + dy * dy);
  var step = sp * dt;
  if (dist <= step) { e.x = target.x; e.y = target.y; e.wi++; }
  else { e.dx = dx / dist; e.dy = dy / dist; e.x += e.dx * step; e.y += e.dy * step; }
};

TD.hurtEnemy = function (game, e, dmg, now, kb) {
  e.hp -= dmg;
  e.hurtUntil = now + 0.12;
  e.squash = 1; // squash on hit (segment 03 step 3)
  if (kb) { // knock-back along the path, away from the way forward
    e.x -= e.dx * kb; e.y -= e.dy * kb;
  }
  if (e.hp <= 0 && !e.dead) {
    e.dead = true;
    game.gold += e.gold;
    game.save.coins += e.gold; // kept coins, written at every change (rule 9)
    TD.writeSave(game.save);
    game.kills++;
    game.parts.push({ kind: 'pop', x: e.x, y: e.y, t: 0, dur: 0.4 });
    // Mound splits into two skitters where it dies (layer 3).
    // Same place: a Hollow pest never spawns a Garden pest.
    if (e.type === 'mound' && !e.splitDone) {
      e.splitDone = true;
      for (var i = 0; i < 2; i++) {
        var s = TD.spawnEnemy(game, 'skitter', game.attack);
        s.x = e.x + (i ? 10 : -10); s.y = e.y; s.wi = e.wi;
        game.enemies.push(s);
      }
    }
  }
};
