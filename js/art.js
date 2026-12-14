// Pictures. The paintings are embedded in pictures.js (see pictures/SOURCES.md).
// Art.render(name, height) returns a canvas with the picture, cropped square where
// the scene says so.
(function () {
  'use strict';

  function rng(seed) {
    let s = seed >>> 0;
    return function () {
      s += 0x6D2B79F5;
      let t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // square: crop to a square (needed by the ring puzzle); cy picks the vertical position.
  const SCENES = {
    wave: {},
    apples: {},
    grandejatte: {},
    paris: { square: true, cy: 0.5 },
    train: {},
    portrait: { square: true, cy: 0.62 },
    bedroom: {},
    skagen: {},
    blueroom: {},
    hurra: { square: true },
    pynten: {},
    dust: {},
    bonfire: {},
    cauldron: {},
    chariot: {},
    horns: {},
    bonfireround: { file: 'bonfire', square: true },
    // chapter 3: Paris
    twosisters: {}, lilies: {}, wheat: {}, millinery: {}, bath: {}, toilette: {}, moulin: {},
    rowers: { square: true },
    moulinround: { file: 'moulin', square: true },
    // chapter 4: Edo
    shower: {}, plum: {}, kajikazawa: {}, kanbara: {}, ejiri: {}, fireworks: {}, cat: {}, oniji: {},
    plumround: { file: 'plum', square: true, cy: 0.42 }
  };
  const images = {};

  const ready = Promise.all(Object.keys(SCENES).map(function (name) {
    return new Promise(function (resolve, reject) {
      const im = new Image();
      im.onload = function () { images[name] = im; resolve(); };
      im.onerror = function () { reject(new Error('Picture failed to load: ' + name)); };
      im.src = window.PictureData[SCENES[name].file || name];
    });
  }));

  function render(name, height) {
    const sc = SCENES[name], im = images[name];
    let sx = 0, sy = 0, sw = im.width, sh = im.height;
    if (sc.square) {
      const side = Math.min(sw, sh);
      sx = (sw - side) / 2;
      sy = (sh - side) * (sc.cy == null ? 0.5 : sc.cy);
      sw = sh = side;
    }
    const c = document.createElement('canvas');
    c.height = Math.round(height);
    c.width = Math.round(height * sw / sh);
    const ctx = c.getContext('2d');
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(im, sx, sy, sw, sh, 0, 0, c.width, c.height);
    return c;
  }

  window.Art = { render: render, ready: ready, rng: rng };
})();
