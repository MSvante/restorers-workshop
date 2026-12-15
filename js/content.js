// Turns the chapter files (js/chapters/*.js) into playable puzzles.
//
// A chapter file calls Story.chapter({ n, name, stages: [...] }). Each stage is a place on its
// own map with ten pictures: nine open from the start, and a finale (last in the list) that
// opens when the picture hiding the stage's key is restored. See docs/authoring.md.
//
// Puzzles written in the short form name only a type; the size of the puzzle, its par time
// and its instructions are worked out here from how far into the game it is. Everything
// tunable about difficulty is in GEN below.
(function () {
  'use strict';
  const S = window.Story, Art = window.Art;
  const defs = [];
  S.chapter = function (def) { defs.push(def); };

  const NAMES = { swap: 'Mosaic Drift', rings: 'Clockwork Halo', jigsaw: 'Palimpsest', loom: 'The Loom', lens: 'Looking Glass', windows: 'Wandering Windows', trays: 'Five Trays', seven: 'Seven' };
  // Types whose scrambled start can be photographed, so a finale stage can feed into them.
  const FEEDABLE = { swap: true, rings: true, loom: true, lens: true };
  const STAGES_IN_GAME = 35; // 7 chapters of 5 stages: difficulty runs from 0 to 1 across them

  function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) % 100000 + 1; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  function words(n) { return n < 20 ? ONES[n] : TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : ''); }
  function Words(n) { const w = words(n); return w[0].toUpperCase() + w.slice(1); }
  function round30(s) { return Math.max(60, Math.round(s / 30) * 30); }

  // The grid closest to `n` cells whose cells are closest to square on a picture of aspect a.
  function grid(n, a, min) {
    let best = null;
    for (let c = min; c <= 12; c++) {
      for (let r = min; r <= 12; r++) {
        const score = Math.abs(Math.log((a * r) / c)) * 1.6 + Math.abs(c * r - n) / n * 3;
        if (!best || score < best.score) best = { cols: c, rows: r, score: score };
      }
    }
    return { cols: best.cols, rows: best.rows };
  }

  // ---- Difficulty ---------------------------------------------------------------------
  // x runs from 0 (the first stage) to 1 (the last). Each generator returns the parts of
  // the puzzle that do not depend on the picture's shape; size() adds the rest once the
  // picture is loaded. par is in seconds; words() the instructions.
  const GEN = {
    swap: {
      make: function (x, k) { return { n: Math.round(12 + 36 * x), uneven: x > 0.02 && (k % 2 === 1 || x > 0.45), rotate: x >= 0.14 && (k % 3 !== 0 || x > 0.5) }; },
      size: function (a, img) { return Object.assign(grid(a.n, img.width / img.height, 3), { uneven: a.uneven, rotate: a.rotate }); },
      par: function (a) { return a.n * 5.5 * (a.uneven ? 1.3 : 1) * (a.rotate ? 1.5 : 1); },
      long: function (a) { return 'Tap two tiles to swap them, or drag one onto another.' + (a.uneven ? ' The tiles are different sizes and stretch to fit the slot they sit in.' : '') + (a.rotate ? ' Some are upside down: tap a selected tile again to turn it.' : ''); },
      short: function (a) { return Words(a.n) + (a.uneven ? ' stretched' : '') + ' tiles' + (a.rotate ? ', some upside down' : '') + '. Tap two to swap them' + (a.rotate ? '; tap a selected tile again to turn it' : '') + '.'; },
      chain: function (a) { return 'swap the' + (a.uneven ? ' stretched' : '') + ' tiles' + (a.rotate ? ' and turn the ones that are upside down' : ''); }
    },
    jigsaw: {
      make: function (x) { return { n: Math.round(12 + 44 * x), spin: x >= 0.14 }; },
      size: function (a, img) { return Object.assign(grid(a.n, img.width / img.height, 3), { overlap: 0.3, spin: a.spin }); },
      par: function (a) { return a.n * 11 * (a.spin ? 1.5 : 1); },
      long: function (a) { return 'Drag the pieces together. They are uneven and overlap each other. Two pieces lock when they sit right, and from then on they move as one. There is no board: build it anywhere.' + (a.spin ? ' Some pieces are upside down: tap a piece, or a group, to turn it. Pieces lock when they face the same way.' : ''); },
      short: function (a) { return Words(a.n) + ' pieces' + (a.spin ? ', some upside down. Tap a piece or a group to turn it' : '') + '. Drag them together; they lock when they sit right.'; },
      chain: function (a) { return 'fit the ' + words(a.n) + ' pieces together' + (a.spin ? ', turning the upside-down ones' : ''); }
    },
    rings: {
      make: function (x) { const rings = x < 0.06 ? 2 : x < 0.62 ? 3 : 4; return { rings: rings, sectors: x < 0.3 && rings === 3 && x > 0.1 ? 6 : 8, moves: Math.round(60 + 360 * x) }; },
      size: function (a) { return { rings: a.rings, sectors: a.sectors, moves: a.moves }; },
      par: function (a) { return 90 + a.moves * 1.2 + (a.rings - 2) * 60; },
      long: function (a) { return 'The picture is cut into ' + words(a.rings) + ' rings of ' + words(a.sectors) + ' around a round middle, and the middle is the empty place. Tap a piece next to the gap to slide it in: along its ring, or across from the ring beside it. Any piece of the inner ring can slide into the middle, and out again at any side. Get every piece home and the hole ends up in the middle.'; },
      short: function (a) { return Words(a.rings) + ' rings of ' + words(a.sectors) + ' around the middle. Slide pieces along a ring, across to the next one, or through the middle. The hole must end up in the middle.'; },
      chain: function () { return 'slide the ring pieces home, so that the hole ends up in the middle'; }
    },
    loom: {
      make: function (x) { return { n: Math.round(12 + 18 * x), moves: Math.round(4 + 10 * x) }; },
      size: function (a, img) { return Object.assign(grid(a.n, img.width / img.height, 3), { moves: a.moves }); },
      par: function (a) { return 120 + a.moves * 38; },
      long: function () { return 'The picture is woven from rows and columns. Drag a square sideways to push its whole row, or up or down to push its whole column. What leaves one edge comes back in at the other.'; },
      short: function (a) { return 'Push rows sideways and columns up or down. ' + Words(a.moves) + ' pushes went into the tangle.'; },
      chain: function () { return 'push the rows and columns straight'; }
    },
    lens: {
      make: function (x) { return { n: Math.round(12 + 18 * x), kinds: x < 0.05 ? 3 : 4, stack: x < 0.1 ? 1 : 2 }; },
      size: function (a, img) { return Object.assign(grid(a.n, img.width / img.height, 3), { kinds: a.kinds, stack: a.stack, labels: !!a.labels }); },
      par: function (a) { return a.n * 15 * (a.stack === 2 ? 1.3 : 1); },
      long: function (a) { return 'Every square has been distorted. Pick a lens below and tap a square to lay it on, tap again to take it off. Mirror swaps left and right. Flip swaps top and bottom.' + (a.kinds > 3 ? ' Slide makes the left and right halves trade places. Lift does the same for top and bottom.' : ' Slide makes the left and right halves trade places.') + (a.stack === 2 ? ' A square may need two lenses, or none.' : ' A square needs one lens, or none.') + (a.labels ? ' A square under glass says which lenses lie on it.' : ''); },
      short: function (a) { return 'Lay the lenses to set every square right: Mirror, Flip, Slide' + (a.kinds > 3 ? ' and Lift' : '') + '. ' + (a.stack === 2 ? 'A square may need two, or none.' : 'A square needs one, or none.'); },
      chain: function () { return 'lay the lenses to set every square right'; }
    },
    trays: {
      make: function (x) { return { bands: Math.round(6 + 8 * x), cuts: x < 0.2 ? 2 : 3 }; },
      size: function (a) { return { bands: a.bands, cuts: a.cuts, overlap: 0.3 }; },
      par: function (a) { return a.bands * a.cuts * 19; },
      long: function () { return 'The picture is cut into overlapping strips, sorted into five trays under coloured glass. Pick a tray, drag its strips onto the table and fit them together. A strip keeps the colour of its glass until it locks onto another strip. There is no board: build it anywhere.'; },
      short: function (a) { return 'Strips under coloured glass, ' + words(a.bands * a.cuts) + ' of them or so. Drag them out of the trays and fit them together; a strip keeps its colour until it locks onto another.'; },
      chain: function () { return 'fit the strips from the five trays together'; }
    },
    seven: {
      make: function (x) { return { tris: Math.round(36 + 60 * x) }; },
      size: function (a, img, p) { return Object.assign(sevenShape(p.outline, img.width / img.height, a.tris), { pieces: 7 }); },
      par: function (a) { return 120 + a.tris * 3; },
      long: function () { return 'One thing has been cut out of the picture. Seven plain pieces fill the hole exactly. Tap a piece to turn it, drag it to move it. A piece snaps wherever it fits inside the hole. Fill the whole hole and the missing part comes back.'; },
      short: function () { return 'Seven plain pieces fill the hole. Tap a piece to turn it, drag it to move it; it snaps wherever it fits.'; }
    }
  };

  // ---- Seven: from an outline drawn round a thing to a hole of triangles -----------------
  // outline: [[x, y], ...] in shares of the picture's width and height. The hole takes every
  // triangle that is at least a quarter inside the outline, so the thing is wholly covered.
  // tris: about how many triangles the hole should have.
  function inside(pt, poly) {
    let c = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const a = poly[i], b = poly[j];
      if ((a[1] > pt[1]) !== (b[1] > pt[1]) && pt[0] < (b[0] - a[0]) * (pt[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c;
    }
    return c;
  }
  function sevenShape(outline, aspect, tris) {
    const poly = outline.map(function (q) { return [q[0] * aspect, q[1]]; }); // in heights
    let area = 0;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) area += (poly[j][0] + poly[i][0]) * (poly[j][1] - poly[i][1]);
    area = Math.abs(area) / 2;
    const side = clamp(Math.sqrt(area * 1.2 / (tris * Math.sqrt(3) / 4)), 0.025, 0.22);
    const half = side / 2, rowH = side * Math.sqrt(3) / 2;
    const xs = poly.map(function (q) { return q[0]; }), ys = poly.map(function (q) { return q[1]; });
    const X0 = Math.min.apply(null, xs) - half, Y0 = Math.min.apply(null, ys) - rowH * 0.2;
    const cols = Math.ceil((Math.max.apply(null, xs) - X0) / half) + 2, rows = Math.ceil((Math.max.apply(null, ys) - Y0) / rowH) + 1;
    function corners(i, j) {
      const L = X0 + i * half, T = Y0 + j * rowH;
      return (i + j) % 2 === 0 ? [[L, T + rowH], [L + 2 * half, T + rowH], [L + half, T]] : [[L, T], [L + 2 * half, T], [L + half, T + rowH]];
    }
    const on = {};
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const k = corners(i, j);
        if (k.some(function (q) { return q[0] < -1e-6 || q[1] < -1e-6 || q[0] > aspect + 1e-6 || q[1] > 1 + 1e-6; })) continue; // off the picture
        const m = [(k[0][0] + k[1][0] + k[2][0]) / 3, (k[0][1] + k[1][1] + k[2][1]) / 3];
        const probes = [m];
        k.forEach(function (q) { probes.push([m[0] + (q[0] - m[0]) * 0.7, m[1] + (q[1] - m[1]) * 0.7]); });
        for (let e = 0; e < 3; e++) { const q = k[e], w = k[(e + 1) % 3]; probes.push([m[0] + ((q[0] + w[0]) / 2 - m[0]) * 0.8, m[1] + ((q[1] + w[1]) / 2 - m[1]) * 0.8]); }
        if (probes.filter(function (q) { return inside(q, poly); }).length >= 2) on[i + ',' + j] = true;
      }
    }
    // keep the largest connected part (a hole in two parts cannot be filled by growing pieces)
    const seen = {}, parts = [];
    Object.keys(on).forEach(function (k0) {
      if (seen[k0]) return;
      const part = [], stack = [k0];
      seen[k0] = true;
      while (stack.length) {
        const k = stack.pop(), c = k.split(',').map(Number);
        part.push(c);
        const up = (c[0] + c[1]) % 2 === 0;
        [[c[0] - 1, c[1]], [c[0] + 1, c[1]], [c[0], c[1] + (up ? 1 : -1)]].forEach(function (v) {
          const kv = v[0] + ',' + v[1];
          if (on[kv] && !seen[kv]) { seen[kv] = true; stack.push(kv); }
        });
      }
      parts.push(part);
    });
    parts.sort(function (a, b) { return b.length - a.length; });
    const cells = parts[0] || [];
    let i0 = Math.min.apply(null, cells.map(function (c) { return c[0]; })), j0 = Math.min.apply(null, cells.map(function (c) { return c[1]; }));
    if ((i0 + j0) % 2) i0--; // shift by an even step so every triangle keeps its direction
    const i1 = Math.max.apply(null, cells.map(function (c) { return c[0]; })), j1 = Math.max.apply(null, cells.map(function (c) { return c[1]; }));
    const shape = [];
    for (let j = j0; j <= j1; j++) { let row = ''; for (let i = i0; i <= i1; i++) row += '.'; shape.push(row.split('')); }
    cells.forEach(function (c) { shape[c[1] - j0][c[0] - i0] = 'x'; });
    return {
      shape: shape.map(function (r) { return r.join(''); }),
      at: [(X0 + i0 * half) / aspect, Y0 + j0 * rowH],
      side: side,
      count: cells.length,
      dropped: Object.keys(on).length - cells.length
    };
  }

  // ---- Building the puzzle list -------------------------------------------------------

  // The full cfg of a stage, once its picture is loaded (game.js calls this).
  S.cfgFor = function (st, img) {
    if (!st.auto) return st.cfg;
    const cfg = Object.assign(GEN[st.type].size(st.auto, img, st.puzzle), { seed: st.auto.seed }, st.auto.over || {});
    return cfg;
  };

  function expand(p, ch, stIndex, k, firsts) {
    const g = stIndex + (p.finale ? 0.8 : 0.6 * k / 8) + (p.level || 0);
    const x = clamp(g / (STAGES_IN_GAME - 1), 0, 1);
    p.chapter = ch.n;
    if (p.stages) return; // written out in full
    const types = p.finale ? p.chain : [p.type];
    const round = types.indexOf('rings') >= 0;
    const scene = p.id + (round ? '@round' : '');
    Art.define(p.id, { file: p.file }); // the whole picture: the cover on the map and the card
    if (round) Art.define(scene, { file: p.file, square: true, cx: p.cx, cy: p.cy });
    let par = 0;
    const parts = types.map(function (type, i) {
      const gen = GEN[type];
      const a = gen.make(x, hash(p.id) + i);
      a.seed = hash(p.id + ':' + i);
      if (type === 'lens' && !firsts.labelled) { a.labels = true; firsts.labelled = true; }
      if (p.cfg && types.length === 1) a.over = p.cfg;
      par += gen.par(a);
      return { type: type, scene: scene, feeds: i < types.length - 1, auto: a, puzzle: p };
    });
    p.stages = parts;
    if (p.par == null) p.par = round30(par * (types.length > 1 ? 1.1 : 1));
    if (p.how == null) {
      if (types.length === 1) {
        const gen = GEN[types[0]];
        p.how = firsts[types[0]] ? gen.short(parts[0].auto) : gen.long(parts[0].auto);
      } else {
        const steps = parts.map(function (st) { return GEN[st.type].chain(st.auto); });
        p.how = Words(types.length) + ' stages, each rebuilding the scrambled start of the next. First ' + steps[0] + '. ' +
          steps.slice(1, -1).map(function (s) { return 'Then ' + s + '. '; }).join('') + 'Last, ' + steps[steps.length - 1] + '.';
      }
    }
    types.forEach(function (t) { firsts[t] = true; });
  }

  // Story.build() is called once by game.js, after every chapter file has run.
  S.build = function () {
    defs.sort(function (a, b) { return a.n - b.n; });
    S.chapters = {};
    S.chapterInfo = {};
    S.stages = [];
    S.puzzles = [];
    S.keys = {};
    const firsts = {};
    // the old puzzles already set their types' first appearance
    defs.forEach(function (ch) {
      S.chapters[ch.n] = 'Chapter ' + ch.n + ': ' + ch.name;
      S.chapterInfo[ch.n] = ch;
      ch.stages.forEach(function (stage, s) {
        stage.key = ch.n + '-' + (s + 1);
        stage.chapter = ch.n;
        stage.index = s;
        stage.global = S.stages.length;
        S.stages.push(stage);
        S.keys[stage.key] = stage.keyText;
        stage.puzzles.forEach(function (p, k) {
          if (p.stages) p.stages.forEach(function (st) { firsts[st.type] = true; if (st.type === 'lens') firsts.labelled = true; });
          expand(p, ch, stage.global, k, firsts);
          p.stage = stage.key;
          S.puzzles.push(p);
        });
      });
    });
    return S;
  };

  S.typeName = function (type) { return NAMES[type]; };
  S.FEEDABLE = FEEDABLE;
  S.GEN = GEN;
  S.sevenShape = sevenShape;
})();
