/* GSU ASVAB QUESTION MAKERS 1.0.0 (Dec 27 2026)
   Writes new Arithmetic Reasoning (AR) and Mathematics Knowledge (MK) questions. Every question is GSU's own.
   Each maker returns {id, section, skill, level 1-3, q, choices[4], answer 0-3, reason, maker}.
   Numbers are picked so they work out by hand: the real test allows no calculator.
   Wrong choices are common mistakes. Money is kept in whole cents inside, so no rounding slips in.
   Page: window.GSU_ASVAB_GEN.make('AR', level) or .make('MK').  Node: require() gives the same object.
   Proof: node test-gen.js */
(function (root) {
'use strict';
var rnd = Math.random, n0 = 0;
function R(a, b) { return a + Math.floor(rnd() * (b - a + 1)); }
function P(a) { return a[R(0, a.length - 1)]; }
function shuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = R(0, i), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
function lcm(a, b) { return a / gcd(a, b) * b; }
function com(n) { var s = String(Math.abs(n)).split('.'); s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, ','); return (n < 0 ? '-' : '') + s.join('.'); }
function usd(c) { return '$' + com(Math.floor(c / 100)) + (c % 100 ? '.' + ('0' + c % 100).slice(-2) : ''); }
function usd2(c) { return '$' + com(Math.floor(c / 100)) + '.' + ('0' + c % 100).slice(-2); }
var SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
function sup(n) { return String(n).split('').map(function (d) { return SUP[+d]; }).join(''); }
function u(one, many) { return function (v) { return com(v) + ' ' + (v === 1 ? one : many); }; }
function plain(v) { return com(v); }
function pct(v) { return v + '%'; }
var NAMES = ['Dana', 'Marcus', 'Elena', 'Tyrone', 'Priya', 'Sam', 'Rosa', 'Jamal', 'Kim', 'Luis', 'Grace', 'Omar', 'Tess', 'Andre', 'Maya', 'Cole'];

function item(sec, maker, skill, level, q, right, wrongs, reason) {
  var ch = shuf([right].concat(wrongs));
  return { id: 'GEN-' + sec + '-' + maker + '-' + (++n0), section: sec, skill: skill, level: level, q: q, choices: ch, answer: ch.indexOf(right), reason: reason, maker: maker };
}
/* Number answers. wrongs = the likely mistakes; a bad one (same as the answer, too small, not whole, silly size) is dropped, then near misses fill the gap. */
function num(sec, maker, skill, level, q, right, wrongs, fmt, reason, o) {
  o = o || {}; var min = o.min === undefined ? 1 : o.min, step = o.step || Math.max(1, Math.round(Math.abs(right) / 10)), out = [], seen = {};
  seen[right.toFixed(4)] = 1;
  function add(v) {
    if (out.length > 2 || typeof v !== 'number' || !isFinite(v) || v < min) return;
    if (!o.dec && v !== Math.round(v)) return;
    if (Math.abs(v) > Math.abs(right) * 12 + 20) return;
    if (seen[v.toFixed(4)]) return; seen[v.toFixed(4)] = 1; out.push(v);
  }
  shuf(wrongs).forEach(add);
  for (var k = 1; out.length < 3; k++) shuf([right + k * step, right - k * step]).forEach(add);
  var f = fmt === usd && [right].concat(out).some(function (v) { return v % 100; }) ? usd2 : fmt;
  return item(sec, maker, skill, level, q, f(right), out.map(f), reason);
}
/* Fractions as [top, bottom], shown in lowest terms, mixed when over 1. */
function fr(n, d) { var g = gcd(n, d); n /= g; d /= g; if (d === 1) return String(n); if (n > d) return Math.floor(n / d) + ' ' + (n % d) + '/' + d; return n + '/' + d; }
function frac(sec, maker, skill, level, q, right, wrongs, reason, below1) {
  var out = [], seen = {}, rs = fr(right[0], right[1]); seen[rs] = 1;
  function add(w) { if (out.length > 2 || !(w[0] > 0) || !(w[1] > 0) || (below1 && w[0] >= w[1]) || w[0] / w[1] > 8 * right[0] / right[1] + 1) return; var s = fr(w[0], w[1]); if (seen[s]) return; seen[s] = 1; out.push(s); }
  shuf(wrongs).forEach(add);
  for (var k = 1; out.length < 3; k++) { add([right[0] + k, right[1]]); add([right[0] - k, right[1]]); add([right[0], right[1] + k]); }
  return item(sec, maker, skill, level, q, rs, out, reason);
}
function strs(sec, maker, skill, level, q, right, wrongs, reason) {
  var out = [], seen = {}; seen[right] = 1;
  wrongs.forEach(function (w) { if (out.length < 3 && !seen[w]) { seen[w] = 1; out.push(w); } });
  return item(sec, maker, skill, level, q, right, out, reason);
}

/* ---------------- ARITHMETIC REASONING ---------------- */
var AR = {
  unitTotal: [1, function (s, m, L) {
    var t = P([['work gloves', 'pair', 'pairs'], ['paint', 'can', 'cans'], ['motor oil', 'quart', 'quarts'], ['wood screws', 'box', 'boxes'], ['rope', 'roll', 'rolls'], ['coffee', 'bag', 'bags']]);
    var c = 25 * R(13, 60), n = R(3, 12);
    return num(s, m, 'One-step word problems', L, 'A store sells ' + t[0] + ' for ' + usd(c) + ' a ' + t[1] + '. How much do ' + n + ' ' + t[2] + ' cost?', c * n, [c * (n - 1), c * (n + 1), c + n * 100, c * n + 100, c * n - 50], usd,
      'Multiply the price by the number you buy: ' + usd(c) + ' × ' + n + ' = ' + usd(c * n) + '.', { step: 100 });
  }],
  change: [2, function (s, m, L) {
    var w = P(NAMES), t = P([['notebooks', 'pens'], ['sandwiches', 'drinks'], ['paintbrushes', 'rags'], ['light bulbs', 'batteries'], ['tacos', 'juices']]);
    var a = R(2, 5), b = R(2, 5), p = 25 * R(6, 22), r = 25 * R(2, 9), tot = a * p + b * r, bill = [1000, 2000, 5000].filter(function (x) { return x > tot; })[0], ans = bill - tot;
    return num(s, m, 'Multi-step word problems', L, w + ' buys ' + a + ' ' + t[0] + ' at ' + usd2(p) + ' each and ' + b + ' ' + t[1] + ' at ' + usd2(r) + ' each. ' + w + ' pays with a ' + usd(bill) + ' bill. How much change should ' + w + ' get?', ans, [tot, bill - a * p, bill - p - r, ans + 100, ans - 100], usd,
      a + ' × ' + usd2(p) + ' = ' + usd2(a * p) + ' and ' + b + ' × ' + usd2(r) + ' = ' + usd2(b * r) + '. Together that is ' + usd2(tot) + '. ' + usd(bill) + ' - ' + usd2(tot) + ' = ' + usd2(ans) + '.', { step: 25 });
  }],
  vans: [2, function (s, m, L) {
    var t = P([['people', 'Vans', 'van', 'vans', 'must ride to a job site', 'people'], ['boxes', 'Carts', 'cart', 'carts', 'must be moved to a dock', 'boxes'], ['books', 'Crates', 'crate', 'crates', 'must be packed for a move', 'books']]);
    var k = R(6, 15), f = R(3, 11), r = R(1, k - 1), N = k * f + r;
    return num(s, m, 'Multi-step word problems', L, N + ' ' + t[0] + ' ' + t[4] + '. Each ' + t[2] + ' holds ' + k + ' ' + t[5] + '. What is the smallest number of ' + t[3] + ' needed?', f + 1, [f, f + 2, r, f - 1], u(t[2], t[3]),
      N + ' ÷ ' + k + ' is ' + f + ', with ' + r + ' left over. What is left over still needs a ' + t[2] + ', so the answer is ' + (f + 1) + '.');
  }],
  stock: [1, function (s, m, L) {
    var t = P(['bolts', 'bricks', 'floor tiles', 'nails', 'bottles of water']), A = 5 * R(60, 180), B = 5 * R(10, 50), C = 5 * R(5, 55); if (B === C) C += 5;
    return num(s, m, 'Whole number word problems', L, 'A warehouse starts the day with ' + com(A) + ' ' + t + '. Workers use ' + com(B) + ' of them. Then a truck brings ' + com(C) + ' more. How many ' + t + ' are there now?', A - B + C, [A - B - C, A + B + C, A - B, A + B - C], plain,
      'Take away what was used: ' + com(A) + ' - ' + com(B) + ' = ' + com(A - B) + '. Add what came in: ' + com(A - B) + ' + ' + com(C) + ' = ' + com(A - B + C) + '.', { step: 10 });
  }],
  average: [2, function (s, m, L) {
    var M = R(24, 70), a = R(2, 9), b = R(1, 8), c = R(1, 7), v = shuf([M + a, M - b, M + c, M + b - a - c]), t = P([['A crew loads', 'boxes'], ['A driver makes', 'stops'], ['A class reads', 'pages'], ['A shop sells', 'tires']]), sum = v[0] + v[1] + v[2] + v[3];
    return num(s, m, 'Averages', L, t[0] + ' ' + v[0] + ', ' + v[1] + ', ' + v[2] + ' and ' + v[3] + ' ' + t[1] + ' on four days. What is the average number of ' + t[1] + ' for one day?', M, [sum, (v[0] + v[3]) / 2, (v[1] + v[2]) / 2, sum / 2, M + 1, M - 2], plain,
      'Add the four numbers: ' + sum + '. Divide by 4 days: ' + sum + ' ÷ 4 = ' + M + '.', { step: 2 });
  }],
  needScore: [3, function (s, m, L) {
    var M, v, x, w = P(NAMES); do { M = R(72, 90); v = [M + R(-9, 7), M + R(-9, 7), M + R(-9, 7)]; x = 4 * M - v[0] - v[1] - v[2]; } while (x < 60 || x > 100 || x === M || Math.max.apply(0, v) > 99);
    return num(s, m, 'Averages', L, w + ' scores ' + v[0] + ', ' + v[1] + ' and ' + v[2] + ' on three tests. What score does ' + w + ' need on the fourth test to have an average of ' + M + ' for all four?', x, [M, Math.round((v[0] + v[1] + v[2]) / 3), x - 4, x + 3, x - 2], plain,
      'Four tests with an average of ' + M + ' add up to 4 × ' + M + ' = ' + 4 * M + '. The first three add up to ' + (4 * M - x) + '. ' + 4 * M + ' - ' + (4 * M - x) + ' = ' + x + '.', { step: 2 });
  }],
  recipe: [2, function (s, m, L) {
    var y = R(4, 12), a = R(2, 6), x; do { x = R(3, 15); } while (x === a);
    var t = P([['cups of flour', 'rolls', 'A cook uses', 'cup of flour'], ['pounds of beans', 'bowls of chili', 'A kitchen uses', 'pound of beans'], ['cups of rice', 'servings', 'A camp cook uses', 'cup of rice']]);
    return num(s, m, 'Ratio and proportion', L, t[2] + ' ' + a + ' ' + t[0] + ' to make ' + a * y + ' ' + t[1] + '. At the same rate, how many ' + t[0] + ' are needed for ' + x * y + ' ' + t[1] + '?', x, [a + x * y - a * y, x + 1, x - 1, x + a, y], plain,
      a * y + ' ÷ ' + a + ' = ' + y + ', so 1 ' + t[3] + ' makes ' + y + ' ' + t[1] + '. ' + x * y + ' ÷ ' + y + ' = ' + x + '.');
  }],
  mapScale: [2, function (s, m, L) {
    var a = R(2, 4), k = P([5, 6, 8, 10, 12, 15, 20, 25]), d; do { d = R(3, 11); } while (d === a);
    return num(s, m, 'Ratio and proportion', L, 'On a map, ' + a + ' inches stand for ' + a * k + ' miles. Two towns are ' + d + ' inches apart on the map. How many miles apart are they?', d * k, [d * a * k, a * k + d - a, a * k + d, (d - 1) * k, (d + 1) * k], u('mile', 'miles'),
      a * k + ' ÷ ' + a + ' = ' + k + ' miles for each inch. ' + d + ' × ' + k + ' = ' + d * k + ' miles.');
  }],
  ratioSplit: [2, function (s, m, L) {
    var a, b; do { a = R(2, 7); b = R(1, 7); } while (a === b || gcd(a, b) > 1);
    var k = R(3, 12), t = P([['cars', 'trucks', 'A parking lot holds', 'vehicles'], ['new workers', 'skilled workers', 'A job site has', 'workers'], ['red tiles', 'white tiles', 'A floor uses', 'tiles']]);
    return num(s, m, 'Ratio and proportion', L, t[2] + ' ' + (a + b) * k + ' ' + t[3] + '. The ratio of ' + t[0] + ' to ' + t[1] + ' is ' + a + ' to ' + b + '. How many ' + t[0] + ' are there?', a * k, [b * k, k, (a + b) * k / 2, (a + 1) * k, (a + b) * k / a], plain,
      a + ' + ' + b + ' = ' + (a + b) + ' equal parts. ' + (a + b) * k + ' ÷ ' + (a + b) + ' = ' + k + ' in each part. ' + a + ' × ' + k + ' = ' + a * k + '.');
  }],
  percentOf: [1, function (s, m, L) {
    var p = P([5, 10, 15, 20, 25, 30, 35, 40, 60, 75]), N = 20 * R(3, 30), x = p * N / 100, t = P([['workers at a plant', 'work the night shift'], ['students at a school', 'ride the bus'], ['homes in a town', 'use solar power'], ['parts in a bin', 'are made of brass']]);
    return num(s, m, 'Percent of a number', L, 'There are ' + N + ' ' + t[0] + '. ' + p + '% of them ' + t[1] + '. How many is that?', x, [N - x, p, x * 2, x / 2, x + 10], plain,
      p + '% means ' + p + ' out of 100. ' + p + ' × ' + N + ' = ' + com(p * N) + ', and ' + com(p * N) + ' ÷ 100 = ' + x + '.');
  }],
  salePrice: [2, function (s, m, L) {
    var p = P([10, 15, 20, 25, 30, 40]), d = 20 * R(2, 15), off = d * p / 100, t = P(['jacket', 'drill', 'bike', 'toolbox', 'pair of boots', 'desk']);
    return num(s, m, 'Percent change and sale price', L, 'A ' + t + ' has a regular price of $' + d + '. It is on sale for ' + p + '% off. What is the sale price?', (d - off) * 100, [off * 100, (d + off) * 100, (d - p) * 100, (d - off / 2) * 100], usd,
      p + '% of $' + d + ' is $' + off + '. That much comes off: $' + d + ' - $' + off + ' = $' + (d - off) + '.', { step: 500 });
  }],
  salesTax: [2, function (s, m, L) {
    var d = 10 * R(2, 30), r = R(4, 9), tax = d * r, t = P(['chair', 'tire', 'radio', 'ladder', 'lamp', 'coat']);
    return num(s, m, 'Percent and sales tax', L, 'A ' + t + ' costs $' + d + ' before tax. The sales tax is ' + r + '%. What is the total cost with tax?', d * 100 + tax, [d * 100 + r * 100, d * 100 - tax, d * 100 + 2 * tax, d * 100 + tax * 10, tax], usd,
      r + '% of $' + d + ' is ' + usd2(tax) + '. Add it to the price: $' + d + ' + ' + usd2(tax) + ' = ' + usd2(d * 100 + tax) + '.', { step: 50 });
  }],
  percentChange: [2, function (s, m, L) {
    var A = P([20, 40, 50, 60, 80, 100, 120, 150, 200, 240, 300, 400]), p; do { p = 5 * R(2, 12); } while (A * p % 100);
    var up = rnd() < .5, d = A * p / 100, B = up ? A + d : A - d, t = P([['The price of a tool', '$'], ['The monthly rent on a shed', '$'], ['The number of workers at a mill', '']]);
    return num(s, m, 'Percent change and sale price', L, t[0] + (up ? ' goes up' : ' goes down') + ' from ' + t[1] + A + ' to ' + t[1] + B + '. What is the percent ' + (up ? 'increase' : 'decrease') + '?', p, [Math.round(d / B * 100), d, 100 - p, p + 5, p - 5], pct,
      'The change is ' + d + '. Compare it with the first number: ' + d + ' ÷ ' + A + ' = ' + p / 100 + ', which is ' + p + '%.', { step: 5 });
  }],
  originalPrice: [3, function (s, m, L) {
    var p = P([10, 20, 25, 30, 40, 50, 60]), o = 20 * R(2, 15), c = o * (100 - p) / 100, t = P(['saw', 'coat', 'tent', 'watch', 'heater', 'phone']);
    return num(s, m, 'Working back from a percent', L, 'After a ' + p + '% discount, a ' + t + ' costs $' + c + '. What was the regular price?', o * 100, [Math.round(c * (100 + p)), (c + p) * 100, c * 100, (o + 20) * 100, (o - 10) * 100], usd,
      'The sale price is ' + (100 - p) + '% of the regular price. $' + c + ' ÷ ' + (100 - p) / 100 + ' = $' + o + '. Check: ' + p + '% of $' + o + ' is $' + (o - c) + ', and $' + o + ' - $' + (o - c) + ' = $' + c + '.', { step: 500 });
  }],
  interest: [2, function (s, m, L) {
    var A = 100 * R(3, 50), r = R(2, 8), t = R(2, 5), y = A * r / 100, I = y * t;
    return num(s, m, 'Simple interest', L, usd(A * 100) + ' is put in a savings account that pays ' + r + '% simple interest each year. How much interest does it earn in ' + t + ' years?', I * 100, [y * 100, (A + I) * 100, y * (t + 1) * 100, I * 1000], usd,
      'Interest = amount × rate × years. ' + r + '% of ' + usd(A * 100) + ' is ' + usd(y * 100) + ' a year. ' + usd(y * 100) + ' × ' + t + ' = ' + usd(I * 100) + '.', { step: 1000 });
  }],
  interestRate: [3, function (s, m, L) {
    var A = 100 * R(3, 40), r = R(2, 9), t = R(2, 5), I = A * r * t / 100;
    return num(s, m, 'Simple interest', L, 'A loan of ' + usd(A * 100) + ' costs ' + usd(I * 100) + ' in simple interest over ' + t + ' years. What is the yearly interest rate?', r, [r * t, r + 1, r - 1, r + t], pct,
      usd(I * 100) + ' ÷ ' + t + ' years = ' + usd(I * 100 / t) + ' a year. ' + usd(I * 100 / t) + ' ÷ ' + usd(A * 100) + ' = ' + r / 100 + ', which is ' + r + '%.');
  }],
  distance: [1, function (s, m, L) {
    var half = rnd() < .5, v = half ? 10 * R(3, 6) : 5 * R(6, 13), h = R(2, 6), t = h + (half ? .5 : 0), d = v * t, w = P(['truck', 'bus', 'train', 'car']);
    return num(s, m, 'Rate, time and distance', half ? 2 : L, 'A ' + w + ' travels at a steady ' + v + ' miles an hour for ' + h + (half ? ' 1/2' : '') + ' hours. How far does it go?', d, [v * h, v * (h + 1), v + h, d + 10, d - v / 5], u('mile', 'miles'),
      'Distance = speed × time. ' + (half ? v + ' × ' + h + ' = ' + v * h + ', and half an hour adds ' + v / 2 + '. ' + v * h + ' + ' + v / 2 + ' = ' + d : v + ' × ' + h + ' = ' + d) + ' miles.');
  }],
  twoLegs: [3, function (s, m, L) {
    var a = 5 * R(6, 13), b; do { b = 5 * R(6, 13); } while (b === a); var t = R(1, 5), r = R(1, 5), w = P(NAMES);
    return num(s, m, 'Rate, time and distance', L, w + ' drives ' + a * t + ' miles at ' + a + ' miles an hour. Then ' + w + ' drives ' + b * r + ' miles at ' + b + ' miles an hour. How long does the whole drive take?', t + r, [t, r, t + r + 1, Math.abs(t - r), t * r], u('hour', 'hours'),
      'Time = distance ÷ speed. ' + a * t + ' ÷ ' + a + ' = ' + t + '. ' + b * r + ' ÷ ' + b + ' = ' + r + '. ' + t + ' + ' + r + ' = ' + (t + r) + ' hours.');
  }],
  apart: [2, function (s, m, L) {
    var a = 5 * R(6, 13), b; do { b = 5 * R(6, 13); } while (b === a); var t = R(2, 5);
    return num(s, m, 'Rate, time and distance', L, 'Two trucks leave the same yard at the same time and drive in opposite directions. One goes ' + a + ' miles an hour. The other goes ' + b + ' miles an hour. How far apart are they after ' + t + ' hours?', (a + b) * t, [Math.abs(a - b) * t, a + b, a * t, b * t, (a + b) * (t + 1)], u('mile', 'miles'),
      'They move apart ' + a + ' + ' + b + ' = ' + (a + b) + ' miles each hour. ' + (a + b) + ' × ' + t + ' = ' + (a + b) * t + ' miles.');
  }],
  together: [3, function (s, m, L) {
    var z = P([[3, 6, 2], [4, 12, 3], [6, 12, 4], [10, 15, 6], [5, 20, 4], [12, 24, 8], [20, 30, 12], [15, 30, 10], [9, 18, 6], [8, 24, 6], [10, 40, 8], [12, 36, 9], [30, 60, 20], [21, 28, 12], [18, 36, 12]]), f = rnd() < .5, a = f ? z[0] : z[1], b = f ? z[1] : z[0], x = z[2];
    var t = P([['One pump can empty a pool', 'A second pump can empty it', 'pumps'], ['One machine can fill an order', 'A second machine can fill it', 'machines'], ['One worker can clean a shop', 'A second worker can clean it', 'workers']]), un = P(['hours', 'minutes']);
    return num(s, m, 'Work problems', L, t[0] + ' in ' + a + ' ' + un + '. ' + t[1] + ' in ' + b + ' ' + un + '. How long will the job take if both ' + t[2] + ' work together?', x, [a + b, (a + b) / 2, Math.abs(a - b), Math.min(a, b) / 2, x + 1], u(un.slice(0, -1), un),
      'In one ' + un.slice(0, -1) + ' the two finish 1/' + a + ' + 1/' + b + ' = 1/' + x + ' of the job. So the whole job takes ' + x + ' ' + un + '.');
  }],
  crewDays: [3, function (s, m, L) {
    var n, d, k, x; do { n = R(2, 10); d = R(3, 12); k = R(2, 12); x = n * d / k; } while (k === n || x !== Math.round(x) || x < 2 || x > 30);
    var t = P(['paint a school', 'build a wall', 'lay a floor', 'clear a field']);
    return num(s, m, 'Work problems', L, n + ' workers can ' + t + ' in ' + d + ' days. At the same pace, how many days would ' + k + ' workers need?', x, [d * k / n, d + n - k, d - n + k, d, x + 1], u('day', 'days'),
      'The job is ' + n + ' × ' + d + ' = ' + n * d + ' worker-days. ' + n * d + ' ÷ ' + k + ' workers = ' + x + ' days.');
  }],
  overtime: [2, function (s, m, L) {
    var r = 2 * R(6, 14), o = R(2, 10), h = 40 + o, x = 40 * r + o * r * 1.5, w = P(NAMES);
    return num(s, m, 'Multi-step word problems', L, w + ' earns $' + r + ' an hour for the first 40 hours in a week and $' + r * 1.5 + ' for each hour over 40. How much does ' + w + ' earn for a ' + h + '-hour week?', x * 100, [r * h * 100, h * r * 150, 4000 * r, (40 * r + o * r * 2) * 100], usd,
      '40 × $' + r + ' = ' + usd(4000 * r) + '. The extra ' + o + ' hours pay ' + o + ' × $' + r * 1.5 + ' = $' + o * r * 1.5 + '. Together: ' + usd(x * 100) + '.', { step: 1000 });
  }],
  boards: [2, function (s, m, L) {
    var p, f; do { p = P([6, 8, 9, 15, 16, 18, 24, 30]); f = R(4, 20); } while (12 * f % p || 12 * f / p < 3 || 12 * f / p === f);
    var x = 12 * f / p, t = P(['board', 'pipe', 'rope']);
    return num(s, m, 'Units and measurement', L, 'A ' + t + ' is ' + f + ' feet long. How many ' + p + '-inch pieces can be cut from it with nothing left over?', x, [f, x + 1, x - 1, x * 2, x / 2, 10 * f / p], u('piece', 'pieces'),
      'Change feet to inches: ' + f + ' × 12 = ' + 12 * f + '. Then ' + 12 * f + ' ÷ ' + p + ' = ' + x + ' pieces.');
  }],
  fence: [2, function (s, m, L) {
    var w = R(10, 40), l = w + R(5, 30), c = R(3, 12), P2 = 2 * (l + w), t = P(['yard', 'garden', 'dog run', 'storage lot']);
    return num(s, m, 'Perimeter, area and cost', L, 'A ' + t + ' is a rectangle ' + l + ' feet long and ' + w + ' feet wide. Fence costs $' + c + ' a foot. How much does it cost to fence all four sides?', P2 * c * 100, [(l + w) * c * 100, (2 * l + w) * c * 100, P2 * 100, l * w * 100], usd,
      'All four sides: ' + l + ' + ' + w + ' + ' + l + ' + ' + w + ' = ' + P2 + ' feet. ' + P2 + ' × $' + c + ' = ' + usd(P2 * c * 100) + '.', { step: 2000 });
  }],
  carpet: [3, function (s, m, L) {
    var a = 3 * R(3, 6), b = 3 * R(3, 8), c = R(8, 30), y = a * b / 9;
    return num(s, m, 'Perimeter, area and cost', L, 'A room is ' + a + ' feet by ' + b + ' feet. Carpet costs $' + c + ' a square yard. How much does carpet for the whole floor cost? (1 square yard = 9 square feet)', y * c * 100, [a * b * c * 100, a * b / 3 * c * 100, 2 * (a + b) * c * 100, a * b * 100], usd,
      a + ' × ' + b + ' = ' + a * b + ' square feet. ' + a * b + ' ÷ 9 = ' + y + ' square yards. ' + y + ' × $' + c + ' = ' + usd(y * c * 100) + '.', { step: 1000 });
  }],
  clockTime: [2, function (s, m, L) {
    function T(x) { var h = Math.floor(x / 60) % 24, k = x % 60; return (h % 12 || 12) + ':' + ('0' + k).slice(-2) + (h < 12 ? ' a.m.' : ' p.m.'); }
    var sh = R(6, 13), sm = 5 * R(5, 11), dh = R(1, 4), dm = 5 * R(13 - sm / 5, 11), S = sh * 60 + sm, E = S + dh * 60 + dm, t = P(['A shift', 'A class', 'A bus trip', 'A meeting']);
    return strs(s, m, 'Time and money', L, t + ' starts at ' + T(S) + ' and lasts ' + dh + (dh > 1 ? ' hours ' : ' hour ') + dm + ' minutes. When does it end?', T(E), shuf([T(E - 60), T(E + 60), T(E + 10), T(E - 10), T(E - 5)]),
      'First add the ' + (dh > 1 ? dh + ' hours' : 'hour') + ' to get ' + T(S + dh * 60).slice(0, -1) + '. Then add ' + dm + ' minutes. ' + sm + ' + ' + dm + ' = ' + (sm + dm) + ' minutes, which is 1 hour ' + (sm + dm - 60) + (sm + dm === 61 ? ' minute' : ' minutes') + '. The end time is ' + T(E));
  }],
  unitPrice: [1, function (s, m, L) {
    var n = R(3, 12), c = 25 * R(3, 40), t = P([['quarts of oil', 'quart'], ['cans of soup', 'can'], ['pounds of nails', 'pound'], ['feet of cable', 'foot']]);
    return num(s, m, 'One-step word problems', L, n + ' ' + t[0] + ' cost ' + usd(n * c) + '. What does 1 ' + t[1] + ' cost?', c, [c + 25, c - 25, c * 2, c + 50, c + 100], usd,
      'Divide the total by the number: ' + usd(n * c) + ' ÷ ' + n + ' = ' + usd2(c) + '.', { step: 25, min: 25 });
  }],
  fuel: [2, function (s, m, L) {
    var g = R(12, 30), a = R(3, 9), b; do { b = R(5, 16); } while (b === a);
    return num(s, m, 'Ratio and proportion', L, 'A van goes ' + a * g + ' miles on ' + a + ' gallons of gas. At that rate, how many gallons does it need to go ' + b * g + ' miles?', b, [g, b + 1, b - 1, a + b, b + 2], u('gallon', 'gallons'),
      a * g + ' ÷ ' + a + ' = ' + g + ' miles on each gallon. ' + b * g + ' ÷ ' + g + ' = ' + b + ' gallons.');
  }],
  fillTank: [2, function (s, m, L) {
    var r = R(4, 15), t = R(6, 25), g = 5 * R(3, 20), V = g + r * t;
    return num(s, m, 'Multi-step word problems', L, 'A tank holds ' + V + ' gallons. It already has ' + g + ' gallons in it. A hose adds ' + r + ' gallons a minute. How many minutes will it take to fill the tank?', t, [V / r, (V + g) / r, Math.round(V / r), t + 2, t - 1, V - g], u('minute', 'minutes'),
      'It needs ' + V + ' - ' + g + ' = ' + r * t + ' more gallons. ' + r * t + ' ÷ ' + r + ' = ' + t + ' minutes.');
  }]
};

/* ---------------- MATHEMATICS KNOWLEDGE ---------------- */
function neg(n) { return n < 0 ? '(' + n + ')' : String(n); }
function lin(b, v) { return b === 0 ? '' : (b < 0 ? ' - ' : ' + ') + (v && Math.abs(b) === 1 ? '' : Math.abs(b)) + (v || ''); }
function quad(b, c) { return 'x²' + lin(b, 'x') + lin(c); }
function X(n) { return (n === 1 ? '' : n === -1 ? '-' : n) + 'x'; }
function nz(a, b) { var x; do { x = R(a, b); } while (!x); return x; }
var N1 = { min: -999 };
var MK = {
  orderOps: [1, function (s, m, L) {
    var a = R(3, 20), b = R(2, 9), c = R(2, 9), two = rnd() < .5, d = two ? R(2, b * c - 1) : 0;
    var x = two ? b * c - d + a : a + b * c, q = two ? a + ' + ' + b + ' × ' + c + ' - ' + d : a + ' + ' + b + ' × ' + c;
    return num(s, m, 'Order of operations', L, 'What is the value of ' + q + '?', x, [(a + b) * c - d, a * b + c - d, a + b + c - d, x + b], plain,
      'Multiply before you add or subtract. ' + b + ' × ' + c + ' = ' + b * c + '. Then ' + a + ' + ' + b * c + (two ? ' - ' + d : '') + ' = ' + x + '.', N1);
  }],
  orderOps2: [2, function (s, m, L) {
    var a = R(2, 5), c = R(1, 6), k = R(2, 5), b = c + k, d = R(1, 20), x = a * k * k + d;
    return num(s, m, 'Order of operations', L, 'What is the value of ' + a + ' × (' + b + ' - ' + c + ')² + ' + d + '?', x, [a * k * a * k + d, a * k * 2 + d, a * (b * b - c) + d, a * (k * k + d), a * k + d], plain,
      'Parentheses first: ' + b + ' - ' + c + ' = ' + k + '. Then the exponent: ' + k + '² = ' + k * k + '. Then ' + a + ' × ' + k * k + ' = ' + a * k * k + '. Last, add ' + d + ': ' + x + '.');
  }],
  signedAdd: [1, function (s, m, L) {
    var a, b, sub, x; do { a = nz(-20, 20); b = nz(-20, a > 0 ? -1 : 20); sub = rnd() < .5; x = sub ? a - b : a + b; } while (!x); var y = sub ? a + b : a - b;
    return num(s, m, 'Signed numbers', L, 'What is ' + a + (sub ? ' - ' : ' + ') + neg(b) + '?', x, [y, -x, -y, x + 2], plain,
      sub ? 'Taking away a number is the same as adding its opposite: ' + a + ' + ' + neg(-b) + ' = ' + x + '.' : (a < 0) === (b < 0) ? 'Both numbers have the same sign. Add them and keep the sign: ' + x + '.' : 'The signs differ. Take the smaller size from the larger, and keep the sign of the larger. The answer is ' + x + '.', N1);
  }],
  signedMul: [1, function (s, m, L) {
    var a = R(2, 12) * P([-1, -1, 1]), b = R(2, 12) * (a > 0 ? -1 : P([-1, 1])), div = rnd() < .5, x = div ? a : a * b, t = div ? [a * b, b] : [a, b];
    return num(s, m, 'Signed numbers', L, 'What is ' + neg(t[0]) + (div ? ' ÷ ' : ' × ') + neg(t[1]) + '?', x, [-x, t[0] + t[1], t[0] - t[1], x > 0 ? x + 2 : x - 2], plain,
      (t[0] < 0) === (t[1] < 0) ? 'The two signs are the same, so the answer is positive: ' + x + '.' : 'The two signs are different, so the answer is negative: ' + x + '.', N1);
  }],
  power: [1, function (s, m, L) {
    var z = P([[2, 3], [2, 4], [2, 5], [2, 6], [2, 7], [3, 3], [3, 4], [4, 3], [5, 3], [5, 4], [6, 3], [10, 3], [10, 4], [7, 3], [8, 2], [9, 2], [11, 2], [12, 2], [13, 2], [15, 2]]), b = z[0], e = z[1], x = Math.pow(b, e);
    return num(s, m, 'Exponents', L, 'What is the value of ' + b + sup(e) + '?', x, [b * e, x / b, x * b, b + e, x + b], plain,
      'The exponent tells how many times to use ' + b + ' as a factor: ' + Array(e + 1).join(b + ' × ').slice(0, -3) + ' = ' + com(x) + '.');
  }],
  powerRule: [2, function (s, m, L) {
    var b = R(2, 5), a = b + R(1, 5), k = R(0, 2), v = P(['x', 'y', 'n']), e = [a + b, a - b, a * b][k];
    var q = [v + sup(a) + ' × ' + v + sup(b), v + sup(a) + ' ÷ ' + v + sup(b), '(' + v + sup(a) + ')' + sup(b)][k];
    function T(n) { return n === 1 ? v : v + sup(n); }
    return strs(s, m, 'Exponents', L, 'Which is the same as ' + q + '?', T(e), shuf([a + b, a - b, a * b]).filter(function (n) { return n !== e; }).concat([e + 1, e + 2, e + 3]).map(T),
      [' When you multiply powers of the same base, add the exponents: ' + a + ' + ' + b, 'When you divide powers of the same base, subtract the exponents: ' + a + ' - ' + b, 'When you raise a power to a power, multiply the exponents: ' + a + ' × ' + b][k].trim() + ' = ' + e + '.');
  }],
  root: [1, function (s, m, L) {
    var a = R(4, 15), b = R(2, 12), two = rnd() < .5 && a !== b, x = two ? a + b : a;
    return num(s, m, 'Square roots', two ? 2 : L, 'What is the value of √' + a * a + (two ? ' + √' + b * b : '') + '?', x, two ? [a * a + b * b, a * b, Math.abs(a - b), x + 1, x - 1] : [a * a / 2, a + 1, a - 1, a * 2], plain,
      two ? a + ' × ' + a + ' = ' + a * a + ' and ' + b + ' × ' + b + ' = ' + b * b + ', so the roots are ' + a + ' and ' + b + '. ' + a + ' + ' + b + ' = ' + x + '.' : a + ' × ' + a + ' = ' + a * a + ', so the square root of ' + a * a + ' is ' + a + '.', { step: 1 });
  }],
  simplifyRoot: [3, function (s, m, L) {
    var k = R(2, 7), r = P([2, 3, 5, 6, 7]), n = k * k * r, all = [[k * k, r], [k + 1, r], [k * r, r], [k + 2, r], [k * 2, r], [k * 2 + 1, r], [k * 3, r]]; if (r !== k && k !== 4) all.unshift([r, k]);
    return strs(s, m, 'Square roots', L, 'Write √' + n + ' in simplest form.', k + '√' + r, shuf(all.slice(0, 4)).concat(all.slice(4)).filter(function (z) { return z[0] * z[0] * z[1] !== n; }).map(function (z) { return z[0] + '√' + z[1]; }),
      n + ' = ' + k * k + ' × ' + r + ', and the square root of ' + k * k + ' is ' + k + '. So √' + n + ' = ' + k + '√' + r + '.');
  }],
  fracToDec: [1, function (s, m, L) {
    var z = P([[1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 8], [3, 8], [5, 8], [7, 8], [3, 10], [7, 10], [1, 20], [3, 20], [7, 20], [9, 20], [11, 20], [13, 20], [2, 25], [4, 25], [7, 25], [9, 50], [11, 50]]), x = z[0] / z[1];
    return num(s, m, 'Fractions, decimals and percents', L, 'What is ' + z[0] + '/' + z[1] + ' as a decimal?', x, [1 - x, x / 10, z[0] / 10, z[1] / 100, x * 2, +(x + .1).toFixed(4)].map(function (v) { return +v.toFixed(4); }), String,
      'A fraction is a division problem. ' + z[0] + ' ÷ ' + z[1] + ' = ' + x + '.', { dec: true, min: .001, step: .01 });
  }],
  percentToFrac: [1, function (s, m, L) {
    var p = P([5, 10, 12, 15, 20, 24, 25, 30, 35, 36, 40, 44, 45, 48, 55, 60, 65, 70, 75, 80, 85, 90, 95]), g = gcd(p, 100);
    return frac(s, m, 'Fractions, decimals and percents', L, 'What is ' + p + '% as a fraction in lowest terms?', [p, 100], [[100 - p, 100], [1, p], [p, 1000], [p / g + 1, 100 / g]],
      'Percent means out of 100. ' + p + '/100, with top and bottom divided by ' + g + ', is ' + fr(p, 100) + '.', true);
  }],
  fracAdd: [2, function (s, m, L) {
    var b, d, a, c, D, sub, t; do { b = P([2, 3, 4, 5, 6, 8, 10, 12]); d = P([2, 3, 4, 5, 6, 8, 10, 12]); a = R(1, b - 1); c = R(1, d - 1); D = lcm(b, d); t = a * D / b - c * D / d; } while (b === d || D > 40 || gcd(a, b) > 1 || gcd(c, d) > 1 || t === 0);
    sub = rnd() < .4 && t > 0; var A = a * D / b, C = c * D / d, n = sub ? A - C : A + C;
    return frac(s, m, 'Adding and subtracting fractions', L, 'What is ' + a + '/' + b + (sub ? ' - ' : ' + ') + c + '/' + d + '?', [n, D], [sub ? [a - c, Math.abs(b - d)] : [a + c, b + d], [sub ? Math.abs(a - c) : a + c, D], [n + 1, D], [n, D * 2], [n - 1, D]],
      'Use the common bottom number ' + D + ': ' + A + '/' + D + (sub ? ' - ' : ' + ') + C + '/' + D + ' = ' + n + '/' + D + (fr(n, D) === n + '/' + D ? '' : ', which is ' + fr(n, D)) + '.');
  }],
  fracMul: [2, function (s, m, L) {
    var b, d, a, c, div = rnd() < .5; do { b = R(2, 9); d = R(2, 9); a = R(1, b - 1); c = R(1, d - 1); } while (gcd(a, b) > 1 || gcd(c, d) > 1 || (a === c && b === d));
    var x = div ? [a * d, b * c] : [a * c, b * d], y = div ? [a * c, b * d] : [a * d, b * c];
    return frac(s, m, 'Multiplying and dividing fractions', L, 'What is ' + a + '/' + b + (div ? ' ÷ ' : ' × ') + c + '/' + d + '?', x, [y, [y[1], y[0]], [a + c, b + d], [x[0] + 1, x[1]]],
      (div ? 'Flip the second fraction and multiply: ' + a + '/' + b + ' × ' + d + '/' + c + ' = ' : 'Multiply the tops, then the bottoms: ') + x[0] + '/' + x[1] + (fr(x[0], x[1]) === x[0] + '/' + x[1] ? '' : ', which is ' + fr(x[0], x[1])) + '.');
  }],
  equation1: [1, function (s, m, L) {
    var v = P(['x', 'n', 'y']), k = R(0, 2), a = R(3, 12), x = R(2, 15), f = u2(v);
    if (k === 0) return num(s, m, 'One-step equations', L, 'If ' + v + ' + ' + a + ' = ' + (x + a) + ', what is ' + v + '?', x, [x + 2 * a, x + a, x + 1, x - 1], f, 'Take ' + a + ' from both sides: ' + (x + a) + ' - ' + a + ' = ' + x + '.');
    if (k === 1) return num(s, m, 'One-step equations', L, 'If ' + a + v + ' = ' + a * x + ', what is ' + v + '?', x, [a * x - a, a * x + a, x + 1, x - 1], f, 'Divide both sides by ' + a + ': ' + a * x + ' ÷ ' + a + ' = ' + x + '.');
    return num(s, m, 'One-step equations', L, 'If ' + v + ' ÷ ' + a + ' = ' + x + ', what is ' + v + '?', a * x, [a + x, x, a * x + a, a * x - a], f, 'Multiply both sides by ' + a + ': ' + x + ' × ' + a + ' = ' + a * x + '.');
  }],
  equation2: [2, function (s, m, L) {
    var a = R(2, 9), x = nz(-6, 12), b = nz(-15, 15), c = a * x + b, v = P(['x', 'n', 'y']);
    return num(s, m, 'Two-step equations', L, 'Solve for ' + v + ': ' + a + v + lin(b) + ' = ' + c, x, [(c + b) / a, c - b, -x, x + 1, x - 2], u2(v),
      (b > 0 ? 'Take ' + b + ' from' : 'Add ' + -b + ' to') + ' both sides: ' + a + v + ' = ' + a * x + '. Then divide by ' + a + ': ' + v + ' = ' + x + '.', { min: -999, step: 1 });
  }],
  equationBoth: [3, function (s, m, L) {
    var c = R(2, 6), k = R(2, 6), a = c + k, x = nz(-5, 10), b = nz(-12, 12), d = k * x + b; if (!d) { b += 1; d += 1; if (!b) { b += 1; d += 1; } }
    return num(s, m, 'Equations with x on both sides', L, 'Solve for x: ' + a + 'x' + lin(b) + ' = ' + c + 'x' + lin(d), x, [(d - b) / (a + c), (d + b) / k, -x, x + 1, x - 1], u2('x'),
      'Take ' + c + 'x from both sides: ' + k + 'x' + lin(b) + ' = ' + d + '. Then ' + k + 'x = ' + k * x + ', so x = ' + x + '.', { min: -999, step: 1 });
  }],
  inequality: [2, function (s, m, L) {
    var ng = rnd() < .5, a = R(2, 8), x = nz(-6, 9), b = nz(-12, 12), lt = rnd() < .5, A = ng ? -a : a, c = A * x + b, o = lt ? '<' : '>', w = ng ? (lt ? '>' : '<') : o, f = w === '<' ? '>' : '<';
    return strs(s, m, 'Inequalities', ng ? 3 : L, 'Solve: ' + A + 'x' + lin(b) + ' ' + o + ' ' + c, 'x ' + w + ' ' + x, shuf(['x ' + f + ' ' + x, 'x ' + w + ' ' + -x, 'x ' + f + ' ' + -x, 'x ' + w + ' ' + (x + a)]),
      (b > 0 ? 'Take ' + b + ' from' : 'Add ' + -b + ' to') + ' both sides: ' + A + 'x ' + o + ' ' + A * x + '. Divide by ' + A + (ng ? '. Dividing by a negative number turns the sign around' : '') + ': x ' + w + ' ' + x + '.');
  }],
  evaluate: [2, function (s, m, L) {
    var a = R(2, 5), b = nz(-9, 9), x = nz(-5, 6), v = a * x * x + b * x;
    return num(s, m, 'Working out expressions', L, 'If x = ' + x + ', what is the value of ' + a + 'x²' + lin(b, 'x') + '?', v, [a * a * x * x + b * x, 2 * a * x + b * x, a * x * x - b * x, -a * x * x + b * x, a * x * x], plain,
      'x² = ' + x * x + ', and ' + a + ' × ' + x * x + ' = ' + a * x * x + '. ' + b + ' × ' + neg(x) + ' = ' + b * x + '. ' + a * x * x + ' + ' + neg(b * x) + ' = ' + v + '.', N1);
  }],
  foil: [3, function (s, m, L) {
    var a, b; do { a = nz(-9, 9); b = nz(-9, 9); } while (a === b);
    return strs(s, m, 'Multiplying expressions', L, 'Multiply: (x' + lin(a) + ')(x' + lin(b) + ')', quad(a + b, a * b), [quad(a + b, -a * b), quad(0, a * b), quad(-(a + b), a * b), quad(a * b, a + b), quad(a + b + 1, a * b), quad(a - b, a * b), quad(a + b, a * b + 1)],
      'Multiply each part by each part: x², then ' + X(a) + ' and ' + X(b) + (a + b ? ', which add to ' + X(a + b) : ', which cancel') + ', then ' + neg(a) + ' × ' + neg(b) + ' = ' + a * b + '.');
  }],
  lineAngle: [1, function (s, m, L) {
    var sq = rnd() < .35, W = sq ? 90 : 180, a = sq ? R(12, 78) : R(25, 155); if (a * 2 === W) a++;
    return num(s, m, 'Angles', L, sq ? 'Two angles together make a right angle. One of them is ' + a + '°. How large is the other?' : 'Two angles together make a straight line. One of them is ' + a + '°. How large is the other?', W - a, [a, sq ? 180 - a : 360 - a, W - a + 10, W - a - 10, sq ? 90 + a : 90 - a], function (v) { return v + '°'; },
      (sq ? 'A right angle is 90°. 90 - ' : 'A straight line is 180°. 180 - ') + a + ' = ' + (W - a) + '.');
  }],
  triangleAngle: [1, function (s, m, L) {
    var a = R(25, 85), b = R(25, 85); return num(s, m, 'Triangles', L, 'Two angles of a triangle are ' + a + '° and ' + b + '°. How large is the third angle?', 180 - a - b, [a + b, 180 - a, 180 - b, 190 - a - b, 170 - a - b], function (v) { return v + '°'; },
      'The three angles of a triangle add up to 180°. ' + a + ' + ' + b + ' = ' + (a + b) + ', and 180 - ' + (a + b) + ' = ' + (180 - a - b) + '.', { step: 5 });
  }],
  rightTriangle: [2, function (s, m, L) {
    var z = P([[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10], [9, 12, 15], [12, 16, 20], [10, 24, 26], [15, 20, 25], [7, 24, 25], [18, 24, 30], [20, 21, 29]]), un = P(['feet', 'inches', 'meters']), a = z[0], b = z[1], c = z[2]; if (rnd() < .5) { a = z[1]; b = z[0]; }
    if (rnd() < .5) return num(s, m, 'Triangles', L, 'The two short sides of a right triangle are ' + a + ' ' + un + ' and ' + b + ' ' + un + '. How long is the longest side?', c, [a + b, c + 1, c - 1, c + 2, Math.abs(a - b)], u(un.slice(0, -1), un), 'In a right triangle, a² + b² = c². ' + a * a + ' + ' + b * b + ' = ' + c * c + ', and √' + c * c + ' = ' + c + '.', { step: 1, min: Math.max(a, b) + .5 });
    return num(s, m, 'Triangles', 3, 'The longest side of a right triangle is ' + c + ' ' + un + '. One short side is ' + a + ' ' + un + '. How long is the other short side?', b, [c - a, b + 1, b - 1, b + 2], u(un.slice(0, -1), un), 'In a right triangle, a² + b² = c². ' + c * c + ' - ' + a * a + ' = ' + b * b + ', and √' + b * b + ' = ' + b + '.', { step: 1 });
  }],
  triangleArea: [1, function (s, m, L) {
    var b = 2 * R(2, 12), h = R(3, 15), un = P(['inches', 'feet', 'centimeters']);
    return num(s, m, 'Area', L, 'A triangle has a base of ' + b + ' ' + un + ' and a height of ' + h + ' ' + un + '. What is its area?', b * h / 2, [b * h, b + h, b * h / 4, b * h / 2 + b], function (v) { return v + ' square ' + un; },
      'Area of a triangle = 1/2 × base × height. ' + b + ' × ' + h + ' = ' + b * h + ', and half of that is ' + b * h / 2 + '.');
  }],
  rectangleSide: [2, function (s, m, L) {
    var w = R(3, 15), l = w + R(1, 12), p = 2 * (l + w), un = P(['feet', 'inches', 'meters']);
    return num(s, m, 'Perimeter', L, 'The perimeter of a rectangle is ' + p + ' ' + un + '. Its length is ' + l + ' ' + un + '. What is its width?', w, [p - l, p - 2 * l, p / 2, l, w + 1], u(un === 'feet' ? 'foot' : un === 'inches' ? 'inch' : 'meter', un),
      'The two lengths use 2 × ' + l + ' = ' + 2 * l + '. ' + p + ' - ' + 2 * l + ' = ' + 2 * w + ' is left for two widths. ' + 2 * w + ' ÷ 2 = ' + w + '.');
  }],
  squareArea: [2, function (s, m, L) {
    var a = R(3, 15), un = P(['feet', 'inches', 'meters']); if (a === 4) a = 5;
    return num(s, m, 'Area', L, 'The perimeter of a square is ' + 4 * a + ' ' + un + '. What is its area?', a * a, [4 * a, 2 * a, a * a * 2, (a + 1) * (a + 1), a * 8], function (v) { return v + ' square ' + un; },
      'A square has four equal sides. ' + 4 * a + ' ÷ 4 = ' + a + '. The area is ' + a + ' × ' + a + ' = ' + a * a + '.');
  }],
  boxVolume: [1, function (s, m, L) {
    var a = R(2, 12), b = R(2, 10), c = R(2, 9), un = P(['feet', 'inches', 'meters']), x = a * b * c;
    return num(s, m, 'Volume', L, 'A box is ' + a + ' ' + un + ' long, ' + b + ' ' + un + ' wide and ' + c + ' ' + un + ' high. What is its volume?', x, [a + b + c, a * b, 2 * (a * b + a * c + b * c), x * 2, x + a * b], function (v) { return com(v) + ' cubic ' + un; },
      'Volume = length × width × height. ' + a + ' × ' + b + ' = ' + a * b + ', and ' + a * b + ' × ' + c + ' = ' + com(x) + '.');
  }],
  circumference: [2, function (s, m, L) {
    var r = R(3, 15), dia = rnd() < .5, un = P(['inches', 'feet', 'centimeters']);
    return num(s, m, 'Circles', L, 'A circle has a ' + (dia ? 'diameter' : 'radius') + ' of ' + (dia ? 2 * r : r) + ' ' + un + '. What is its circumference? Leave π in your answer.', 2 * r, [r, r * r, 4 * r, 2 * r + 2], function (v) { return (v === 1 ? '' : v) + 'π ' + un; },
      'Circumference = π × diameter. ' + (dia ? 'The diameter is ' + 2 * r : 'The diameter is 2 × ' + r + ' = ' + 2 * r) + ', so the circumference is ' + 2 * r + 'π ' + un + '.');
  }],
  circleArea: [2, function (s, m, L) {
    var r = R(3, 12), un = P(['inches', 'feet', 'meters']);
    if (rnd() < .5) return num(s, m, 'Circles', L, 'A circle has a radius of ' + r + ' ' + un + '. What is its area? Leave π in your answer.', r * r, [2 * r, r, 4 * r, r * r * 4, r * r + r], function (v) { return v + 'π square ' + un; }, 'Area of a circle = π × radius × radius. ' + r + ' × ' + r + ' = ' + r * r + ', so the area is ' + r * r + 'π square ' + un + '.');
    r = P([2, 3, 4, 5, 6, 10, 20]); var a = Math.round(314 * r * r), D = function (v) { return com(v / 100) + ' square ' + un; };
    return num(s, m, 'Circles', L, 'A circle has a radius of ' + r + ' ' + un + '. What is its area? Use 3.14 for π.', a, [Math.round(314 * 2 * r), 314 * r, a * 4, a * 2, 314 * (r + 1) * (r + 1)], D, 'Area of a circle = π × radius × radius. ' + r + ' × ' + r + ' = ' + r * r + '. 3.14 × ' + r * r + ' = ' + com(a / 100) + '.');
  }],
  cylinder: [3, function (s, m, L) {
    var r = R(2, 8), h = R(3, 12), un = P(['inches', 'feet', 'centimeters']), x = r * r * h;
    return num(s, m, 'Volume', L, 'A cylinder has a radius of ' + r + ' ' + un + ' and a height of ' + h + ' ' + un + '. What is its volume? Leave π in your answer.', x, [2 * r * h, r * h, r * r, 4 * x, r * h * h], function (v) { return com(v) + 'π cubic ' + un; },
      'Volume = π × radius × radius × height. ' + r + ' × ' + r + ' × ' + h + ' = ' + com(x) + ', so the volume is ' + com(x) + 'π cubic ' + un + '.');
  }],
  probability: [1, function (s, m, L) {
    var a = R(2, 8), b = R(2, 8), c = R(2, 7); if (a === b) b++; var t = a + b + c, not = rnd() < .4, k = not ? b + c : a;
    return frac(s, m, 'Probability', not ? 2 : L, 'A bag holds ' + a + ' red, ' + b + ' blue and ' + c + ' green marbles. You pick one without looking. What is the chance that it is ' + (not ? 'not ' : '') + 'red?', [k, t], [[t - k, t], [k, t + k], [a, b + c], [b, t], [1, t]],
      'There are ' + a + ' + ' + b + ' + ' + c + ' = ' + t + ' marbles. ' + k + ' of them are ' + (not ? 'not ' : '') + 'red. The chance is ' + k + '/' + t + (fr(k, t) === k + '/' + t ? '' : ', or ' + fr(k, t)) + '.', true);
  }],
  dice: [2, function (s, m, L) {
    var n = R(2, 12), k = 6 - Math.abs(n - 7);
    return frac(s, m, 'Probability', 3, 'You roll two fair six-sided number cubes. What is the chance that the two numbers add up to ' + n + '?', [k, 36], [[1, 12], [n, 36], [1, 11], [k + 1, 36], [k, 12]],
      'Two cubes can land in 6 × 6 = 36 ways. ' + (k === 1 ? 'Only 1 of them adds' : k + ' of them add') + ' up to ' + n + '. The chance is ' + k + '/36' + (fr(k, 36) === k + '/36' ? '' : ', or ' + fr(k, 36)) + '.', true);
  }],
  scientific: [2, function (s, m, L) {
    var d = R(11, 99), e = R(3, 6), k; if (d % 10 === 0) d++; k = d * Math.pow(10, e - 1); function T(x, n) { return x / 10 + ' × 10' + sup(n); }
    if (rnd() < .5) return num(s, m, 'Scientific notation', L, 'Write ' + T(d, e) + ' as an ordinary number.', k, [k / 10, k * 10, k / 100], plain, 'Move the decimal point ' + e + ' places to the right: ' + com(k) + '.', { step: k / 10 });
    return strs(s, m, 'Scientific notation', L, 'Write ' + com(k) + ' in scientific notation.', T(d, e), shuf([T(d, e - 1), T(d, e + 1), T(d, e + 2)]), 'Put the decimal point after the first digit: ' + d / 10 + '. It moved ' + e + ' places, so the power of 10 is ' + e + '.');
  }],
  factors: [2, function (s, m, L) {
    var a, b, g, l; do { a = R(4, 30); b = R(4, 30); g = gcd(a, b); l = lcm(a, b); } while (a === b || g < 2 || l > 180 || a % b === 0 || b % a === 0);
    if (rnd() < .5) return num(s, m, 'Factors and multiples', L, 'What is the greatest common factor of ' + a + ' and ' + b + '?', g, [l, 1, g * 2, Math.abs(a - b), g / 2, g + 1], plain, 'The greatest common factor is the largest number that divides both. ' + a + ' = ' + g + ' × ' + a / g + ' and ' + b + ' = ' + g + ' × ' + b / g + ', and ' + a / g + ' and ' + b / g + ' share no factor but 1.', { step: 1 });
    return num(s, m, 'Factors and multiples', L, 'What is the least common multiple of ' + a + ' and ' + b + '?', l, [a * b, g, l * 2, a + b], plain, 'The least common multiple is the smallest number that both divide evenly. ' + l + ' = ' + a + ' × ' + l / a + ' = ' + b + ' × ' + l / b + ', and no smaller number works.', { step: g });
  }]
};
function u2(v) { return function (x) { return v + ' = ' + x; }; }

var SETS = { AR: AR, MK: MK };
function run(sec, name) { var d = SETS[sec][name]; return d[1](sec, name, d[0]); }
function names(sec) { return Object.keys(SETS[sec]); }
root.GSU_ASVAB_GEN = {
  version: '1.0.0', names: names, run: run,
  /* one new question; level is optional; skip = list of maker names not to use */
  make: function (sec, level, skip) {
    var L = shuf(names(sec)).filter(function (n) { return !skip || skip.indexOf(n) < 0; }), it, i, best;
    if (!L.length) L = shuf(names(sec));
    for (i = 0; i < L.length; i++) { it = run(sec, L[i]); if (!level || it.level === level) return it; best = best || it; }
    return best;
  },
  setRandom: function (f) { rnd = f || Math.random; }
};
if (typeof module !== 'undefined' && module.exports) module.exports = root.GSU_ASVAB_GEN;
})(typeof window !== 'undefined' ? window : globalThis);
