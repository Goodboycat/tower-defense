// Procedural cartoon art (rule 7): dark outlines, two or three tones
// per shape, squash and stretch, faces where a thing can have one,
// layered backgrounds. No image model, no stock picture.
var TD = window.TD || (window.TD = {});

TD.PAL = {
  wood: '#7a5230', woodDk: '#5d3d22', woodLt: '#a06b3f',
  brass: '#c9a227', brassDk: '#8a6d1a',
  outline: '#241a12',
  grass: '#2c4229', grassDk: '#1d2b1f', grassLt: '#3a5a34',
  dirt: '#6b4a2f', dirtLt: '#8a6238',
  ember: '#ffb347', emberDk: '#e07b1f',
};

TD.outlinePath = function (ctx) { ctx.lineWidth = 3; ctx.strokeStyle = TD.PAL.outline; ctx.stroke(); }

// Rounded rectangle path.
TD.rrect = function (ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
};

// Wood plank panel, the hero's material (rule 2).
TD.woodPanel = function (ctx, x, y, w, h) {
  TD.rrect(ctx, x, y, w, h, 8);
  ctx.fillStyle = TD.PAL.wood; ctx.fill(); TD.outlinePath(ctx);
  ctx.fillStyle = TD.PAL.woodDk;
  ctx.fillRect(x + 4, y + h / 3, w - 8, 2);
  ctx.fillRect(x + 4, y + 2 * h / 3, w - 8, 2);
  // brass rivets
  ctx.fillStyle = TD.PAL.brass;
  [[x + 9, y + 9], [x + w - 9, y + 9], [x + 9, y + h - 9], [x + w - 9, y + h - 9]].forEach(function (p) {
    ctx.beginPath(); ctx.arc(p[0], p[1], 3, 0, 7); ctx.fill();
  });
};

// Skins (rule 10): what changes looks. One palette per skin.
TD.SKINS = {
  wood:  { base: '#7a5230', dk: '#5d3d22', lt: '#a06b3f' },
  moss:  { base: '#4a6b3a', dk: '#33502a', lt: '#6b8f5a' },
  ember: { base: '#3a2a1a', dk: '#241a12', lt: '#6b4a2f' },
  brass: { base: '#c9a227', dk: '#8a6d1a', lt: '#e3c766' },
};

// Places (rule 17, segment 06): one palette per place, none shared.
TD.PLACES = {
  1: { ground: '#1d2b1f', patch: '#2c4229', dirt: '#6b4a2f', speckle: '#54371f', flower: '#e07b9b', stone: '#5d6d5a', name: 'Moss Garden' },
  2: { ground: '#241419', patch: '#3a1f1a', dirt: '#3a2a22', speckle: '#ff7a3c', flower: '#ffb347', stone: '#4a3a3a', name: 'Ember Hollow' },
};

