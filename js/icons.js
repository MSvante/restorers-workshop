// A small drawn mark for each kind of puzzle. TypeIcons.svg(type) returns an <svg> string
// drawn in currentColor, on a 24 x 24 grid, so it takes the colour and size of its parent.
(function () {
  'use strict';

  // The Loom: three strands each way, going over and under in turn.
  function weave() {
    const at = [6, 12, 18], from = 2.5, to = 21.5, gap = 2.3;
    let d = '';
    function strand(i, across) {
      let a = from;
      at.forEach(function (c, j) {
        const under = across ? (i + j) % 2 === 1 : (i + j) % 2 === 0;
        if (!under) return;
        d += across ? 'M' + a + ' ' + at[i] + 'H' + (c - gap) : 'M' + at[i] + ' ' + a + 'V' + (c - gap);
        a = c + gap;
      });
      d += across ? 'M' + a + ' ' + at[i] + 'H' + to : 'M' + at[i] + ' ' + a + 'V' + to;
    }
    at.forEach(function (c, i) { strand(i, true); strand(i, false); });
    return '<path d="' + d + '" stroke-width="2.2"/>';
  }

  const DRAW = {
    // Mosaic Drift: two tiles trading places
    swap: '<rect x="3" y="3" width="7" height="7" rx="1" fill="currentColor" fill-opacity="0.3"/>' +
      '<rect x="14" y="14" width="7" height="7" rx="1" fill="currentColor" fill-opacity="0.3"/>' +
      '<path d="M12.5 5.5c4.5 0 6 1.5 6 6M16.3 9.6l2.2 2.2 2.2-2.2M11.5 18.5c-4.5 0-6-1.5-6-6M7.7 14.4l-2.2-2.2-2.2 2.2"/>',
    // Palimpsest: a jigsaw piece
    jigsaw: '<path d="M4 7h5a2.5 2.5 0 1 1 4 0h5v5a2.5 2.5 0 1 1 0 4v5h-5a2.5 2.5 0 1 0-4 0H4v-5a2.5 2.5 0 1 0 0-4z" fill="currentColor" fill-opacity="0.15"/>',
    // Clockwork Halo: rings, each turned a different way
    rings: '<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2.4"/>' +
      '<circle cx="12" cy="2.5" r="1.4" fill="currentColor"/><circle cx="16.2" cy="7.8" r="1.4" fill="currentColor"/><circle cx="9.6" cy="12" r="1.1" fill="currentColor"/>',
    // The Loom: threads woven over and under
    loom: weave(),
    // Looking Glass: a shape and its mirror image across a dashed line
    lens: '<path d="M12 3v18" stroke-dasharray="2 2.2"/><path d="M3.5 19h6V9z" fill="currentColor" fill-opacity="0.35"/><path d="M20.5 19h-6V9z"/>' +
      '<path d="M7 5.5c3-2.6 7-2.6 10 0M15 3.6l2 1.9-2.6.6"/>',
    // Five Trays: a long strip over five trays
    trays: '<rect x="3.5" y="5" width="17" height="4.5" rx="1" transform="rotate(-7 12 7.25)" fill="currentColor" fill-opacity="0.25"/>' +
      '<path d="M2.5 16v4h3v-4M6.5 16v4h3v-4M10.5 16v4h3v-4M14.5 16v4h3v-4M18.5 16v4h3v-4"/>',
    // Seven: the seven pieces of a tangram
    seven: '<rect x="4" y="4" width="16" height="16"/><path d="M4 4l12 12M20 4L4 20M12 20l8-8M16 8l4 4M8 16h8"/>',
    // Wandering Windows (not in the chapters yet)
    windows: '<rect x="3.5" y="3.5" width="17" height="17" rx="1"/><path d="M12 3.5v17M3.5 12h17"/><rect x="13.5" y="5" width="5.5" height="5.5" fill="currentColor" fill-opacity="0.35"/>'
  };

  function svg(type) {
    return '<svg class="typeicon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (DRAW[type] || '') + '</svg>';
  }

  window.TypeIcons = { svg: svg, types: Object.keys(DRAW) };
})();
