// One data table for every gameplay number (segment 15 step 7).
// Change the table, not the code.
var TD = window.TD || (window.TD = {});
TD.DATA = {
  cols: 12, rows: 8, cell: 48,
  startGold: 150, startFlames: 20, attacks: 8,
  // Waypoints in cell coords: enter left row 1, exit right row 6.
  path: [[0, 1], [9, 1], [9, 4], [2, 4], [2, 6], [11, 6]],
  towers: {
    dart:   { name: 'Dart',   cost: 50,  range: 2.2, dmg: 12, rate: 2.5, splash: 0,    slow: 0,    slowSecs: 0 },
    cannon: { name: 'Cannon', cost: 100, range: 1.8, dmg: 30, rate: 0.7, splash: 0.9,  slow: 0,    slowSecs: 0 },
    frost:  { name: 'Frost',  cost: 75,  range: 2.0, dmg: 4,  rate: 1.2, splash: 0,    slow: 0.6,  slowSecs: 1.5 },
  },
  towerOrder: ['dart', 'cannon', 'frost'],
  enemies: {
    // Moss Garden (attacks 1-4). Small bar: 2 types per place (segment 05).
    scuttler: { hp: 30,  speed: 1.6, gold: 6,  place: 1 },
    bulwark:  { hp: 120, speed: 0.8, gold: 14, place: 1 },
    // Ember Hollow (attacks 5-8) arrives at layer 3.
    skitter:  { hp: 45,  speed: 2.1, gold: 9,  place: 2 },
    mound:    { hp: 260, speed: 0.6, gold: 22, place: 2 },
  },
  hpScale: 0.25, // per attack, on top of attack 1 (raised from 0.18:
  // the competent bot won the 0.18 curve with 19 of 20 flames left)
  // attack: [scuttlers, bulwarks] — harder by combination, not just count.
  waves: [
    [5, 0], [7, 1], [8, 2], [9, 3],
    [10, 3], [11, 4], [13, 5], [15, 7],
  ],
  spawnGap: 0.9, // seconds between pests in one attack.
  breather: 4,   // seconds between attacks; tap the sign to start now.
  openingSecs: 2, deathSecs: 0.8,
  // Shop (rule 10): three kinds, growing prices, never runs out.
  // Upgrades: level n costs base * 2^(n-1), +25% damage per level.
  // Skins: one price each. Keep: starting gold +25, max flames +1.
  shop: {
    upgrades: { dart: { base: 60 }, cannon: { base: 90 }, frost: { base: 75 } },
    skins: { moss: 80, ember: 120, brass: 160 },
    keep: { startGold: { base: 30 }, maxFlame: { base: 50, cap: 30 } },
  },
  coinsPerKill: 'gold', // a kill pays its gold value in kept coins too
};