TD.drawTower = function (ctx, type, x, y, s, sx, sy, skin) {
  ctx.save(); ctx.translate(x, y); ctx.scale(sx || 1, sy || 1);
  var u = s / 48;
  var sk = TD.SKINS[skin || 'wood'] || TD.SKINS.wood;
  // wooden base
  TD.rrect(ctx, -14 * u, -6 * u, 28 * u, 20 * u, 6 * u);
  ctx.fillStyle = sk.base; ctx.fill(); TD.outlinePath(ctx);
  ctx.fillStyle = sk.lt;
  ctx.fillRect(-14 * u, -6 * u, 28 * u, 5 * u);
  // face
  ctx.fillStyle = '#241a12';
  ctx.beginPath(); ctx.arc(-5 * u, 3 * u, 2.2 * u, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(5 * u, 3 * u, 2.2 * u, 0, 7); ctx.fill();
  ctx.strokeStyle = '#241a12'; ctx.lineWidth = 2 * u;
  ctx.beginPath(); ctx.arc(0, 6 * u, 4 * u, 0.3, Math.PI - 0.3); ctx.stroke();
  if (type === 'dart') {
    TD.rrect(ctx, -3 * u, -26 * u, 6 * u, 22 * u, 3 * u);
    ctx.fillStyle = TD.PAL.brass; ctx.fill(); TD.outlinePath(ctx);
    ctx.fillStyle = TD.PAL.ember;
    ctx.beginPath(); ctx.moveTo(0, -32 * u); ctx.lineTo(4 * u, -24 * u); ctx.lineTo(-4 * u, -24 * u); ctx.closePath(); ctx.fill(); TD.outlinePath(ctx);
  } else if (type === 'cannon') {
    ctx.beginPath(); ctx.arc(0, -12 * u, 11 * u, 0, 7);
    ctx.fillStyle = '#4a4a52'; ctx.fill(); TD.outlinePath(ctx);
    ctx.beginPath(); ctx.arc(0, -12 * u, 5 * u, 0, 7);
    ctx.fillStyle = '#241a12'; ctx.fill();
  } else { // frost
    ctx.beginPath();
    ctx.moveTo(0, -30 * u); ctx.lineTo(9 * u, -10 * u); ctx.lineTo(0, -4 * u); ctx.lineTo(-9 * u, -10 * u);
    ctx.closePath();
    ctx.fillStyle = '#7ec8e3'; ctx.fill(); TD.outlinePath(ctx);
    ctx.fillStyle = '#c8ecf7';
    ctx.beginPath(); ctx.moveTo(0, -30 * u); ctx.lineTo(4 * u, -12 * u); ctx.lineTo(0, -8 * u); ctx.lineTo(-4 * u, -12 * u); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
};

// Ember the firefly-keeper, standing by the lantern.
TD.drawEmber = function (ctx, x, y, s, t, squash) {
  ctx.save(); ctx.translate(x, y); ctx.scale(1, squash || 1);
  var u = s / 48;
  ctx.beginPath(); ctx.arc(0, 0, 13 * u, 0, 7);
  ctx.fillStyle = '#2e4a2e'; ctx.fill(); TD.outlinePath(ctx);
  // glowing belly
  var g = ctx.createRadialGradient(0, 5 * u, 1, 0, 5 * u, 10 * u);
  g.addColorStop(0, '#ffe9a3'); g.addColorStop(1, TD.PAL.ember);
  ctx.beginPath(); ctx.arc(0, 5 * u, 7 * u + Math.sin(t * 4) * 1.5 * u, 0, 7);
  ctx.fillStyle = g; ctx.fill();
  // eyes
  ctx.fillStyle = '#fff';
  ctx.beginPath(); ctx.arc(-4.5 * u, -3 * u, 2.6 * u, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(4.5 * u, -3 * u, 2.6 * u, 0, 7); ctx.fill();
  ctx.fillStyle = '#241a12';
  ctx.beginPath(); ctx.arc(-4 * u, -3 * u, 1.3 * u, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(5 * u, -3 * u, 1.3 * u, 0, 7); ctx.fill();
  // antennae
  ctx.strokeStyle = '#241a12'; ctx.lineWidth = 2 * u;
  ctx.beginPath(); ctx.moveTo(-4 * u, -11 * u); ctx.quadraticCurveTo(-8 * u, -18 * u, -6 * u, -20 * u); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(4 * u, -11 * u); ctx.quadraticCurveTo(8 * u, -18 * u, 6 * u, -20 * u); ctx.stroke();
  ctx.fillStyle = TD.PAL.ember;
  ctx.beginPath(); ctx.arc(-6 * u, -20 * u, 2.4 * u, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(6 * u, -20 * u, 2.4 * u, 0, 7); ctx.fill();
  ctx.restore();
};

// The lantern at the path exit. crumble 0..1 = death animation.
TD.drawLantern = function (ctx, x, y, s, t, crumble) {
  ctx.save(); ctx.translate(x, y);
  var u = s / 48;
  if (crumble > 0) ctx.translate(0, crumble * 8 * u);
  // glow
  var g = ctx.createRadialGradient(0, 0, 2, 0, 0, 34 * u);
  g.addColorStop(0, 'rgba(255, 179, 71, ' + (0.5 * (1 - crumble)) + ')');
  g.addColorStop(1, 'rgba(255, 179, 71, 0)');
  ctx.beginPath(); ctx.arc(0, 0, 34 * u, 0, 7); ctx.fillStyle = g; ctx.fill();
  // brass frame
  TD.rrect(ctx, -11 * u, -14 * u, 22 * u, 28 * u, 4 * u);
  ctx.fillStyle = TD.PAL.brass; ctx.fill(); TD.outlinePath(ctx);
  ctx.beginPath(); ctx.arc(0, 0, 7 * u + Math.sin(t * 3) * 1 * u, 0, 7);
  ctx.fillStyle = crumble > 0.5 ? '#5d3d22' : '#ffe9a3'; ctx.fill();
  ctx.fillStyle = TD.PAL.brassDk;
  ctx.fillRect(-13 * u, -18 * u, 26 * u, 5 * u);
  ctx.restore();
};

// Icon drawing for a tower button's small canvas.
TD.drawTowerIcon = function (canvas, type, skin) {
  var ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  TD.drawTower(ctx, type, canvas.width / 2, canvas.height / 2 + 4, 44, 1, 1, skin);
};
