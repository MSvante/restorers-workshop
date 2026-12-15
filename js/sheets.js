// The map sheets pinned on the board: one per chapter. Chapter 1 is a pencil drawing of
// Agnes's house; the others are old-style maps drawn from Natural Earth outlines
// (mapdata.js, made by tools/make-maps.py). Sheets.at(stageKey) is where a place lies on its
// chapter's sheet, in the sheet's own units (1000 wide).
(function () {
  'use strict';
  const M = window.PinMaps;

  // Where each place is: [lon, lat] on the map sheets, [x, y] on the house drawing.
  const GEO = {
    '1-1': [826, 470], '1-2': [452, 250], '1-3': [365, 470], '1-4': [140, 520], '1-5': [470, 735],
    '2-1': [10.58, 57.72], '2-2': [5.32, 60.39], '2-3': [18.07, 59.33], '2-4': [4.9, 52.37], '2-5': [-0.13, 51.51],
    '3-1': [2.35, 48.86], '3-2': [1.53, 49.08], '3-3': [4.63, 43.8], '3-4': [0.2, 49.6], '3-5': [-3.75, 47.85],
    '4-1': [139.77, 35.68], '4-2': [139.15, 35.25], '4-3': [138.73, 35.36], '4-4': [135.77, 35.01], '4-5': [137.6, 35.75],
    '5-1': [-122.42, 37.77], '5-2': [-109.47, 41.53], '5-3': [-93.09, 44.95], '5-4': [-70.66, 42.62], '5-5': [-74.0, 40.71],
    '6-1': [14.27, 40.85], '6-2': [12.5, 41.9], '6-3': [11.26, 43.77], '6-4': [9.09, 45.81], '6-5': [12.33, 45.44],
    '7-1': [11.4, 47.27], '7-2': [16.37, 48.21], '7-3': [13.74, 51.05], '7-4': [13.4, 54.45], '7-5': [12.35, 55.75]
  };

  // Words written on the maps: [text, lon, lat, size, rotation, kind] (kind 's' = sea).
  const LABELS = {
    2: [['North Sea', 3.0, 56.2, 30, 0, 's'], ['NORWAY', 8.4, 61.7, 22, -6], ['SWEDEN', 15.2, 61.6, 22, 0], ['DENMARK', 9.0, 55.6, 15, 0],
      ['ENGLAND', -1.9, 53.1, 16, -4], ['GERMANY', 11.0, 51.2, 18, 0], ['Baltic Sea', 19.6, 57.0, 20, -68, 's'], ['Skagerrak', 8.4, 58.3, 14, -18, 's']],
    3: [['FRANCE', 2.4, 46.4, 34, 0], ['La Manche', -2.2, 50.2, 18, -10, 's'], ['Bay of Biscay', -4.4, 45.4, 18, -52, 's'],
      ['Mediterranean', 5.6, 42.5, 18, 0, 's'], ['SPAIN', -3.2, 42.5, 16, 0], ['ITALY', 8.6, 45.2, 15, -30], ['ENGLAND', -1.2, 51.3, 15, 0]],
    4: [['Pacific Ocean', 139.2, 33.75, 28, 0, 's'], ['Sea of Japan', 135.6, 36.7, 24, 0, 's'], ['N I P P O N', 138.1, 36.35, 22, -24]],
    5: [['UNITED STATES', -100, 38.6, 34, 0], ['Pacific Ocean', -124.2, 30.5, 22, -60, 's'], ['Atlantic Ocean', -67.5, 34.5, 22, -50, 's'],
      ['Gulf of Mexico', -90, 25.4, 18, 0, 's'], ['CANADA', -104, 51.4, 22, 0], ['MEXICO', -105.5, 27.0, 16, 0]],
    6: [['ITALY', 13.1, 43.0, 22, -38], ['Adriatic Sea', 16.0, 43.0, 18, -36, 's'], ['Tyrrhenian Sea', 11.6, 40.0, 18, 0, 's'],
      ['AUSTRIA', 13.6, 47.05, 15, 0], ['SWITZERLAND', 8.1, 46.75, 12, 0], ['FRANCE', 6.6, 44.5, 13, -80]],
    7: [['Baltic Sea', 16.4, 55.6, 22, -14, 's'], ['North Sea', 7.3, 55.2, 16, -80, 's'], ['GERMANY', 10.0, 51.6, 20, 0], ['AUSTRIA', 14.9, 47.25, 17, 0],
      ['BOHEMIA', 14.6, 49.85, 15, 0], ['DENMARK', 9.2, 56.6, 14, 0], ['SWEDEN', 15.6, 57.3, 15, 0], ['POLAND', 18.4, 52.4, 16, 0], ['SWITZ.', 8.1, 46.6, 11, 0]]
  };
  const ROSE = { 2: [-1.6, 61.4], 3: [-4.9, 43.6], 4: [140.7, 33.9], 5: [-69.5, 29.2], 6: [17.9, 38.7], 7: [7.4, 57.1] };
  const STEP = { 2: 2, 3: 2, 4: 1, 5: 5, 6: 2, 7: 2 };
  // pale hand-colouring, as on an old atlas
  const TINT = ['#000', '#d9a65c', '#b6c27a', '#d98a7a', '#9fb7c9', '#c6a2c9', '#e3c56e', '#9cc4a4'];
  const SEA = '#e7e0c9', LAND = '#f1e6c9', WATER = '#5f7f8a', INK = '#4b3826';

  function size(ch) { return ch === 1 ? [1000, 820] : [M[ch].w, M[ch].h]; }
  function project(ch, ll) {
    if (ch === 1) return ll.slice();
    const m = M[ch];
    return [(ll[0] - m.lon0) * m.kx, (m.lat1 - ll[1]) * m.k];
  }
  function at(key) { return project(Number(key.split('-')[0]), GEO[key]); }

  function rose(x, y, r) {
    let s = '<g class="rose" transform="translate(' + x + ' ' + y + ')">' +
      '<circle r="' + r * 0.62 + '" fill="none" stroke="' + INK + '" stroke-width="1" opacity=".55"/>' +
      '<circle r="' + r * 0.56 + '" fill="none" stroke="' + INK + '" stroke-width=".6" opacity=".45"/>';
    for (let i = 0; i < 8; i++) {
      const long = i % 2 === 0, L = long ? r : r * 0.55, w = long ? r * 0.14 : r * 0.1;
      const a = i * Math.PI / 4;
      const tip = [Math.sin(a) * L, -Math.cos(a) * L], l = [Math.cos(a) * w, Math.sin(a) * w];
      s += '<path d="M0 0L' + (l[0]).toFixed(1) + ' ' + (l[1]).toFixed(1) + 'L' + tip[0].toFixed(1) + ' ' + tip[1].toFixed(1) + 'z" fill="' + INK + '" opacity=".75"/>' +
        '<path d="M0 0L' + (-l[0]).toFixed(1) + ' ' + (-l[1]).toFixed(1) + 'L' + tip[0].toFixed(1) + ' ' + tip[1].toFixed(1) + 'z" fill="' + LAND + '" stroke="' + INK + '" stroke-width=".7" opacity=".9"/>';
    }
    return s + '<text y="' + (-r - 6) + '" text-anchor="middle" class="mapword" font-size="' + r * 0.42 + '">N</text></g>';
  }

  function mapSheet(ch) {
    const m = M[ch], W = m.w, H = m.h, id = 'm' + ch;
    let s = '<svg class="mapsvg" viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>';
    m.regions.forEach(function (r, i) { s += '<clipPath id="' + id + 'r' + i + '"><path d="' + r.d + '"/></clipPath>'; });
    s += '</defs><rect width="' + W + '" height="' + H + '" fill="' + SEA + '"/>';
    // graticule
    const st = STEP[ch];
    let g = '';
    for (let lon = Math.ceil(m.lon0 / st) * st; ; lon += st) { const x = (lon - m.lon0) * m.kx; if (x > W) break; g += 'M' + x.toFixed(1) + ' 0V' + H; }
    for (let lat = Math.floor(m.lat1 / st) * st; ; lat -= st) { const y = (m.lat1 - lat) * m.k; if (y > H) break; g += 'M0 ' + y.toFixed(1) + 'H' + W; }
    s += '<path d="' + g + '" stroke="' + INK + '" stroke-width=".7" opacity=".22" fill="none"/>';
    // water-lining: rings round every coast, fading out to sea
    [30, 23, 17, 12, 7.5].forEach(function (w, i) {
      s += '<path d="' + m.land + '" fill="none" stroke="' + WATER + '" stroke-width="' + w + '" stroke-linejoin="round" opacity="' + (0.16 + i * 0.09).toFixed(2) + '"/>' +
        '<path d="' + m.land + '" fill="none" stroke="' + SEA + '" stroke-width="' + (w - 1.5) + '" stroke-linejoin="round"/>';
    });
    s += '<path d="' + m.land + '" fill="' + LAND + '"/>';
    m.regions.forEach(function (r, i) {
      const c = TINT[r.c] || TINT[1];
      s += '<g clip-path="url(#' + id + 'r' + i + ')"><path d="' + r.d + '" fill="' + c + '" fill-opacity=".16" stroke="' + c + '" stroke-width="16" stroke-opacity=".55"/></g>';
    });
    s += '<path d="' + m.lakes + '" fill="' + SEA + '" stroke="' + WATER + '" stroke-width=".9"/>' +
      '<path d="' + m.rivers + '" fill="none" stroke="' + WATER + '" stroke-width="1.1" opacity=".75" stroke-linecap="round"/>' +
      '<path d="' + m.borders + '" fill="none" stroke="#8a4f3a" stroke-width="1.3" stroke-dasharray="6 2.5 1.5 2.5" opacity=".75"/>' +
      '<path d="' + m.land + '" fill="none" stroke="' + INK + '" stroke-width="1.5" stroke-linejoin="round"/>';
    (LABELS[ch] || []).forEach(function (l) {
      const p = project(ch, [l[1], l[2]]);
      s += '<text class="mapword' + (l[5] === 's' ? ' sea' : '') + '" x="' + p[0].toFixed(0) + '" y="' + p[1].toFixed(0) + '" font-size="' + l[3] + '" text-anchor="middle"' +
        (l[4] ? ' transform="rotate(' + l[4] + ' ' + p[0].toFixed(0) + ' ' + p[1].toFixed(0) + ')"' : '') + '>' + l[0] + '</text>';
    });
    const rp = project(ch, ROSE[ch]);
    s += rose(rp[0].toFixed(0), rp[1].toFixed(0), 42);
    // neat line with a degree scale, black and white by turns
    let bar = '';
    for (let lon = Math.floor(m.lon0); lon < m.lon0 + W / m.kx; lon++) {
      if (lon % 2) continue;
      const x0 = Math.max(0, (lon - m.lon0) * m.kx), x1 = Math.min(W, (lon + 1 - m.lon0) * m.kx);
      if (x1 > x0) bar += 'M' + x0.toFixed(1) + ' 6H' + x1.toFixed(1) + 'M' + x0.toFixed(1) + ' ' + (H - 6) + 'H' + x1.toFixed(1);
    }
    for (let lat = Math.floor(m.lat1); lat > m.lat1 - H / m.k - 1; lat--) {
      if (lat % 2) continue;
      const y0 = Math.max(0, (m.lat1 - lat - 1) * m.k), y1 = Math.min(H, (m.lat1 - lat) * m.k);
      if (y1 > y0) bar += 'M6 ' + y0.toFixed(1) + 'V' + y1.toFixed(1) + 'M' + (W - 6) + ' ' + y0.toFixed(1) + 'V' + y1.toFixed(1);
    }
    s += '<rect x="1" y="1" width="' + (W - 2) + '" height="' + (H - 2) + '" fill="none" stroke="' + INK + '" stroke-width="2"/>' +
      '<rect x="11" y="11" width="' + (W - 22) + '" height="' + (H - 22) + '" fill="none" stroke="' + INK + '" stroke-width="1"/>' +
      '<path d="' + bar + '" stroke="' + INK + '" stroke-width="9" opacity=".8"/>';
    return s + '</svg>';
  }

  // Chapter 1: the house, drawn in pencil on squared paper, cut open like a doll's house.
  function houseSheet() {
    const P = '#5b5148';
    let grid = '';
    for (let x = 0; x <= 1000; x += 25) grid += 'M' + x + ' 0V820';
    for (let y = 0; y <= 820; y += 25) grid += 'M0 ' + y + 'H1000';
    function word(t, x, y, sz, r) {
      return '<text class="pencil" x="' + x + '" y="' + y + '" font-size="' + (sz || 30) + '" text-anchor="middle"' + (r ? ' transform="rotate(' + r + ' ' + x + ' ' + y + ')"' : '') + '>' + t + '</text>';
    }
    return '<svg class="mapsvg house" viewBox="0 0 1000 820" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<rect width="1000" height="820" fill="#f3efe4"/>' +
      '<path d="' + grid + '" stroke="#9db4c8" stroke-width="1" opacity=".45"/>' +
      '<path d="M0 50H1000" stroke="#d58a8a" stroke-width="1.5" opacity=".6"/>' +
      '<g fill="none" stroke="' + P + '" stroke-linecap="round" stroke-linejoin="round" opacity=".85">' +
      // ground, with soil hatching below
      '<path d="M10 612 C200 608 400 616 600 611 S880 609 992 613" stroke-width="3"/>' +
      '<path d="M30 640l18 -14M70 650l22 -18M120 640l16 -12M640 645l20 -16M700 655l22 -18M760 640l16 -12M820 652l22 -18M880 640l18 -14M940 650l20 -16" stroke-width="1.4" opacity=".6"/>' +
      // the house: roof, attic floor, ground floor, cellar
      '<path d="M268 334 L456 78 L652 334" stroke-width="3.2"/><path d="M276 336 L456 88 L644 336" stroke-width="1.2" opacity=".6"/>' +
      '<path d="M290 334H630V612H290Z" stroke-width="3"/>' +
      '<path d="M290 400H630" stroke-width="1" opacity=".4"/>' +
      '<path d="M460 334V612" stroke-width="2.2"/>' +
      '<path d="M300 612V808H624V612" stroke-width="2.8"/>' +
      '<path d="M560 612 l0 0 L600 612 L600 640 L572 640 L572 668 L544 668 L544 696 L516 696" stroke-width="1.8"/>' +
      // windows and doors
      '<path d="M330 430h70v80h-70zM365 430v80M330 470h70" stroke-width="1.6"/>' +
      '<path d="M520 430h70v80h-70zM555 430v80M520 470h70" stroke-width="1.6"/>' +
      '<path d="M418 196h76v70h-76zM456 196v70" stroke-width="1.6"/>' +
      '<path d="M470 612v-86h44v86" stroke-width="1.8"/>' +
      // library shelves
      '<path d="M302 540h140M302 566h140M302 590h140" stroke-width="1.2" opacity=".7"/>' +
      '<path d="M310 540v-14M318 540v-18M326 540v-12M336 540v-16M350 540v-14M360 540v-20M372 540v-12M384 540v-16M398 540v-18M410 540v-12M424 540v-16M432 540v-14" stroke-width="1.6" opacity=".7"/>' +
      // chimney and smoke
      '<path d="M560 190v-70h34v114" stroke-width="2.4"/>' +
      '<path d="M578 112c-14 -18 10 -26 -4 -44c-12 -16 8 -24 -2 -38" stroke-width="1.4" opacity=".5"/>' +
      // the workshop at the end of the garden, with its big north light
      '<path d="M700 612V430L825 356L950 430V612Z" stroke-width="3"/>' +
      '<path d="M742 420L825 372L866 396" stroke-width="1.5"/><path d="M760 410l66 -38M784 412l52 -30" stroke-width="1" opacity=".55"/>' +
      '<path d="M736 470h70v90h-70zM771 470v90M736 515h70" stroke-width="1.6"/>' +
      '<path d="M848 612v-104h54v104" stroke-width="1.8"/><circle cx="890" cy="560" r="3" stroke-width="1.6"/>' +
      // the garden studio: a little glasshouse
      '<path d="M48 612V488L140 432L232 488V612" stroke-width="2.6"/>' +
      '<path d="M78 612V472M110 612V452M140 612V434M170 612V452M202 612V472M48 540H232" stroke-width="1.1" opacity=".6"/>' +
      // garden path, a tree, a bench
      '<path d="M640 612c40 -2 60 4 100 0" stroke-width="1.2" stroke-dasharray="6 6" opacity=".7"/>' +
      '<path d="M262 612V560" stroke-width="2.4"/><path d="M262 566c-34 -6 -40 -44 -14 -58c-10 -30 30 -44 44 -22c30 -8 44 28 22 44c12 26 -22 44 -52 36" stroke-width="1.6"/>' +
      '<path d="M960 612v-28h30v28M956 584h38" stroke-width="1.4" opacity=".7"/>' +
      '</g>' +
      word('attic', 452, 312, 30) + word('library', 372, 386, 30) + word('cellar', 420, 790, 30) +
      word('garden studio', 140, 418, 28) + word('the workshop', 826, 340, 30) + word('kitchen', 545, 386, 24) +
      word('her house, from memory', 170, 110, 34, -4) +
      word('N', 940, 110, 30) + '<path d="M940 120v60M930 132l10 -14l10 14" stroke="' + P + '" stroke-width="2" fill="none"/>' +
      '</svg>';
  }

  // The back of a sheet not yet found: plain paper with a pencilled question.
  function blankSheet() {
    return '<svg class="mapsvg blank" viewBox="0 0 1000 700" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<rect width="1000" height="700" fill="#e9dfc6"/>' +
      '<text class="pencil" x="500" y="420" font-size="220" text-anchor="middle" opacity=".55">?</text></svg>';
  }

  window.Sheets = {
    size: size,
    at: at,
    svg: function (ch) { return ch === 1 ? houseSheet() : mapSheet(ch); },
    blank: blankSheet
  };
})();
