// One map per stage: an SVG backdrop (1000 x 600), drawn by hand for the workshop and a real
// picture of the place for the others, plus the position of every picture on it.
(function () {
  'use strict';

  function planks(x0, x1, y0, y1, step, color) {
    let s = '';
    for (let x = x0; x <= x1; x += step) s += '<line x1="' + x + '" y1="' + y0 + '" x2="' + x + '" y2="' + y1 + '" stroke="' + color + '" stroke-width="2"/>';
    return s;
  }

  // Chapter 1: the workshop, seen from the door.
  const workshop =
    '<svg viewBox="0 0 1000 600" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
    '<rect width="1000" height="400" fill="#33261c"/>' + planks(0, 1000, 0, 400, 62, '#2a1f17') +
    '<rect y="330" width="1000" height="70" fill="#2b2018"/><rect y="326" width="1000" height="6" fill="#4a3524"/>' +
    '<polygon points="0,400 1000,400 1000,600 0,600" fill="#221811"/>' +
    '<g stroke="#1a120c" stroke-width="2">' +
    '<line x1="0" y1="450" x2="1000" y2="450"/><line x1="0" y1="515" x2="1000" y2="515"/>' +
    '<line x1="120" y1="400" x2="40" y2="600"/><line x1="320" y1="400" x2="270" y2="600"/><line x1="500" y1="400" x2="500" y2="600"/>' +
    '<line x1="680" y1="400" x2="730" y2="600"/><line x1="880" y1="400" x2="960" y2="600"/></g>' +
    // window with night sky
    '<rect x="470" y="50" width="150" height="190" fill="#4a3524"/><rect x="482" y="62" width="126" height="166" fill="#16213f"/>' +
    '<circle cx="575" cy="105" r="20" fill="#e9e4c8"/><circle cx="566" cy="99" r="19" fill="#16213f"/>' +
    '<line x1="545" y1="62" x2="545" y2="228" stroke="#4a3524" stroke-width="8"/><line x1="482" y1="145" x2="608" y2="145" stroke="#4a3524" stroke-width="8"/>' +
    '<rect x="460" y="236" width="170" height="12" fill="#5a4230"/>' +
    // hanging lamp: brightens as pictures are restored
    '<line x1="290" y1="0" x2="290" y2="48" stroke="#15100c" stroke-width="4"/><polygon points="262,78 318,78 304,48 276,48" fill="#15100c"/>' +
    '<circle cx="290" cy="84" r="10" fill="#ffd76a" style="opacity:calc(0.25 + var(--light) * 0.75)"/>' +
    '<polygon points="262,80 318,80 520,600 60,600" fill="#ffd76a" style="opacity:calc(0.03 + var(--light) * 0.12)"/>' +
    // shelf on the right with jars
    '<rect x="790" y="212" width="180" height="10" fill="#5a4230"/><rect x="800" y="222" width="8" height="30" fill="#4a3524"/><rect x="952" y="222" width="8" height="30" fill="#4a3524"/>' +
    '<rect x="805" y="182" width="22" height="30" fill="#7a4a3a"/><rect x="938" y="176" width="20" height="36" fill="#3f5f6a"/>' +
    // easel
    '<g stroke="#6b4a2c" stroke-width="9" stroke-linecap="round"><line x1="700" y1="190" x2="640" y2="520"/><line x1="700" y1="190" x2="760" y2="520"/><line x1="700" y1="200" x2="700" y2="470"/></g>' +
    '<rect x="635" y="345" width="130" height="10" fill="#6b4a2c"/>' +
    // workbench
    '<rect x="220" y="415" width="330" height="18" fill="#6b4a2c"/><rect x="236" y="433" width="16" height="120" fill="#4a3524"/><rect x="518" y="433" width="16" height="120" fill="#4a3524"/>' +
    '<rect x="270" y="433" width="120" height="44" fill="#5a3f28"/><circle cx="330" cy="455" r="5" fill="#d6a938"/>' +
    '<rect x="470" y="395" width="10" height="20" fill="#2f6fb0"/><rect x="486" y="391" width="10" height="24" fill="#b8323a"/><rect x="502" y="397" width="10" height="18" fill="#e3b23c"/>' +
    // stool
    '<rect x="150" y="470" width="70" height="10" fill="#5a4230"/><line x1="160" y1="480" x2="150" y2="560" stroke="#4a3524" stroke-width="7"/><line x1="210" y1="480" x2="220" y2="560" stroke="#4a3524" stroke-width="7"/>' +
    '</svg>';

  // The other stages use a real picture of the place (see pictures/maps/SOURCES.md), cropped
  // to fill the map and dimmed a little so the spots and their labels stay readable.
  function photo(file) {
    return '<svg viewBox="0 0 1000 600" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<image href="pictures/maps/' + file + '" width="1000" height="600" preserveAspectRatio="xMidYMid slice"/>' +
      '<rect width="1000" height="600" fill="rgba(20,16,13,0.22)"/></svg>';
  }

  // Where the ten spots go when a stage does not place them itself: three rows, the finale
  // (the last picture) top middle, nudged a little per stage so the maps do not all match.
  const SLOTS = [[110, 300], [370, 300], [630, 300], [890, 300], [230, 480], [500, 480], [770, 480], [230, 110], [770, 110], [500, 110]];
  function autoSpots(stage) {
    const r = window.Art.rng(stage.global * 977 + 13), spots = {};
    const list = stage.puzzles;
    list.forEach(function (p, i) {
      const s = p.finale ? SLOTS[9] : SLOTS[i % 9];
      spots[p.id] = [Math.round(s[0] + (r() - 0.5) * 60), Math.round(s[1] + (r() - 0.5) * 40)];
    });
    return spots;
  }

  // Maps.get(stage): { svg, spots } for a stage from Story.stages. stage.map is 'workshop' for
  // the drawn workshop, or a file in pictures/maps/. stage.spots ({ id: [x, y] } in the map's
  // 1000 x 600 space) places some or all spots by hand.
  const cache = {};
  window.Maps = {
    get: function (stage) {
      if (!cache[stage.key]) {
        cache[stage.key] = {
          svg: stage.map === 'workshop' ? workshop : photo(stage.map),
          spots: Object.assign(autoSpots(stage), stage.spots || {})
        };
      }
      return cache[stage.key];
    }
  };
})();
