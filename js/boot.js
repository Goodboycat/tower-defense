// Boot: input wiring and the frame loop. Split out of main.js by
// the files rule: one job each, none above 300 lines or 10 kB.
var TD = window.TD || (window.TD = {});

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
  document.getElementById('btn-close-looks').addEventListener('click', function () { TD.hideOverlays(game); });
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
