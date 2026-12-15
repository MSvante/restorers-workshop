// Pictures. Each one is a file in pictures/ (see the SOURCES files there), loaded the first
// time it is needed. A scene is a way of showing a file: whole, or cropped square (the ring
// puzzle needs a square) with cy picking the vertical position of the crop.
// Art.define(name, { file, square, cy }) adds a scene; Art.load(names) loads their files;
// Art.render(name, height) returns a canvas with the scene, once it is loaded.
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

  // Scenes from before pictures were defined in the chapter files: the file has the scene's
  // name unless `file` says otherwise.
  const SCENES = {
    wave: {}, apples: {}, grandejatte: {}, train: {}, bedroom: {}, chariot: {},
    paris: { square: true, cy: 0.5 },
    portrait: { square: true, cy: 0.62 },
    skagen: {}, blueroom: {}, pynten: {}, dust: {}, bonfire: {}, cauldron: {}, horns: {},
    hurra: { square: true },
    bonfireround: { file: 'bonfire', square: true },
    twosisters: {}, lilies: {}, wheat: {}, millinery: {}, bath: {}, toilette: {}, moulin: {},
    rowers: { square: true },
    moulinround: { file: 'moulin', square: true },
    shower: {}, plum: {}, kajikazawa: {}, kanbara: {}, ejiri: {}, fireworks: {}, cat: {}, oniji: {},
    plumround: { file: 'plum', square: true, cy: 0.42 }
  };
  const files = {}; // file -> Promise of its Image
  const images = {}; // file -> Image, once loaded

  function define(name, sc) { SCENES[name] = sc; }
  function fileOf(name) {
    const sc = SCENES[name];
    if (!sc) throw new Error('No such picture: ' + name);
    return sc.file || name;
  }
  function loadFile(file) {
    if (!files[file]) {
      files[file] = new Promise(function (resolve, reject) {
        const im = new Image();
        im.onload = function () { images[file] = im; resolve(im); };
        im.onerror = function () { delete files[file]; reject(new Error('Picture failed to load: ' + file)); };
        im.src = 'pictures/' + file + '.jpg';
      });
    }
    return files[file];
  }
  function load(names) {
    return Promise.all([].concat(names).map(function (n) { return loadFile(fileOf(n)); }));
  }
  function loaded(name) { return !!images[fileOf(name)]; }

  function render(name, height) {
    const sc = SCENES[name], im = images[fileOf(name)];
    let sx = 0, sy = 0, sw = im.width, sh = im.height;
    if (sc.square) {
      const side = Math.min(sw, sh);
      sx = (sw - side) * (sc.cx == null ? 0.5 : sc.cx);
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

  window.Art = { render: render, load: load, loaded: loaded, define: define, rng: rng, scenes: SCENES };
})();
