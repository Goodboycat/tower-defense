// Actors: place obstacles and enemies, drawn by code (rule 7).
// Split out of art.js by the files rule: one job each, none above 300 lines or 10 kB.
var TD = window.TD || (window.TD = {});

// A place obstacle, drawn at centre (x, y). Mushroom ring in the
// garden, ember crack in the hollow; never the same in both places.
TD.drawObstacle = function (ctx, kind, x, y, s, t) {
  ctx.save(); ctx.translate(x, y);
  var u = s / 48;
  if (kind === 'mushroom') {
    [[-10, 6], [10, 6], [0, -8]].forEach(function (p, i) {
      var bob = Math.sin(t * 2 + i * 2) * 1.5 * u;
      ctx.beginPath(); ctx.arc(p[0] * u, p[1] * u + bob, 7 * u, 0, 7);
      ctx.fillStyle = '#dfe8c9'; ctx.fill(); TD.outlinePath(ctx);
      ctx.beginPath(); ctx.arc(p[0] * u, p[1] * u - 4 * u + bob, 7 * u, Math.PI, 0);
      ctx.fillStyle = '#c96a5a'; ctx.fill(); TD.outlinePath(ctx);
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(p[0] * u - 3 * u, p[1] * u - 6 * u + bob, 1.5 * u, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.arc(p[0] * u + 3 * u, p[1] * u - 5 * u + bob, 1.5 * u, 0, 7); ctx.fill();
    });
  } else { // crack: glowing ember lines in the charred ground
    ctx.strokeStyle = TD.PAL.ember; ctx.lineWidth = 3 * u;
    ctx.lineCap = 'round';
    var glow = 0.6 + Math.sin(t * 3) * 0.4;
    ctx.globalAlpha = glow;
    ctx.beginPath();
    ctx.moveTo(-14 * u, 8 * u); ctx.lineTo(-4 * u, -2 * u); ctx.lineTo(4 * u, 6 * u); ctx.lineTo(14 * u, -6 * u);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-4 * u, -2 * u); ctx.lineTo(-10 * u, -10 * u);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
  ctx.restore();
};

// An enemy, drawn at centre (x, y) with size s, time t (waddle), squash.
// dx, dy are the way it moves: the skitter leaves a trail behind it.
TD.drawEnemy = function (ctx, type, x, y, s, t, sx, sy, dx, dy) {
  ctx.save(); ctx.translate(x, y); ctx.scale(sx || 1, sy || 1);
  var u = s / 48;
  var wob = Math.sin(t * 10) * 2 * u;
  if (type === 'scuttler') {
    // round beetle: shell two tones, head, eyes, legs
    ctx.beginPath(); ctx.ellipse(0, wob * 0.3, 15 * u, 12 * u, 0, 0, 7);
    ctx.fillStyle = '#c0392b'; ctx.fill(); TD.outlinePath(ctx);
    ctx.beginPath(); ctx.ellipse(-3 * u, -3 * u, 9 * u, 7 * u, 0, 0, 7);
    ctx.fillStyle = '#e74c3c'; ctx.fill();
    ctx.beginPath(); ctx.arc(11 * u, -2 * u, 7 * u, 0, 7);
    ctx.fillStyle = '#7a2d12'; ctx.fill(); TD.outlinePath(ctx);
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(13 * u, -4 * u, 2.4 * u, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(9 * u, -5 * u, 2.4 * u, 0, 7); ctx.fill();
    ctx.fillStyle = '#241a12';
    ctx.beginPath(); ctx.arc(13.5 * u, -4 * u, 1.2 * u, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(9.5 * u, -5 * u, 1.2 * u, 0, 7); ctx.fill();
    ctx.strokeStyle = '#241a12'; ctx.lineWidth = 2 * u;
    for (var i = -1; i <= 1; i++) {
      ctx.beginPath(); ctx.moveTo(-6 * u + i * 6 * u, 10 * u);
      ctx.lineTo(-8 * u + i * 6 * u, 14 * u + Math.sin(t * 10 + i) * 2 * u); ctx.stroke();
    }
  } else if (type === 'bulwark') { // wide armored slug
    ctx.beginPath(); ctx.ellipse(0, 0, 19 * u, 12 * u, 0, 0, 7);
    ctx.fillStyle = '#7f8c8d'; ctx.fill(); TD.outlinePath(ctx);
    ctx.fillStyle = '#95a5a6';
    ctx.fillRect(-14 * u, -8 * u, 28 * u, 5 * u);
    ctx.strokeStyle = TD.PAL.outline; ctx.lineWidth = 2 * u;
    ctx.beginPath(); ctx.moveTo(-6 * u, -11 * u); ctx.lineTo(-6 * u, 8 * u); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(6 * u, -11 * u); ctx.lineTo(6 * u, 8 * u); ctx.stroke();
    ctx.beginPath(); ctx.arc(14 * u, -4 * u, 6 * u, 0, 7);
    ctx.fillStyle = '#5d6d7e'; ctx.fill(); TD.outlinePath(ctx);
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(16 * u, -6 * u, 2.2 * u, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(12 * u, -7 * u, 2.2 * u, 0, 7); ctx.fill();
    ctx.fillStyle = '#241a12';
    ctx.beginPath(); ctx.arc(16.5 * u, -6 * u, 1.1 * u, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(12.5 * u, -7 * u, 1.1 * u, 0, 7); ctx.fill();
    // grumpy mouth
    ctx.strokeStyle = '#241a12'; ctx.lineWidth = 2 * u;
    ctx.beginPath(); ctx.moveTo(11 * u, 0); ctx.lineTo(17 * u, -1 * u); ctx.stroke();
  } else if (type === 'skitter') {
    // fast mite: small, long legs, big eyes, darts with a trail
    // behind it — the wind-up you can read is how fast it moves.
    var tx = dx || 1, ty = dy || 0;
    ctx.globalAlpha = 0.25;
    ctx.fillStyle = '#e07b1f';
    ctx.beginPath(); ctx.ellipse(-tx * 12 * u, -ty * 12 * u, 8 * u, 6 * u, 0, 0, 7); ctx.fill();
    ctx.globalAlpha = 0.45;
    ctx.beginPath(); ctx.ellipse(-tx * 6 * u, -ty * 6 * u, 9 * u, 7 * u, 0, 0, 7); ctx.fill();
    ctx.globalAlpha = 1;
    var dart = Math.sin(t * 16) * 3 * u;
    ctx.beginPath(); ctx.ellipse(0, dart * 0.3, 11 * u, 8 * u, 0, 0, 7);
    ctx.fillStyle = '#f39c12'; ctx.fill(); TD.outlinePath(ctx);
    ctx.beginPath(); ctx.ellipse(-2 * u, -2 * u, 6 * u, 4 * u, 0, 0, 7);
    ctx.fillStyle = '#ffb347'; ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(6 * u, -3 * u, 3 * u, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(2 * u, -4 * u, 3 * u, 0, 7); ctx.fill();
    ctx.fillStyle = '#241a12';
    ctx.beginPath(); ctx.arc(6.5 * u, -3 * u, 1.4 * u, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(2.5 * u, -4 * u, 1.4 * u, 0, 7); ctx.fill();
    ctx.strokeStyle = '#241a12'; ctx.lineWidth = 2 * u;
    for (var j = -1; j <= 1; j++) {
      ctx.beginPath(); ctx.moveTo(-4 * u + j * 5 * u, 6 * u);
      ctx.lineTo(-8 * u + j * 5 * u, 13 * u + Math.sin(t * 16 + j * 2) * 3 * u); ctx.stroke();
    }
  } else { // mound: big charred boulder, ember cracks, slow rumble
    var rumble = Math.sin(t * 3) * 1.5 * u;
    ctx.beginPath(); ctx.ellipse(0, rumble * 0.3, 20 * u, 17 * u, 0, 0, 7);
    ctx.fillStyle = '#3a2a22'; ctx.fill(); TD.outlinePath(ctx);
    ctx.strokeStyle = TD.PAL.ember; ctx.lineWidth = 2 * u;
    ctx.beginPath(); ctx.moveTo(-12 * u, -6 * u); ctx.lineTo(-4 * u, 2 * u); ctx.lineTo(4 * u, -4 * u); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(2 * u, 8 * u); ctx.lineTo(10 * u, 2 * u); ctx.stroke();
    ctx.fillStyle = '#5d4030';
    ctx.beginPath(); ctx.ellipse(-6 * u, -8 * u, 10 * u, 5 * u, 0, 0, 7); ctx.fill();
    // worried eyes, peeking over the top
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(-5 * u, -12 * u, 2.6 * u, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(3 * u, -12 * u, 2.6 * u, 0, 7); ctx.fill();
    ctx.fillStyle = '#241a12';
    ctx.beginPath(); ctx.arc(-5 * u, -11 * u, 1.3 * u, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(3 * u, -11 * u, 1.3 * u, 0, 7); ctx.fill();
  }
  ctx.restore();
};

