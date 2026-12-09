// Enemies: one job per type (segment 05), told apart by shape and
// movement first, colour second. Small state machine per pest:
// approach -> hurt (flash) -> dead; mound splits on death (layer 3).
var TD = window.TD || (window.TD = {});

TD.spawnEnemy = function (game, type, attack) {
  var d = TD.DATA.enemies[type];
  var hp = Math.round(d.hp * (1 + TD.DATA.hpScale * (attack - 1)));
  var wp = TD.DATA.path.map(function (p) { return { x: (p[0] + 0.5) * TD.DATA.cell, y: (p[1] + 0.5) * TD.DATA.cell }; });
  return {
    type: type, x: wp[0].x - TD.DATA.cell, y: wp[0].y, wp: wp, wi: 1,
    hp: hp, maxHp: hp, speed: d.speed * TD.DATA.cell, gold: d.gold,
    slowUntil: 0, hurtUntil: 0, dead: false, t: Math.random() * 10,
    splitDone: false,
  };
};

TD.updateEnemy = function (game, e, dt, now) {
  if (e.dead) return;
  e.t += dt;
  var sp = e.speed * (now < e.slowUntil ? 0.6 : 1);
  var target = e.wp[e.wi];
  if (!target) { e.reached = true; return; }
  var dx = target.x - e.x, dy = target.y - e.y;
  var dist = Math.sqrt(dx * dx + dy * dy);
  var step = sp * dt;
  if (dist <= step) { e.x = target.x; e.y = target.y; e.wi++; }
  else { e.x += dx / dist * step; e.y += dy / dist * step; }
};

TD.hurtEnemy = function (game, e, dmg, now) {
  e.hp -= dmg;
  e.hurtUntil = now + 0.12;
  if (e.hp <= 0 && !e.dead) {
    e.dead = true;
    game.gold += e.gold;
    game.kills++;
    game.parts.push({ kind: 'pop', x: e.x, y: e.y, t: 0, dur: 0.4 });
    // Mound splits into two scuttlers where it dies (layer 3).
    if (e.type === 'mound' && !e.splitDone) {
      e.splitDone = true;
      for (var i = 0; i < 2; i++) {
        var s = TD.spawnEnemy(game, 'scuttler', game.attack);
        s.x = e.x + (i ? 10 : -10); s.y = e.y; s.wi = e.wi;
        game.enemies.push(s);
      }
    }
  }
};
