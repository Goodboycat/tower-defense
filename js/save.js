// Save (rule 9): the game never starts over. Kept coins, owned
// things, best score and settings are written at every change and
// read at the start. Closing mid-run loses that run at most.
var TD = window.TD || (window.TD = {});

TD.SAVE_KEY = 'tower-defense-save-v1';

TD.defaultSave = function () {
  return {
    coins: 0,
    up: { dart: 0, cannon: 0, frost: 0 },
    skinsOwned: ['wood'],
    skin: 'wood',
    keep: { startGold: 0, maxFlame: 0 },
    best: { score: 0, attacks: 0 },
    taught: false, // first-time teaching shown once, never again
    failStreak: { attack: 0, n: 0 }, // quiet help (segment 15 step 9)
    settings: { reduceMotion: false },
  };
};

TD.loadSave = function () {
  try {
    var raw = localStorage.getItem(TD.SAVE_KEY);
    if (!raw) return TD.defaultSave();
    var s = JSON.parse(raw);
    var d = TD.defaultSave();
    Object.keys(d).forEach(function (k) { if (s[k] !== undefined) d[k] = s[k]; });
    return d;
  } catch (e) { return TD.defaultSave(); }
};

TD.writeSave = function (save) {
  try { localStorage.setItem(TD.SAVE_KEY, JSON.stringify(save)); } catch (e) {}
};

TD.eraseSave = function () {
  try { localStorage.removeItem(TD.SAVE_KEY); } catch (e) {}
};
