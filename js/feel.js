// Game feel (segment 03): timing first, then motion curves,
// squash and stretch, hit response, camera response, particles.
// Sound is step 7 of the segment and is out of scope (sound hold).
// One tuning value per effect, adjustable live in TD.tune.
var TD = window.TD || (window.TD = {});

TD.tune = { shake: 1, squash: 1, particles: 1 };

TD.addShake = function (game, amount) {
  if (game.settings.reduceMotion) return;
  game.shake = Math.max(game.shake, amount * TD.tune.shake);
};

// Particles: pop (kill), boom (cannon), build (tower placed).
TD.updateParts = function (game, dt) {
  for (var i = game.parts.length - 1; i >= 0; i--) {
    var p = game.parts[i];
    p.t += dt;
    if (p.t >= p.dur) game.parts.splice(i, 1);
  }
  for (var i = game.shots.length - 1; i >= 0; i--) {
    var s = game.shots[i];
    s.t += dt;
    if (s.t >= s.dur) game.shots.splice(i, 1);
  }
  if (game.shake > 0) game.shake = Math.max(0, game.shake - dt * 30);
};

TD.drawParts = function (game, ctx) {
  if (TD.tune.particles <= 0) return;
  for (var i = 0; i < game.parts.length; i++) {
    var p = game.parts[i];
    var k = p.t / p.dur;
    if (p.kind === 'pop') {
      ctx.globalAlpha = 1 - k;
      ctx.fillStyle = '#ffe9a3';
      ctx.beginPath(); ctx.arc(p.x, p.y, 4 + k * 14, 0, 7); ctx.fill();
      ctx.globalAlpha = 1;
    } else if (p.kind === 'boom') {
      ctx.globalAlpha = 1 - k;
      ctx.fillStyle = '#e07b1f';
      ctx.beginPath(); ctx.arc(p.x, p.y, 6 + k * 22, 0, 7); ctx.fill();
      ctx.globalAlpha = 1;
    } else if (p.kind === 'build') {
      ctx.globalAlpha = 1 - k;
      ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(p.x, p.y, 6 + k * 20, 0, 7); ctx.stroke();
      ctx.globalAlpha = 1;
    }
  }
  // shots: brief lines from tower to pest
  for (var i = 0; i < game.shots.length; i++) {
    var s = game.shots[i];
    if (s.kind === 'build') continue;
    var k = s.t / s.dur;
    ctx.globalAlpha = 1 - k;
    ctx.strokeStyle = s.kind === 'frost' ? '#7ec8e3' : '#ffe9a3';
    ctx.lineWidth = s.kind === 'cannon' ? 4 : 2;
    ctx.beginPath(); ctx.moveTo(s.x1, s.y1); ctx.lineTo(s.x2, s.y2); ctx.stroke();
    ctx.globalAlpha = 1;
  }
};
