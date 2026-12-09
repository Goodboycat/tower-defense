// Seeded random: every run repeats from its seed (proof-loop).
// mulberry32. Classic script on the TD namespace: no build step,
// opens from file:// as well as from Pages.
var TD = window.TD || (window.TD = {});
TD.makeRng = function (seed) {
  var a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    var t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
