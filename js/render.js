// Render: layered background, path, lantern and Ember, towers,
// enemies with health bars in the world (segment 14 step 3), parts.
// Diagnostics updated every frame (proof-loop).
var TD = window.TD || (window.TD = {});

TD.render = function (game, ctx) {
  var W = TD.DATA.cols * TD.DATA.cell, H = TD.DATA.rows * TD.DATA.cell;
  ctx.save();
  // opening sweep: pan from the lantern to the path start (rule 4)
  if (game.state === 'opening') {
    var k = 1 - game.openingT / (game.hintShown ? TD.DATA.openingSecs : 0.8);
    var sx = (1 - k) * 120;
    ctx.translate(-sx, 0);
  }
  if (game.shake > 0) {
    ctx.translate((Math.random() - 0.5) * game.shake, (Math.random() - 0.5) * game.shake);
  }
  // layered background: this place's ground, patches, flowers, stones
  var PL = TD.PLACES[game.place || 1];
  ctx.fillStyle = PL.ground; ctx.fillRect(-20, -20, W + 40, H + 40);
  game.decor.forEach(function (d) {
    if (d.k === 0) { ctx.fillStyle = PL.patch; ctx.beginPath(); ctx.arc(d.x, d.y, 14, 0, 7); ctx.fill(); }
    else if (d.k === 1) {
      ctx.fillStyle = PL.flower;
      ctx.beginPath(); ctx.arc(d.x, d.y, 3, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.arc(d.x + 6, d.y + 4, 3, 0, 7); ctx.fill();
    } else {
      ctx.fillStyle = PL.stone;
      ctx.beginPath(); ctx.arc(d.x, d.y, 5, 0, 7); ctx.fill();
    }
  });
  // dirt path with a dark outline
  ctx.strokeStyle = TD.PAL.outline; ctx.lineWidth = 52; ctx.lineJoin = 'round';
  ctx.beginPath();
  TD.DATA.path.forEach(function (p, i) {
    var x = (p[0] + 0.5) * TD.DATA.cell, y = (p[1] + 0.5) * TD.DATA.cell;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.stroke();
  ctx.strokeStyle = PL.dirt; ctx.lineWidth = 46;
  ctx.beginPath();
  TD.DATA.path.forEach(function (p, i) {
    var x = (p[0] + 0.5) * TD.DATA.cell, y = (p[1] + 0.5) * TD.DATA.cell;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.stroke();
  // second dirt tone: speckles along the path
  ctx.fillStyle = PL.speckle;
  game.speckles.forEach(function (s) {
    ctx.beginPath(); ctx.arc(s.x, s.y, 3, 0, 7); ctx.fill();
  });
  // this place's obstacles (segment 06): they block building
  (TD.DATA.obstacles[game.place || 1] || []).forEach(function (o) {
    TD.drawObstacle(ctx, TD.DATA.obstacleKind[game.place || 1],
      (o[0] + 0.5) * TD.DATA.cell, (o[1] + 0.5) * TD.DATA.cell, 48, game.time);
  });
  // grid hint on buildable cells, faint
  ctx.strokeStyle = 'rgba(255,255,255,0.05)'; ctx.lineWidth = 1;
  for (var c = 0; c <= TD.DATA.cols; c++) {
    ctx.beginPath(); ctx.moveTo(c * TD.DATA.cell, 0); ctx.lineTo(c * TD.DATA.cell, H); ctx.stroke();
  }
  for (var r = 0; r <= TD.DATA.rows; r++) {
    ctx.beginPath(); ctx.moveTo(0, r * TD.DATA.cell); ctx.lineTo(W, r * TD.DATA.cell); ctx.stroke();
  }
  // lantern + Ember at the path exit
  var lx = 11.5 * TD.DATA.cell, ly = 6.5 * TD.DATA.cell;
  var crumble = game.state === 'dying' ? 1 - game.deathT / TD.DATA.deathSecs : (game.state === 'over' ? 1 : 0);
  TD.drawLantern(ctx, lx, ly - 6, 48, game.time, crumble);
  TD.drawEmber(ctx, lx - 34, ly + 8, 40, game.time, 1 - game.emberSquash * 0.25);
  // towers (squash off under reduce motion, segment 03 step 10)
  game.towers.forEach(function (t) {
    var sq = (game.settings.reduceMotion || t.squash <= 0) ? 1 : 1 - t.squash * 0.18;
    TD.drawTower(ctx, t.type, t.x, t.y, 48, 1 / Math.max(sq, 0.6), sq, game.save.skin);
  });
  // enemies, with health bars in the world
  game.enemies.forEach(function (e) {
    if (e.dead) return;
    var hurt = game.time < e.hurtUntil;
    var sq = game.settings.reduceMotion ? 1 : 1 + Math.sin(e.t * 10) * 0.06 - (e.squash > 0 ? e.squash * 0.15 : 0);
    TD.drawEnemy(ctx, e.type, e.x, e.y, 46, e.t, 1 / sq, sq, e.dx, e.dy);
    if (hurt && !game.settings.reduceMotion) {
      ctx.globalAlpha = 0.5; ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(e.x, e.y, 18, 0, 7); ctx.fill();
      ctx.globalAlpha = 1;
    }
    if (e.hp < e.maxHp) {
      ctx.fillStyle = '#241a12'; ctx.fillRect(e.x - 14, e.y - 24, 28, 5);
      ctx.fillStyle = '#e74c3c'; ctx.fillRect(e.x - 13, e.y - 23, 26 * (e.hp / e.maxHp), 3);
    }
  });
  // build hint (segment 15 step 2): a pulsing ring on a cell at the
  // first bend and six words beside it, in the world, gone the moment
  // the first tower is built. Only for a first-time player.
  if (game.state === 'title' && game.towers.length === 0 && !game.save.taught) {
    var bx = 5.5 * TD.DATA.cell, by = 0.5 * TD.DATA.cell;
    var pulse = 20 + Math.sin(game.time * 4) * 4;
    ctx.strokeStyle = TD.PAL.brass; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(bx, by, pulse, 0, 7); ctx.stroke();
    ctx.font = 'bold 15px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.lineWidth = 4; ctx.strokeStyle = TD.PAL.outline;
    ctx.strokeText('Tap a tower, then a square', bx, by + 52);
    ctx.fillStyle = '#ffe9a3';
    ctx.fillText('Tap a tower, then a square', bx, by + 52);
  }
  TD.drawParts(game, ctx);
  // win burst: a gold ring swelling from the lantern (segment 03 step 8)
  if (game.winBurst > 0) {
    ctx.globalAlpha = game.winBurst;
    ctx.strokeStyle = '#ffe9a3'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(11.5 * TD.DATA.cell, 6.5 * TD.DATA.cell, (1 - game.winBurst) * 220 + 20, 0, 7); ctx.stroke();
    ctx.globalAlpha = 1;
  }
  // place wow (segment 06): a gold ring from the lantern as the
  // garden shifts to the new place
  if (game.placeWow > 0) {
    ctx.globalAlpha = game.placeWow;
    ctx.strokeStyle = '#ffb347'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(11.5 * TD.DATA.cell, 6.5 * TD.DATA.cell, (1 - game.placeWow) * 300 + 20, 0, 7); ctx.stroke();
    ctx.globalAlpha = 1;
  }
  ctx.restore();
  // diagnostics, updated every frame (proof-loop)
  TD.diag = {
    frame: game.frame, gold: game.gold, coins: game.save.coins,
    flames: game.flames, score: game.score || 0,
    attack: game.attack, attacksCleared: game.attacksCleared,
    kills: game.kills, towers: game.towers.length,
    enemies: game.enemies.filter(function (e) { return !e.dead; }).length,
    won: game.won, lost: game.lost, state: game.state,
    ember: { x: 11.5 * TD.DATA.cell - 34, y: 6.5 * TD.DATA.cell + 8 },
  };
};
