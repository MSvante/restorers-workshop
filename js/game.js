// Design D, "The pinboard": the hub is the wall of Agnes's workshop. Every place you reach is
// a postcard pinned on a map sheet, joined to the one before by a red string; tapping a
// postcard zooms into that place. The puzzle runner, progress and rewards are the shared
// game's (js/game.js), changed only where they meet the hub.
(function () {
  'use strict';
  const S = window.Story.build(), Art = window.Art, Puzzles = window.Puzzles, Sheets = window.Sheets;
  // Development: ?dev opens everything (its own save). ?dev&upto=3-2 instead builds a game
  // that has travelled as far as 3-2 (fresh on every load, for screenshots). ?dev&arrive=3-2
  // plays the arrival at 3-2 again. ?dev&stage=3-2 opens that place, ?dev&play=<id> a puzzle.
  const DEV = /[?&]dev\b/.test(location.search);
  function param(name) { const m = new RegExp('[?&]' + name + '=([^&]+)').exec(location.search); return m ? decodeURIComponent(m[1]) : null; }
  const UPTO = DEV ? param('upto') : null;
  const KEY = DEV ? 'restorers-workshop-dev' + (UPTO ? '-upto' : '') : 'restorers-workshop-v1';
  const START_HINTS = 3, TIMED_PRIZE = 3;
  const $ = function (id) { return document.getElementById(id); };
  const STAGE = {};
  S.stages.forEach(function (st) { STAGE[st.key] = st; });
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  function still() { return motion.matches; }

  let state = load();
  let cur = null;        // the puzzle being played
  let view = null;       // the place the board calls "here"; null = follow progress
  let placeKey = null;   // the place open in the place view, or null for the board
  let arriving = null;   // the place whose postcard is on its way in
  let unsealing = null;  // the place whose sealed picture was just opened, until the seal is seen to break
  let boardScroll = 0;
  let loopDrawing = false; // the last string is being drawn, back to where it began

  function pick(key) {
    const pool = S.puzzles.filter(function (p) { return p.stage === key && !p.finale; });
    return pool.length ? pool[Math.floor(Math.random() * pool.length)].id : null;
  }
  function nextStage(key) { return S.stages[STAGE[key].global + 1] || null; }
  function prevStage(key) { return S.stages[STAGE[key].global - 1] || null; }
  const SKIPPED = -1;
  function fresh() {
    const keys = {}, timed = {};
    S.stages.forEach(function (st) { keys[st.key] = pick(st.key); timed[st.key] = pick(st.key); });
    return { solved: {}, hints: START_HINTS, tokens: 0, fragments: 0, intro: false, keys: keys, timed: timed, timedWon: {}, timedTried: {}, got: {}, unlocked: { '1-1': true }, finaleOpen: {}, progress: {}, seen: {}, arrived: {} };
  }
  function dev(st) {
    if (!DEV) return st;
    if (UPTO && STAGE[UPTO]) {
      const g = STAGE[UPTO].global, day = 86400000;
      S.stages.forEach(function (s) {
        if (s.global > g) return;
        st.unlocked[s.key] = true; st.seen[s.key] = true;
        st.arrived[s.key] = Date.now() - (g - s.global) * 2 * day;
        if (s.global === g) return;
        st.finaleOpen[s.key] = true;
        s.puzzles.forEach(function (p) { st.solved[p.id] = Math.round(p.par * 0.8); st.got[p.id] = true; });
      });
      STAGE[UPTO].puzzles.filter(function (p) { return !p.finale; }).slice(0, 4).forEach(function (p) { st.solved[p.id] = Math.round(p.par * 0.9); st.got[p.id] = true; });
      st.fragments = STAGE[UPTO].chapter - 1;
      if (st.solved[st.keys[UPTO]] != null) st.finaleOpen[UPTO] = true; // its key was among those
    } else {
      S.stages.forEach(function (s) { st.unlocked[s.key] = true; st.finaleOpen[s.key] = true; st.seen[s.key] = true; });
    }
    if (/[?&]whole\b/.test(location.search)) { st.fragments = 7; st.wholeSeen = false; }
    const again = param('arrive');
    if (again && STAGE[again] && st.unlocked[again]) delete st.seen[again];
    st.hints = 99; st.tokens = 99; st.intro = true;
    if (!/[?&]whole\b/.test(location.search)) st.wholeSeen = true;
    return st;
  }
  function load() { return dev(UPTO ? fresh() : read()); }
  function read() {
    try {
      const j = JSON.parse(localStorage.getItem(KEY));
      if (j && j.solved) {
        // saves from before stages: chapter n's picks and locks belong to its first stage now
        ['keys', 'timed', 'timedWon', 'timedTried', 'unlocked', 'finaleOpen'].forEach(function (f) {
          const o = j[f] || {};
          Object.keys(o).forEach(function (k) { if (/^\d+$/.test(k)) { o[k + '-1'] = o[k]; delete o[k]; } });
        });
        const st = Object.assign(fresh(), j);
        st.keys = Object.assign(fresh().keys, j.keys);
        st.timed = Object.assign(fresh().timed, j.timed);
        S.puzzles.forEach(function (p) {
          if (p.finale && st.keys[p.stage] === p.id) st.keys[p.stage] = pick(p.stage);
          if (st.solved[p.id] == null) return;
          st.unlocked[p.stage] = true;
          st.got[p.id] = true;
          const next = nextStage(p.stage);
          if (p.finale) { st.finaleOpen[p.stage] = true; if (next) st.unlocked[next.key] = true; }
        });
        Object.keys(st.keys).forEach(function (k) { if (st.solved[st.keys[k]] != null) st.finaleOpen[k] = true; });
        if (!j.seen) Object.keys(st.unlocked).forEach(function (k) { st.seen[k] = true; }); // a save from before arrivals
        if (j.hints == null) st.hints = Math.max(START_HINTS, j.loupe || 0); // saves from when hints were a found tool
        delete st.loupe; delete st.hasLoupe; delete st.hasLamp;
        return st;
      }
    } catch (e) { window.saveError = String(e && e.stack); }
    return fresh();
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* play without saving */ } }

  function done(p) { return state.solved[p.id] != null; }
  function took(p) { return state.solved[p.id] === SKIPPED ? 'Skipped with a free puzzle.' : 'Restored in ' + clock(state.solved[p.id]) + '.'; }
  function isTimed(p) { return state.timed[p.stage] === p.id && !state.timedWon[p.stage] && !state.timedTried[p.stage]; }
  function clock(sec) {
    const s = Math.floor(sec);
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  }
  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }
  function cover(p) { return p.cover || (p.file ? p.id : p.stages[p.stages.length - 1].scene); }
  function kind(p) { return p.stages.map(function (st) { return S.typeName(st.type); }).join(', then '); }
  // the drawn mark of each kind of puzzle in p, in the order they are played
  function marks(p) {
    const m = el('span', 'marks' + (p.stages.length > 1 ? ' many' : ''));
    m.innerHTML = p.stages.map(function (st) { return TypeIcons.svg(st.type); }).join('');
    return m;
  }
  function paintInto(box, scene, height) {
    if (Art.loaded(scene)) { box.appendChild(Art.render(scene, height)); return; }
    Art.load(scene).then(function () { box.replaceChildren(Art.render(scene, height)); }, function () { /* leave it blank */ });
  }
  function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function stageOpen(key) { return !!state.unlocked[key]; }
  function stageDone(st) { return st.puzzles.every(done); }
  function currentStage() {
    const open = S.stages.filter(function (st) { return stageOpen(st.key) && (state.seen[st.key] || st.key === arriving); });
    if (!open.length) return '1-1';
    const busy = open.filter(function (st) { return st.puzzles.some(function (p) { return !done(p); }); });
    const list = busy.length ? busy : open;
    return list[list.length - 1].key;
  }
  function here() { return view && stageOpen(view) && state.seen[view] ? view : currentStage(); }

  // ---- What the postcards wear --------------------------------------------------

  const STAMP = {
    '2-1': ['DANMARK', '10 ØRE'], '2-2': ['NORGE', '10 ØRE'], '2-3': ['SVERIGE', '10 ÖRE'], '2-4': ['NEDERLAND', '5 CENT'], '2-5': ['POSTAGE', 'ONE PENNY'],
    3: ['FRANCE', '25 C'], 4: ['NIPPON', '3 SEN'], 5: ['U.S. POSTAGE', '2 CENTS'], 6: ['ITALIA', '20 C'],
    '7-1': ['ÖSTERREICH', '10 H'], '7-2': ['ÖSTERREICH', '10 H'], '7-3': ['DEUTSCHLAND', '10 PF'], '7-4': ['DEUTSCHLAND', '10 PF']
  };
  const INKS = { 2: '#9c2f36', 3: '#2c4c86', 4: '#3c6a42', 5: '#5b3a7c', 6: '#a1561f', 7: '#2b6466' };
  const TILT = [0, -0.9, 0.8, -0.6, 1, -0.8, 0.6];
  // where each postcard's pin goes on its sheet (sheet units, 1000 wide): near its place, laid
  // out so that the string runs from card to card without burying any of them
  const POS = {
    '1-1': [835, 120], '1-2': [470, 40], '1-3': [150, 200], '1-4': [150, 630], '1-5': [560, 640],
    '2-1': [560, 330], '2-2': [260, 90], '2-3': [790, 110], '2-4': [420, 600], '2-5': [150, 560],
    '3-1': [640, 190], '3-2': [360, 330], '3-3': [700, 600], '3-4': [390, 30], '3-5': [170, 570],
    '4-1': [830, 170], '4-2': [790, 480], '4-3': [500, 450], '4-4': [190, 470], '4-5': [370, 110],
    '5-1': [145, 330], '5-2': [330, 100], '5-3': [530, 330], '5-4': [780, 55], '5-5': [850, 330],
    '6-1': [700, 660], '6-2': [330, 600], '6-3': [250, 330], '6-4': [310, 70], '6-5': [640, 120],
    '7-1': [300, 1180], '7-2': [740, 1100], '7-3': [560, 780], '7-4': [620, 420], '7-5': [330, 180]
  };
  // what is pinned on the string between one chapter and the next
  const TICKETS = {
    2: ['Railway ticket', 'North', 'Single, second class'],
    3: ['Claim ticket', 'No. 4471', 'Harbour office, one crate'],
    4: ['Shipping label', 'To Yokohama', 'From Pont-Aven'],
    5: ['Steamer ticket', 'To San Francisco', 'Two berths'],
    6: ['Steamer ticket', 'To Naples', 'Two berths'],
    7: ['Night train', 'Over the Alps', 'Venice to the north']
  };
  const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
  function postdate(t) { const d = new Date(t); return d.getDate() + ' ' + ROMAN[d.getMonth()] + ' ' + String(d.getFullYear()).slice(2); }
  function chapterName(ch) { return S.chapterInfo[ch].name; }
  function isSnap(st) { return st.chapter === 1 || st.map === 'workshop'; }

  // ---- The board -----------------------------------------------------------------

  function shownStages() {
    return S.stages.filter(function (st) { return stageOpen(st.key) && (state.seen[st.key] || st.key === arriving); });
  }

  function renderHub() {
    const restored = S.puzzles.filter(done).length;
    document.documentElement.style.setProperty('--light', String(restored / S.puzzles.length));
    $('progress').textContent = restored + ' of ' + S.puzzles.length + ' pictures restored' + (DEV ? ' · dev' : '');
    $('nhints').textContent = state.hints;
    $('ntokens').textContent = state.tokens;
    $('nscraps').textContent = state.fragments + '/7';
    const h = STAGE[here()];
    $('gohere').textContent = 'Go to ' + h.name;
    $('gohere').hidden = !!arriving || placeKey === h.key;
    renderBoard();
    renderCorner();
    if (placeKey) renderPlace();
  }

  function renderBoard() {
    const journey = $('journey');
    journey.replaceChildren();
    const shown = shownStages(), hereKey = here();
    const chapters = [];
    shown.forEach(function (st) { if (chapters.indexOf(st.chapter) < 0) chapters.push(st.chapter); });
    chapters.forEach(function (ch, i) {
      journey.appendChild(region(ch, i, shown.filter(function (st) { return st.chapter === ch; }), hereKey));
    });
    const last = shown[shown.length - 1], next = last && nextStage(last.key);
    if (next && next.chapter !== last.chapter && !(stageOpen(next.key) && next.key !== arriving)) {
      const r = el('section', 'region blank side' + (chapters.length % 2 ? 'R' : 'L'));
      const sheet = el('div', 'sheet facedown');
      sheet.innerHTML = Sheets.blank();
      sheet.appendChild(el('div', 'chtag', 'Chapter ' + next.chapter));
      const q = el('div', 'nextmark big');
      q.style.left = '50%'; q.style.top = '52%';
      sheet.appendChild(q);
      r.appendChild(sheet);
      journey.appendChild(r);
    }
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.id = 'strings';
    journey.appendChild(svg);
    journey.appendChild(el('div', '', '')).id = 'pins';
    drawStrings();
  }

  function region(ch, i, stages, hereKey) {
    const r = el('section', 'region side' + (i % 2 ? 'R' : 'L') + (ch === 1 ? ' house' : ''));
    r.dataset.ch = ch;
    if (arriving && stages.length === 1 && stages[0].key === arriving) r.classList.add('newregion');
    const sz = Sheets.size(ch);
    const sheet = el('div', 'sheet');
    sheet.style.aspectRatio = sz[0] + ' / ' + sz[1];
    sheet.style.setProperty('--tilt', TILT[ch - 1] + 'deg');
    sheet.innerHTML = Sheets.svg(ch);
    sheet.appendChild(el('span', 'cpin l'));
    sheet.appendChild(el('span', 'cpin r'));
    const tag = el('div', 'chtag');
    tag.appendChild(el('small', '', 'Chapter ' + ch));
    tag.appendChild(el('b', '', chapterName(ch)));
    sheet.appendChild(tag);
    stages.forEach(function (st) {
      const at = Sheets.at(st.key);
      const dot = el('span', 'placedot');
      dot.dataset.key = st.key;
      dot.style.left = at[0] / sz[0] * 100 + '%';
      dot.style.top = at[1] / sz[1] * 100 + '%';
      sheet.appendChild(dot);
    });
    // where the trail goes next, pencilled in
    const last = stages[stages.length - 1], next = nextStage(last.key);
    if (next && next.chapter === ch && (!stageOpen(next.key) || !state.seen[next.key]) && next.key !== arriving) {
      const at = Sheets.at(next.key), q = el('div', 'nextmark');
      q.style.left = at[0] / sz[0] * 100 + '%';
      q.style.top = at[1] / sz[1] * 100 + '%';
      q.title = state.finaleOpen[last.key] ? 'The way on is open: restore the last picture in ' + last.name + '.' : 'Somewhere here, next. Restore the last picture in ' + last.name + ' to find out.';
      sheet.appendChild(q);
    }
    stages.forEach(function (st) { sheet.appendChild(postcard(st, sz, st.key === hereKey)); });
    r.appendChild(sheet);
    return r;
  }

  function postcard(st, sz, isHere) {
    const at = POS[st.key] || Sheets.at(st.key);
    const snap = isSnap(st);
    const solvedN = st.puzzles.filter(done).length;
    const c = el('button', 'pc' + (snap ? ' snap' : '') + (isHere ? ' here' : '') + (solvedN === 10 ? ' done' : '') + (st.key === arriving ? ' incoming' : ''));
    c.type = 'button';
    c.dataset.key = st.key;
    const rot = ((hash(st.key) % 9) - 4) * 0.9;
    c.style.setProperty('--r', rot + 'deg');
    c.style.left = at[0] / sz[0] * 100 + '%';
    c.style.top = at[1] / sz[1] * 100 + '%';
    c.setAttribute('aria-label', st.name + ', ' + solvedN + ' of 10 restored' + (isHere ? ', you are here' : ''));
    c.appendChild(el('span', 'anchor'));
    const face = el('span', 'face');
    const photo = el('span', 'photo');
    if (st.map === 'workshop') photo.innerHTML = window.Maps.get(st).svg.replace('<svg ', '<svg preserveAspectRatio="xMidYMid slice" ');
    else {
      const img = el('img');
      img.alt = '';
      img.loading = 'lazy';
      img.decoding = 'async';
      img.src = 'assets/thumbs/' + st.map;
      photo.appendChild(img);
    }
    face.appendChild(photo);
    const cap = el('span', 'cap');
    cap.appendChild(el('span', 'name' + (st.name.length > 11 ? ' long' : ''), st.name));
    const dots = el('span', 'dots');
    st.puzzles.forEach(function (p) { dots.appendChild(el('i', done(p) ? 'on' : p.finale ? 'fin' : '')); });
    cap.appendChild(dots);
    face.appendChild(cap);
    c.appendChild(face);
    if (!snap) {
      const sp = STAMP[st.key] || STAMP[st.chapter] || ['', ''];
      const stamp = el('span', 'stamp');
      stamp.style.setProperty('--ink', INKS[st.chapter] || '#7a3a2a');
      const sim = el('span', 'sim');
      if (st.map !== 'workshop') sim.style.backgroundImage = 'url("assets/thumbs/' + st.map + '")';
      stamp.appendChild(sim);
      stamp.appendChild(el('b', '', sp[1]));
      stamp.appendChild(el('i', '', sp[0]));
      c.appendChild(stamp);
      c.insertAdjacentHTML('beforeend', postmark(st));
    }
    if (solvedN === 10) c.appendChild(el('span', 'restored', 'Restored'));
    if (isHere) c.appendChild(el('span', 'heretag', 'you are here'));
    c.addEventListener('click', function () { if (!arriving) openPlace(st.key, c); });
    return c;
  }

  function postmark(st) {
    const id = 'pm' + st.key, t = state.arrived[st.key];
    const name = st.name.replace(/^The /, '').toUpperCase();
    return '<svg class="postmark" viewBox="0 0 170 100" aria-hidden="true" style="--rot:' + ((hash(st.key + 'p') % 40) - 20) + 'deg">' +
      '<defs><path id="' + id + '" d="M50 50m-33 0a33 33 0 1 1 66 0a33 33 0 1 1 -66 0"/></defs>' +
      '<circle cx="50" cy="50" r="45" /><circle cx="50" cy="50" r="24" />' +
      '<text font-size="' + (name.length > 12 ? 10 : 12.5) + '" letter-spacing="1.2"><textPath href="#' + id + '" startOffset="2">' + name + ' &#183; ' + name + '</textPath></text>' +
      (t ? '<text x="50" y="55" text-anchor="middle" font-size="12.5">' + postdate(t) + '</text>' : '<path d="M34 50h32" />') +
      '<path class="wave" d="M98 30q9-7 18 0t18 0t18 0t18 0M98 44q9-7 18 0t18 0t18 0t18 0M98 58q9-7 18 0t18 0t18 0t18 0M98 72q9-7 18 0t18 0t18 0t18 0"/></svg>';
  }

  // The red string: pin to pin in the order the places were reached. It is wound round extra
  // pins to keep it off the postcards, and between chapters it runs out over the cork (the margin
  // beside a sheet or the gap below it) rather than across the maps; the ticket rides on that
  // stretch. A pencil line runs from the newest pin to the question mark ahead.
  const NS = 'http://www.w3.org/2000/svg';
  function hits(p, q, r) { // does segment p-q pass through rectangle r = [x0, y0, x1, y1]?
    let t0 = 0, t1 = 1;
    const dx = q[0] - p[0], dy = q[1] - p[1];
    const P = [-dx, dx, -dy, dy], Q = [p[0] - r[0], r[2] - p[0], p[1] - r[1], r[3] - p[1]];
    for (let i = 0; i < 4; i++) {
      if (P[i] === 0) { if (Q[i] < 0) return false; continue; }
      const t = Q[i] / P[i];
      if (P[i] < 0) { if (t > t1) return false; if (t > t0) t0 = t; } else { if (t < t0) return false; if (t < t1) t1 = t; }
    }
    return t1 - t0 > 0.002;
  }
  function route(p, q, obstacles, depth) {
    if (depth > 3) return [p, q];
    let worst = -1, area = 0;
    obstacles.forEach(function (r, i) { if (hits(p, q, r)) { const a = (r[2] - r[0]) * (r[3] - r[1]); if (a > area) { area = a; worst = i; } } });
    if (worst < 0) return [p, q];
    const r = obstacles[worst], m = 13;
    const corners = [[r[0] - m, r[1] - m], [r[2] + m, r[1] - m], [r[0] - m, r[3] + m], [r[2] + m, r[3] + m]];
    let best = null, bl = Infinity;
    corners.forEach(function (c) {
      const l = Math.hypot(c[0] - p[0], c[1] - p[1]) + Math.hypot(q[0] - c[0], q[1] - c[1]);
      if (l < bl) { bl = l; best = c; }
    });
    const rest = obstacles.filter(function (o, i) { return i !== worst; });
    const a = route(p, best, rest, depth + 1), b = route(best, q, rest, depth + 1);
    return a.concat(b.slice(1));
  }
  function strand(pts) { // a polyline with a little sag on every stretch between pins
    let d = 'M' + pts[0][0].toFixed(1) + ' ' + pts[0][1].toFixed(1);
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i], len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      const sag = Math.min(18, len * 0.045) * Math.abs(b[0] - a[0]) / len;
      d += 'Q' + ((a[0] + b[0]) / 2).toFixed(1) + ' ' + ((a[1] + b[1]) / 2 + sag).toFixed(1) + ' ' + b[0].toFixed(1) + ' ' + b[1].toFixed(1);
    }
    return d;
  }
  function drawStrings() {
    const journey = $('journey'), svg = $('strings'), pins = $('pins');
    if (!svg || $('hub').hidden) return;
    const box = journey.getBoundingClientRect(), W = box.width;
    svg.setAttribute('viewBox', '0 0 ' + box.width + ' ' + box.height);
    svg.setAttribute('width', box.width);
    svg.setAttribute('height', box.height);
    svg.replaceChildren();
    pins.replaceChildren();
    journey.querySelectorAll('.ticket').forEach(function (t) { t.remove(); });
    function rel(e) { const r = e.getBoundingClientRect(); return [r.left - box.left, r.top - box.top, r.right - box.left, r.bottom - box.top]; }
    function centre(e) { const r = rel(e); return [(r[0] + r[2]) / 2, (r[1] + r[3]) / 2]; }
    function path(d, cls) { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); p.setAttribute('class', cls); svg.appendChild(p); return p; }
    function pin(at, cls, key) {
      const h = el('span', 'pinhead' + (cls ? ' ' + cls : ''));
      if (key) h.dataset.key = key;
      h.style.left = at[0] + 'px'; h.style.top = at[1] + 'px';
      pins.appendChild(h);
    }
    const cards = Array.prototype.slice.call(journey.querySelectorAll('.pc'));
    const pts = cards.map(function (c) { return centre(c.querySelector('.anchor')); });
    const rects = cards.map(function (c) { const r = rel(c); return [r[0] + 3, r[1] + 3, r[2] - 3, r[3] - 3]; });
    // a postcard's own top edge, round its pin, may carry string; the rest of it may not
    function obstaclesFor(i, j) {
      return rects.map(function (r, k) { return k === i || k === j ? [r[0], Math.max(r[1], pts[k][1] + 24), r[2], r[3]] : r; });
    }
    // a thread from each place on the map to its postcard, when they sit apart
    cards.forEach(function (c, i) {
      const dot = journey.querySelector('.placedot[data-key="' + c.dataset.key + '"]');
      if (!dot) return;
      const d = centre(dot), p = pts[i];
      if (Math.hypot(d[0] - p[0], d[1] - p[1]) > 18) path('M' + d[0] + ' ' + d[1] + 'L' + p[0] + ' ' + p[1], 'thread' + (c.classList.contains('incoming') ? ' later' : ''));
    });
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i], to = cards[i].dataset.key, later = to === arriving ? ' later' : '';
      const obs = obstaclesFor(i - 1, i);
      let line, ticketAt = null;
      const ch = STAGE[to].chapter;
      if (ch !== STAGE[cards[i - 1].dataset.key].chapter) {
        const ra = cards[i - 1].closest('.region'), rb = cards[i].closest('.region');
        const sa = rel(ra.querySelector('.sheet')), sb = rel(rb.querySelector('.sheet'));
        const gy = (sa[3] + sb[1]) / 2;
        // leave sheet A by its foot or out over its free side, and come into sheet B from its
        // head, its free side, or round underneath it: whichever lays the least string on the maps
        const freeA = ra.classList.contains('sideL') ? W - sa[2] : sa[0], freeB = rb.classList.contains('sideL') ? W - sb[2] : sb[0];
        const ax = ra.classList.contains('sideL') ? sa[2] + Math.min(30, freeA / 2) : sa[0] - Math.min(30, freeA / 2);
        const bx = rb.classList.contains('sideL') ? sb[2] + Math.min(30, freeB / 2) : sb[0] - Math.min(30, freeB / 2);
        const cost = function (map, cork) { return map * 1.6 + cork * 0.35; };
        const outs = [{ w: [[a[0], gy]], c: cost(sa[3] - a[1], 0) }];
        if (freeA > 36) outs.push({ w: [[ax, a[1]], [ax, gy]], c: cost(Math.abs(ax - a[0]), gy - a[1]) });
        const ins = [{ w: [[b[0], gy]], c: cost(b[1] - sb[1], 0) }];
        if (freeB > 36) {
          ins.push({ w: [[bx, gy], [bx, b[1]]], c: cost(Math.abs(bx - b[0]), b[1] - gy) });
          const under = sb[3] + 20;
          ins.push({ w: [[bx, gy], [bx, under], [b[0], under]], c: cost(sb[3] - b[1], under - gy + Math.abs(bx - b[0])) + 40 });
        }
        const pickBest = function (list) { return list.reduce(function (m, o) { return o.c < m.c ? o : m; }).w; };
        const wa = pickBest(outs), wb = pickBest(ins);
        const legA = route(a, wa[0], obs, 0), legB = route(wb[wb.length - 1], b, obs, 0);
        line = legA.concat(wa.slice(1), wb.slice(0, -1), legB);
        // the ticket rides on the longest stretch that lies wholly on the cork
        const cork = wa.concat(wb);
        let bestLen = -1;
        for (let k = 1; k < cork.length; k++) {
          const l = Math.hypot(cork[k][0] - cork[k - 1][0], cork[k][1] - cork[k - 1][1]);
          if (l > bestLen) { bestLen = l; ticketAt = [(cork[k][0] + cork[k - 1][0]) / 2, (cork[k][1] + cork[k - 1][1]) / 2]; }
        }
        if (bestLen < 60) ticketAt = [cork[0][0], gy];
        line.slice(1, -1).forEach(function (q) { pin(q, 'small' + later); });
      } else {
        line = route(a, b, obs, 0);
        line.slice(1, -1).forEach(function (q) { pin(q, 'small' + later); });
      }
      const d = strand(line);
      const g = document.createElementNS(NS, 'g');
      g.setAttribute('class', 'seg' + later);
      g.dataset.to = to;
      ['shadow', 'yarn', 'sheen'].forEach(function (k) { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); p.setAttribute('class', k); p.setAttribute('pathLength', '1'); g.appendChild(p); });
      svg.appendChild(g);
      if (ticketAt && TICKETS[ch]) {
        const t = TICKETS[ch], tk = el('button', 'ticket' + later);
        tk.type = 'button';
        tk.setAttribute('aria-label', t[0] + ': ' + t[1] + '. Read it again');
        tk.style.setProperty('--ink', INKS[ch] || '#7a3a2a');
        tk.appendChild(el('small', '', t[0]));
        tk.appendChild(el('b', '', t[1]));
        tk.appendChild(el('i', '', t[2]));
        tk.style.left = ticketAt[0] + 'px';
        tk.style.top = ticketAt[1] + 'px';
        tk.style.setProperty('--r', (((hash(to) % 7) - 3) * 2) + 'deg');
        tk.addEventListener('click', function () { showClue('ticket', ch); });
        journey.appendChild(tk);
        pin(ticketAt, 'small' + later);
      }
    }
    // the loop closes: once all seven scraps are home, a last string runs from Home back to the
    // workshop where it began, down the edge of the wall
    if (state.fragments >= 7 && cards.length > 5 && cards[cards.length - 1].dataset.key === '7-5' && cards[0].dataset.key === '1-1') {
      const a = pts[pts.length - 1], b = pts[0], x = 9;
      const line = route(a, [x, a[1]], obstaclesFor(pts.length - 1, -1), 0).concat(route([x, b[1]], b, obstaclesFor(0, -1), 0));
      const g = document.createElementNS(NS, 'g');
      g.setAttribute('class', 'seg loop' + (loopDrawing ? ' draw slow' : ''));
      ['shadow', 'yarn', 'sheen'].forEach(function (k) { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', strand(line)); p.setAttribute('class', k); p.setAttribute('pathLength', '1'); g.appendChild(p); });
      svg.appendChild(g);
      line.slice(1, -1).forEach(function (q) { pin(q, 'small'); });
    }
    const q = journey.querySelector('.nextmark');
    if (q && pts.length) {
      const a = pts[pts.length - 1], b = centre(q);
      path('M' + a[0] + ' ' + a[1] + 'L' + b[0] + ' ' + b[1], 'pencil' + (arriving ? ' later' : ''));
    }
    cards.forEach(function (c, i) {
      pin(pts[i], c.dataset.key === arriving ? 'later' : '', c.dataset.key);
      // the key found in a place hangs from its pin, and can be taken down and read
      const st = STAGE[c.dataset.key];
      if (state.finaleOpen[st.key] && (!DEV || UPTO) && c.dataset.key !== arriving) {
        const k = el('button', 'keytag');
        k.type = 'button';
        k.setAttribute('aria-label', 'The key found in ' + st.name + '. Read it again');
        k.style.left = pts[i][0] + 'px'; k.style.top = pts[i][1] + 'px';
        k.style.setProperty('--w', (rects[i][2] - rects[i][0]) + 'px');
        k.innerHTML = '<svg viewBox="0 0 40 70" aria-hidden="true"><path d="M20 0v12" class="cord"/><circle cx="20" cy="22" r="10"/><circle cx="20" cy="22" r="4" class="hole"/><path d="M20 32v32M20 50h8M20 58h6"/></svg>';
        k.addEventListener('click', function () { showClue('key', st.key); });
        pins.appendChild(k);
      }
    });
  }

  let redraw = 0;
  function scheduleStrings() { cancelAnimationFrame(redraw); redraw = requestAnimationFrame(function () { drawStrings(); }); }
  if (window.ResizeObserver) new ResizeObserver(scheduleStrings).observe($('journey'));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(scheduleStrings);

  function cardOf(key) { return $('journey').querySelector('.pc[data-key="' + key + '"]'); }

  function scrollToCard(key, smooth) {
    const c = cardOf(key);
    if (!c) return Promise.resolve();
    const r = c.getBoundingClientRect(), mid = (window.innerHeight + ($('ledge').offsetHeight || 0)) / 2;
    const y = Math.max(0, window.scrollY + r.top + r.height / 2 - mid);
    const board = $('board'), wide = board.scrollWidth > board.clientWidth + 2;
    const br = board.getBoundingClientRect(), x = board.scrollLeft + r.left + r.width / 2 - br.left - board.clientWidth / 2;
    if (!smooth || still() || (Math.abs(y - window.scrollY) < 4 && (!wide || Math.abs(x - board.scrollLeft) < 4))) {
      window.scrollTo(0, y);
      if (wide) board.scrollLeft = x;
      return Promise.resolve();
    }
    window.scrollTo({ top: y, behavior: 'smooth' });
    if (wide) board.scrollTo({ left: x, behavior: 'smooth' });
    return new Promise(function (res) {
      let last = -1, same = 0, n = 0;
      (function check() {
        n++;
        const now = window.scrollY + board.scrollLeft * 1000;
        if (Math.abs(now - last) < 0.5) same++; else same = 0;
        last = now;
        if (same > 4 || n > 120) res(); else requestAnimationFrame(check);
      })();
    });
  }

  // ---- Arriving at a new place ----------------------------------------------------

  function pendingArrival() {
    return S.stages.find(function (st) { return stageOpen(st.key) && !state.seen[st.key]; });
  }
  function maybeArrive() {
    if (arriving || cur || !$('card').hidden || !$('clue').hidden) return;
    const st = pendingArrival();
    if (!st) { if (state.fragments >= 7 && !state.wholeSeen) showWhole(); return; }
    if (placeKey) closePlace().then(function () { arrive(st.key); });
    else arrive(st.key);
  }

  async function arrive(key) {
    arriving = key;
    if (!state.arrived[key]) { state.arrived[key] = Date.now(); save(); }
    renderHub();
    await (document.fonts ? document.fonts.ready : Promise.resolve());
    drawStrings();
    const card = cardOf(key);
    if (!card || still()) { await scrollToCard(key, false); return landed(key); }
    await scrollToCard(key, true);
    const reg = card.closest('.region');
    if (reg.classList.contains('newregion')) { reg.classList.add('unfold'); await wait(750); }
    const box = $('letterbox');
    box.classList.add('open');
    await wait(420);
    await fly(card);
    card.classList.remove('incoming');
    const head = $('pins').querySelector('.pinhead[data-key="' + key + '"]');
    if (head) { head.classList.remove('later'); head.classList.add('pop'); }
    await wait(260);
    const seg = $('strings').querySelector('.seg[data-to="' + key + '"]');
    $('journey').querySelectorAll('.ticket.later, .pinhead.small.later').forEach(function (t) { t.classList.remove('later'); t.classList.add('pop'); });
    if (seg) { seg.classList.remove('later'); seg.classList.add('draw'); }
    $('strings').querySelectorAll('.thread.later').forEach(function (t) { t.classList.remove('later'); });
    box.classList.remove('open');
    await wait(seg ? 1000 : 300);
    landed(key);
  }

  function fly(card) {
    const r = card.getBoundingClientRect(), w = card.offsetWidth, h = card.offsetHeight;
    const slot = $('letterbox').getBoundingClientRect();
    const clone = card.cloneNode(true);
    clone.classList.remove('incoming', 'here');
    clone.classList.add('flying');
    clone.querySelectorAll('.heretag').forEach(function (t) { t.remove(); });
    clone.style.cssText = 'position:fixed;left:0;top:0;width:' + w + 'px;margin:0;';
    document.body.appendChild(clone);
    const sx = slot.left + slot.width / 2 - w / 2, sy = slot.top + slot.height / 2 - h / 2;
    const tx = r.left + r.width / 2 - w / 2, ty = r.top + r.height / 2 - h / 2;
    const rot = parseFloat(card.style.getPropertyValue('--r')) + parseFloat(card.closest('.sheet').style.getPropertyValue('--tilt') || 0);
    const mx = sx + (tx - sx) * 0.35 + 30, my = sy + (ty - sy) * 0.35 + 60;
    const a = clone.animate([
      { transform: 'translate(' + sx + 'px,' + (sy - h * 0.3) + 'px) scale(.5,.06)', opacity: 0, offset: 0 },
      { transform: 'translate(' + sx + 'px,' + (sy + h * 0.25) + 'px) scale(.62) rotate(2deg)', opacity: 1, offset: 0.2 },
      { transform: 'translate(' + mx + 'px,' + my + 'px) scale(1.12) rotate(-9deg)', opacity: 1, offset: 0.55 },
      { transform: 'translate(' + tx + 'px,' + (ty - 14) + 'px) scale(1.06) rotate(' + (rot + 3) + 'deg)', opacity: 1, offset: 0.86 },
      { transform: 'translate(' + tx + 'px,' + ty + 'px) scale(1) rotate(' + rot + 'deg)', opacity: 1, offset: 1 }
    ], { duration: 1500, easing: 'cubic-bezier(.3,.6,.3,1)', fill: 'forwards' });
    return a.finished.then(function () { clone.remove(); }, function () { clone.remove(); });
  }

  function landed(key) {
    state.seen[key] = true;
    if (!state.arrived[key]) state.arrived[key] = Date.now();
    save();
    arriving = null;
    view = key;
    renderHub();
    scrollToCard(key, false);
    const st = STAGE[key];
    let told = true;
    try { told = localStorage.getItem('restorers-workshop-told') === '1'; } catch (e) { /* say nothing */ }
    const pan = !told && document.documentElement.classList.contains('near');
    if (pan) try { localStorage.setItem('restorers-workshop-told', '1'); } catch (e) { /* fine */ }
    toast((pan ? 'Drag the wall sideways to look along it. ' : '') + (st.index === 0 && st.chapter > 1 ? chapterName(st.chapter) + '. ' : '') + (isSnap(st) ? 'Pinned up: ' + st.name.replace(/^The /, 'the ') : 'A postcard from ' + st.name) + '.');
    const more = pendingArrival();
    if (more) { setTimeout(maybeArrive, 600); return; }
    // the way on is always forward: once pinned up, go straight in. Earlier places are only
    // reached from the board.
    setTimeout(function () {
      if (!placeKey && !cur && !arriving && $('card').hidden && $('clue').hidden) openPlace(key, cardOf(key));
    }, still() ? 300 : 1100);
  }

  let toastTimer = 0;
  function toast(text) {
    const t = $('toast');
    t.textContent = text;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 4200);
  }

  // ---- The corner: scraps of canvas, hints, free puzzles ---------------------------

  // The seven scraps tile the last painting. Corners in shares of its width and height.
  const V = { A: [0, 0], B: [0.55, 0], C: [1, 0], D: [0, 0.33], E: [0.45, 0.38], F: [1, 0.3], G: [0, 0.62], H: [0.38, 0.64], I: [0.7, 0.58], J: [1, 0.62], K: [0, 1], L: [0.4, 1], M: [1, 1], N: [0.62, 0.8] };
  const SCRAPS = ['HINL', 'IJMLN', 'DEHG', 'EFJIH', 'GHLK', 'ABED', 'BCFE'];
  const PW = 649, PH = 1000;
  function tornEdge(a, b) {
    const pa = V[a], pb = V[b];
    const edge = (pa[0] === pb[0] && (pa[0] === 0 || pa[0] === 1)) || (pa[1] === pb[1] && (pa[1] === 0 || pa[1] === 1));
    const flip = a > b, k = flip ? b + a : a + b, r = Art.rng(hash(k));
    const p0 = flip ? pb : pa, p1 = flip ? pa : pb;
    const x0 = p0[0] * PW, y0 = p0[1] * PH, x1 = p1[0] * PW, y1 = p1[1] * PH;
    const len = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / len, ny = (x1 - x0) / len, n = Math.max(4, Math.round(len / 22));
    const pts = [];
    for (let i = 1; i < n; i++) {
      const t = i / n, j = edge ? (r() - 0.5) * 3 : (r() - 0.5) * 22;
      pts.push([x0 + (x1 - x0) * t + nx * j, y0 + (y1 - y0) * t + ny * j]);
    }
    if (flip) pts.reverse();
    return pts;
  }
  function scrapPath(s) {
    let d = '';
    for (let i = 0; i < s.length; i++) {
      const a = s[i], b = s[(i + 1) % s.length];
      d += (i ? 'L' : 'M') + (V[a][0] * PW).toFixed(1) + ' ' + (V[a][1] * PH).toFixed(1);
      tornEdge(a, b).forEach(function (p) { d += 'L' + p[0].toFixed(1) + ' ' + p[1].toFixed(1); });
    }
    return d + 'Z';
  }
  function askew(i) { const r = Art.rng(i * 31 + 7); return [(r() - 0.5) * 34, (r() - 0.5) * 34, (r() - 0.5) * 8]; }
  // n scraps found. Before all seven they lie a little askew where they belong; with all seven
  // the painting is whole, framed, the tears still faintly showing. opts.assemble draws the seven
  // flush and unframed, ready to be animated together.
  function scrapsSVG(n, opts) {
    opts = opts || {};
    const id = opts.id || 'sc', whole = n >= 7 && !opts.assemble;
    let s = '<svg viewBox="-44 -44 ' + (PW + 88) + ' ' + (PH + 88) + '" aria-hidden="true"><defs>';
    SCRAPS.forEach(function (sc, i) { s += '<clipPath id="' + id + i + '"><path d="' + scrapPath(sc) + '"/></clipPath>'; });
    s += '<filter id="' + id + 'sh" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="3" dy="6" stdDeviation="5" flood-opacity=".45"/></filter>' +
      '<linearGradient id="' + id + 'gilt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7e3a0"/><stop offset=".35" stop-color="#b8903f"/><stop offset=".6" stop-color="#e9cd7f"/><stop offset="1" stop-color="#7a5a22"/></linearGradient></defs>';
    const frame = '<g class="frame"><rect x="-40" y="-40" width="' + (PW + 80) + '" height="' + (PH + 80) + '" fill="url(#' + id + 'gilt)" filter="url(#' + id + 'sh)"/>' +
      '<rect x="-14" y="-14" width="' + (PW + 28) + '" height="' + (PH + 28) + '" fill="none" stroke="#5a4218" stroke-width="5"/>' +
      '<rect x="-30" y="-30" width="' + (PW + 60) + '" height="' + (PH + 60) + '" fill="none" stroke="#fff2c0" stroke-width="2" opacity=".6"/></g>';
    if (whole) {
      s += frame + '<image href="pictures/c7/sleepychild.jpg" width="' + PW + '" height="' + PH + '" preserveAspectRatio="none"/>';
      SCRAPS.forEach(function (sc) { s += '<path d="' + scrapPath(sc) + '" class="edge faint"/>'; });
      return s + '</svg>';
    }
    if (opts.assemble) s += frame;
    SCRAPS.forEach(function (sc, i) { if (i >= n) s += '<path d="' + scrapPath(sc) + '" class="gap"/>'; });
    SCRAPS.forEach(function (sc, i) {
      if (i >= n) return;
      const o = opts.assemble ? [0, 0, 0] : askew(i);
      const c = sc.split('').reduce(function (m, v) { return [m[0] + V[v][0] * PW / sc.length, m[1] + V[v][1] * PH / sc.length]; }, [0, 0]);
      s += '<g class="piece" data-i="' + i + '" style="transform:translate(' + o[0].toFixed(1) + 'px,' + o[1].toFixed(1) + 'px) rotate(' + o[2].toFixed(1) + 'deg)">' +
        '<path d="' + scrapPath(sc) + '" class="shade" transform="translate(4 8)"/><path d="' + scrapPath(sc) + '" class="shade" transform="translate(2 4)"/>' +
        '<g clip-path="url(#' + id + i + ')"><rect x="-20" y="-20" width="' + (PW + 40) + '" height="' + (PH + 40) + '" fill="#efe6d2"/>' +
        '<image href="pictures/c7/sleepychild.jpg" width="' + PW + '" height="' + PH + '" preserveAspectRatio="none"/></g>' +
        '<path d="' + scrapPath(sc) + '" class="edge"/>' +
        '<circle cx="' + c[0].toFixed(0) + '" cy="' + c[1].toFixed(0) + '" r="11" class="tack"/></g>';
    });
    return s + '</svg>';
  }

  // Where each scrap was found: the finale of each chapter's fifth place.
  function scrapPlace(i) { const st = STAGE[(i + 1) + '-5']; return { stage: st, p: st.puzzles.find(function (q) { return q.finale; }) }; }

  // ---- Clues, taken down from the wall and read again --------------------------------

  const KEYSVG = '<svg viewBox="0 0 120 220" class="bigkey" aria-hidden="true"><path d="M60 4v26" class="cord"/><circle cx="60" cy="62" r="30"/><circle cx="60" cy="62" r="12" class="hole"/><path d="M60 92v110M60 150h26M60 178h20M60 200h14"/></svg>';
  let clueAfter = null;
  function showClue(kind, arg) {
    const pic = $('cluepic'), body = $('cluebody'), box = $('clue');
    box.className = '';
    pic.replaceChildren();
    body.replaceChildren();
    if (kind === 'key') {
      const st = STAGE[arg], behind = S.puzzles.find(function (q) { return q.id === state.keys[arg]; });
      pic.innerHTML = KEYSVG;
      $('cluetitle').textContent = 'The key from ' + st.name.replace(/^The /, 'the ');
      $('cluetag').textContent = behind && done(behind) ? 'Found behind ' + behind.title : 'Found in ' + st.name;
      body.appendChild(el('p', '', S.keys[arg]));
    } else if (kind === 'ticket') {
      const t = TICKETS[arg], f = scrapPlace(arg - 2);
      const tk = el('div', 'ticket big');
      tk.style.setProperty('--ink', INKS[arg] || '#7a3a2a');
      tk.appendChild(el('small', '', t[0])); tk.appendChild(el('b', '', t[1])); tk.appendChild(el('i', '', t[2]));
      pic.appendChild(tk);
      $('cluetitle').textContent = t[0] + ': ' + t[1];
      $('cluetag').textContent = 'Found with ' + f.p.title + ', ' + f.stage.name.replace(/^The /, 'the ');
      body.appendChild(el('p', '', f.p.memory));
    } else {
      pic.innerHTML = scrapsSVG(state.fragments, { id: 'big' });
      $('cluetitle').textContent = state.fragments >= 7 ? 'The whole painting' : 'The scraps of canvas';
      $('cluetag').textContent = state.fragments === 0 ? 'None found yet' : state.fragments + ' of 7';
      if (!state.fragments) body.appendChild(el('p', '', 'Nothing yet. A piece of canvas turns up at the end of each chapter, in its fifth place.'));
      for (let i = 0; i < state.fragments; i++) {
        const f = scrapPlace(i), para = el('p');
        para.appendChild(el('b', '', 'Scrap ' + (i + 1) + ', ' + f.stage.name.replace(/^The /, 'the ') + '. '));
        para.appendChild(document.createTextNode(f.p.memory));
        body.appendChild(para);
      }
    }
    box.classList.add('k-' + kind);
    box.hidden = false;
    $('clueclose').textContent = 'Pin it back up';
    $('clueclose').focus({ preventScroll: true });
    if (!still()) $('cluein').animate([{ opacity: 0, transform: 'translateY(16px) rotate(-1.5deg)' }, { opacity: 1, transform: 'rotate(-0.4deg)' }], { duration: 320, easing: 'ease-out' });
  }
  function closeClue() {
    $('clue').hidden = true;
    const after = clueAfter;
    clueAfter = null;
    if (after) after();
  }

  // All seven scraps: they come together on the bench, the frame goes round them, and a last
  // string runs from Home back up the wall to the workshop.
  function showWhole() {
    state.wholeSeen = true;
    save();
    const box = $('clue'), pic = $('cluepic'), body = $('cluebody');
    box.className = 'k-whole';
    pic.innerHTML = scrapsSVG(7, { id: 'wh', assemble: true });
    const settle = function () {
      $('cluetitle').textContent = 'All seven, together';
      $('cluetag').textContent = 'One painting, cut in seven and sent to seven places';
    };
    $('cluetitle').textContent = 'The seventh scrap';
    $('cluetag').textContent = 'It was in your mother\'s house all along';
    body.replaceChildren();
    const route = el('p', 'route');
    for (let i = 0; i < 7; i++) {
      route.appendChild(el('span', '', scrapPlace(i).stage.name.replace(/^The /, 'the ')));
    }
    body.appendChild(route);
    body.appendChild(el('p', '', '"He got my face right," Agnes says.'));
    $('clueclose').textContent = 'Pin it up and follow the string home';
    box.hidden = false;
    clueAfter = closeTheLoop;
    if (still()) { settle(); pic.querySelectorAll('.edge, .tack').forEach(function (e) { e.style.opacity = 0; }); return; }
    setTimeout(settle, 3100);
    const pieces = Array.prototype.slice.call(pic.querySelectorAll('.piece'));
    const frame = pic.querySelector('.frame');
    frame.style.opacity = 0;
    [$('cluetitle'), $('cluetag')].forEach(function (e, k) {
      e.animate([{ opacity: 0, offset: 0 }, { opacity: 1, offset: 0.12 }, { opacity: 1, offset: 0.66 }, { opacity: 0, offset: 0.76 }, { opacity: 0, offset: 0.84 }, { opacity: 1, offset: 1 }],
        { duration: 3800, delay: 200 + k * 100, fill: 'backwards' });
    });
    [body, $('clueclose')].forEach(function (e, k) { e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, delay: 3500 + k * 150, fill: 'backwards' }); });
    pieces.forEach(function (g, i) {
      const o = askew(i), from = 'translate(' + o[0] + 'px,' + o[1] + 'px) rotate(' + o[2] + 'deg)';
      const keys = i === 6
        ? [{ transform: 'translate(40px,-1300px) rotate(-30deg)', offset: 0 }, { transform: 'translate(40px,-1300px) rotate(-30deg)', offset: 0.18 }, { transform: from, offset: 0.5 }, { transform: from, offset: 0.62 }, { transform: 'none', offset: 1 }]
        : [{ transform: from, offset: 0 }, { transform: from, offset: 0.62 }, { transform: 'none', offset: 1 }];
      g.animate(keys, { duration: 2600 + i * 60, easing: 'cubic-bezier(.4,.1,.3,1)', fill: 'forwards' });
    });
    pic.querySelectorAll('.edge, .tack').forEach(function (e) { e.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 700, delay: 2700, fill: 'forwards' }); });
    frame.animate([{ opacity: 0, transform: 'scale(1.04)' }, { opacity: 1, transform: 'none' }], { duration: 800, delay: 2800, fill: 'forwards' });
    pic.animate([{ filter: 'drop-shadow(0 0 0 rgba(255,210,120,0))' }, { filter: 'drop-shadow(0 0 40px rgba(255,210,120,.85))' }, { filter: 'drop-shadow(0 0 14px rgba(255,210,120,.35))' }], { duration: 1800, delay: 2800, fill: 'forwards' });
  }
  function closeTheLoop() {
    if (placeKey) { closePlace().then(closeTheLoop); return; }
    renderHub();
    if (still()) return;
    const home = cardOf('7-5');
    if (!home) return;
    scrollToCard('7-5', false).then(function () {
      loopDrawing = true;
      drawStrings();
      loopDrawing = false;
      // follow the string as it is drawn back up the wall
      const y0 = window.scrollY, t0 = performance.now(), T = 3400;
      (function step(now) {
        const k = Math.min(1, (now - t0) / T), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        window.scrollTo(0, y0 * (1 - e));
        if (k < 1) requestAnimationFrame(step); else toast('Back where it began. The lamp in the workshop is lit.');
      })(t0);
    });
  }

  function renderCorner() {
    $('scraps').innerHTML = scrapsSVG(state.fragments, { id: 'sc' });
    $('scrapnote').textContent = state.fragments === 0 ? 'Nothing yet. Pieces of canvas turn up at the end of each chapter.'
      : state.fragments < 7 ? state.fragments + ' of 7. They fit nowhere yet.' : 'All seven, together at last.';
    const tools = $('tools');
    tools.replaceChildren();
    tools.appendChild(el('h2', '', 'In the drawer'));
    tools.appendChild(el('p', '', 'Hints: ' + state.hints + '. Press Hint during a puzzle; what it does there is written under the title. You earn one for every picture you restore.'));
    tools.appendChild(el('p', '', 'Free puzzles: ' + state.tokens + '. Spend one to skip a puzzle. Earn one by restoring a finale, and ' + TIMED_PRIZE + ' by beating the time on the one picture in each place that shows a time to beat. You get one try at it.'));
    const met = {};
    S.puzzles.forEach(function (p) { if (p.stage && stageOpen(p.stage)) p.stages.forEach(function (st) { met[st.type] = true; }); });
    const kinds = TypeIcons.types.filter(function (t) { return met[t]; });
    if (kinds.length) {
      tools.appendChild(el('h2', 'kinds', 'Kinds of work'));
      const ul = el('ul', 'kinds');
      kinds.forEach(function (t) { const li = el('li', '', S.typeName(t)); li.insertAdjacentHTML('afterbegin', TypeIcons.svg(t)); ul.appendChild(li); });
      tools.appendChild(ul);
    }
    const bench = $('bench');
    bench.replaceChildren();
    if (DEV) (S.bench || []).forEach(function (p) {
      const t = el('button', 'benchbtn', p.title);
      t.type = 'button';
      t.dataset.id = p.id;
      t.addEventListener('click', function () { start(p); });
      bench.appendChild(t);
    });
  }

  // ---- The seal on the last picture of a place breaks ---------------------------------

  function breakSeal() {
    const key = unsealing;
    unsealing = null;
    if (placeKey !== key || $('place').hidden) { renderHub(); return; }
    renderPlace();
    const fin = STAGE[key].puzzles.find(function (p) { return p.finale; });
    const f = $('map').querySelector('.spot[data-id="' + fin.id + '"]');
    if (!f) return;
    const w = $('mapwrap');
    w.scrollLeft = Math.max(0, f.offsetLeft - w.clientWidth / 2);
    if (still()) return;
    const seal = el('span', 'sealbreak');
    seal.appendChild(el('span', 'env'));
    seal.appendChild(el('span', 'wax l'));
    seal.appendChild(el('span', 'wax r'));
    f.appendChild(seal);
    f.classList.add('unsealing');
    setTimeout(function () { seal.remove(); f.classList.remove('unsealing'); }, 1900);
    toast('The seal is broken. The last picture here can be restored now.');
  }

  // ---- A place, close up ------------------------------------------------------------

  function renderPlace() {
    const stage = STAGE[placeKey];
    $('placech').textContent = 'Chapter ' + stage.chapter + ': ' + chapterName(stage.chapter) + ' · place ' + (stage.index + 1) + ' of 5';
    $('placename').textContent = stage.name;
    const next = nextStage(stage.key);
    const m = window.Maps.get(stage), map = $('map');
    map.innerHTML = m.svg;
    stage.puzzles.forEach(function (p) {
      map.appendChild(spot(p, m.spots[p.id], done(p), !p.finale || (!!state.finaleOpen[p.stage] && unsealing !== p.stage)));
    });
    const fin = stage.puzzles.find(function (p) { return p.finale; });
    $('maphelp').textContent = done(fin) ? (next ? 'The way on is open. Back on the board, the string runs on to ' + (stageOpen(next.key) ? next.name : 'the next place') + '.' : '')
      : state.finaleOpen[stage.key] ? (next ? 'The sealed picture is open now. Restore it to find the way on.' : 'The sealed picture is open now. It is the last one of all.')
      : 'Nine pictures are open. One of them hides what unseals the tenth, and the tenth shows the way on.';

    $('journalhead').textContent = 'Her notebook: ' + stage.name;
    const journal = $('journal');
    journal.replaceChildren();
    stage.puzzles.forEach(function (p) {
      if (!done(p)) return;
      const item = el('article');
      item.appendChild(el('h4', '', p.title));
      item.appendChild(el('p', '', p.memory));
      journal.appendChild(item);
    });
    if (!journal.children.length) journal.appendChild(el('p', 'empty', 'These pages are blank. Restore a picture here to fill them.'));

    const pocket = $('pocket');
    pocket.replaceChildren();
    if (state.finaleOpen[stage.key] && (!DEV || UPTO)) {
      const k = el('div', 'paper clue');
      k.appendChild(el('h4', '', 'Found here'));
      k.appendChild(el('p', '', S.keys[stage.key]));
      pocket.appendChild(k);
    }
    const t = el('div', 'paper clue small');
    t.appendChild(el('p', '', (state.arrived[stage.key] ? 'Arrived ' + new Date(state.arrived[stage.key]).toLocaleDateString(undefined, { day: 'numeric', month: 'long' }) + '. ' : '') +
      stage.puzzles.filter(done).length + ' of 10 restored here.'));
    pocket.appendChild(t);
  }

  function spot(p, at, solved, open) {
    const f = el('button', 'spot' + (solved ? ' solved' : open ? ' open' : ' locked') + (isTimed(p) ? ' timed' : '') + (p.finale ? ' finale' : ''));
    f.dataset.id = p.id;
    f.type = 'button';
    f.style.left = at[0] / 10 + '%';
    f.style.top = at[1] / 6 + '%';
    f.style.setProperty('--r', (((hash(p.id) % 7) - 3) * 1.4) + 'deg');
    const pic = el('span', 'pic');
    if (solved) paintInto(pic, cover(p), 128);
    else if (open) pic.appendChild(marks(p));
    f.appendChild(pic);
    f.appendChild(el('span', 'label', solved ? p.title : p.finale && !open ? 'Sealed' : kind(p)));
    if (isTimed(p)) f.appendChild(el('span', 'label clock', 'One try: beat ' + clock(p.par) + ' for ' + TIMED_PRIZE + ' free puzzles'));
    f.disabled = !solved && !open;
    f.addEventListener('click', function () {
      if (solved) showCard(p, [took(p)], true);
      else start(p);
    });
    return f;
  }

  function openPlace(key, from) {
    placeKey = key;
    view = key;
    renderHub();
    const pl = $('place');
    pl.hidden = false;
    document.documentElement.classList.add('placeopen');
    pl.scrollTop = 0;
    centreMap();
    if (from && !still()) {
      const a = from.getBoundingClientRect(), photo = $('photo'), b = photo.getBoundingClientRect();
      const k = a.width / b.width;
      const dx = a.left + a.width / 2 - (b.left + b.width / 2), dy = a.top + a.height / 2 - (b.top + b.height / 2);
      photo.animate([
        { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + k + ') rotate(' + (parseFloat(from.style.getPropertyValue('--r')) || 0) + 'deg)' },
        { transform: 'none' }
      ], { duration: 520, easing: 'cubic-bezier(.2,.75,.25,1)' });
      pl.animate([{ backgroundColor: 'rgba(24,16,9,0)' }, { backgroundColor: getComputedStyle(pl).backgroundColor }], { duration: 420 });
      ['placebar', 'below'].forEach(function (id) { $(id).animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 380, delay: 220, fill: 'backwards' }); });
    }
  }

  function closePlace() {
    const key = placeKey;
    if (!key) return Promise.resolve();
    placeKey = null;
    view = key;
    const pl = $('place');
    function shut() { pl.hidden = true; document.documentElement.classList.remove('placeopen'); renderHub(); }
    renderHub();
    pl.hidden = false; // renderHub leaves it; shut() hides it once the photo is back on its card
    document.documentElement.classList.add('placeopen');
    const card = cardOf(key);
    if (!card || still()) { shut(); if (card) scrollToCard(key, false); return Promise.resolve(); }
    scrollToCard(key, false);
    const a = card.getBoundingClientRect(), photo = $('photo'), b = photo.getBoundingClientRect();
    const k = a.width / b.width;
    const dx = a.left + a.width / 2 - (b.left + b.width / 2), dy = a.top + a.height / 2 - (b.top + b.height / 2);
    const bg = getComputedStyle(pl).backgroundColor;
    ['placebar', 'below'].forEach(function (id) { $(id).animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: 'forwards' }); });
    pl.animate([{ backgroundColor: bg }, { backgroundColor: 'rgba(24,16,9,0)' }], { duration: 420, fill: 'forwards' });
    const an = photo.animate([
      { transform: 'none', opacity: 1 },
      { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + k + ') rotate(' + (parseFloat(card.style.getPropertyValue('--r')) || 0) + 'deg)', opacity: 0.4 }
    ], { duration: 420, easing: 'cubic-bezier(.5,0,.75,.4)', fill: 'forwards' });
    return an.finished.then(function () {
      shut();
      photo.getAnimations().forEach(function (x) { x.cancel(); });
      pl.getAnimations().forEach(function (x) { x.cancel(); });
      ['placebar', 'below'].forEach(function (id) { $(id).getAnimations().forEach(function (x) { x.cancel(); }); });
    });
  }

  // Along the string to the place before or after: out to the board, along, and back in.
  function travel(key) {
    if (!key || !stageOpen(key)) return;
    if (still()) { placeKey = key; view = key; renderHub(); $('place').scrollTop = 0; centreMap(); return; }
    closePlace().then(function () { return scrollToCard(key, true); }).then(function () { return wait(120); }).then(function () { openPlace(key, cardOf(key)); });
  }

  // On a narrow screen the map scrolls sideways: start it at the middle.
  function centreMap() {
    const w = $('mapwrap');
    w.scrollLeft = (w.scrollWidth - w.clientWidth) / 2;
  }

  // ---- Card (story text between puzzles) ------------------------------------------

  function showCard(p, lines, replay) {
    const pic = $('cardpic');
    pic.replaceChildren();
    if (p) paintInto(pic, cover(p), 300);
    $('cardinner').classList.toggle('letter', !p);
    $('cardtitle').textContent = p ? p.title : S.title;
    $('cardtag').textContent = p ? p.tag : 'A letter, with a key in it';
    const body = $('cardbody');
    body.replaceChildren();
    (p ? [p.memory] : S.intro).forEach(function (t) { body.appendChild(el('p', '', t)); });
    lines.forEach(function (t) { body.appendChild(el('p', 'reward', t)); });
    $('cardagain').hidden = !replay;
    $('cardagain').onclick = function () { $('card').hidden = true; start(p); };
    $('cardok').textContent = p ? (pendingArrival() ? 'Pin it up and travel on' : 'Back to ' + STAGE[p.stage || here()].name) : 'Open the workshop';
    $('card').hidden = false;
    $('cardok').focus({ preventScroll: true });
  }

  // ---- Runner (as in js/game.js) ------------------------------------------------------

  const cv = $('cv'), ctx = cv.getContext('2d');
  let W = 1, H = 1;

  let starting = null;
  function start(p) {
    const scenes = p.stages.map(function (st) { return st.scene; });
    if (!scenes.every(Art.loaded)) {
      starting = p;
      toast('Fetching the picture…');
      Art.load(scenes).then(function () { if (starting === p) { starting = null; start(p); } },
        function (err) { starting = null; toast(err.message); });
      return;
    }
    starting = null;
    $('toast').classList.remove('show');
    const kept = state.progress[p.id] || { stage: 0, secs: 0 };
    if (kept.stage >= p.stages.length) kept.stage = 0;
    const timed = isTimed(p);
    if (timed) {
      if (!window.confirm('This picture has a time to beat: ' + clock(p.par) + ' wins ' + TIMED_PRIZE + ' free puzzles.\n\nYou get one try. The clock starts now, and the chance is gone if you leave or run over.\n\nStart?')) return;
      state.timedTried[p.stage] = true;
      save();
    }
    cur = { p: p, timed: timed, skipped: !!kept.skipped, stage: Math.min(kept.stage, p.stages.length - 1), t0: performance.now() - kept.secs * 1000, puzzle: null, img: null, finishing: false };
    if (!$('hub').hidden) boardScroll = window.scrollY;
    $('hub').hidden = true;
    $('place').hidden = true;
    $('ledge').hidden = true;
    document.documentElement.classList.remove('placeopen');
    $('play').hidden = false;
    document.documentElement.classList.add('playing');
    const where = p.stage ? STAGE[p.stage].name : 'The workshop';
    const name = el('span', '', done(p) ? p.title : kind(p));
    if (!done(p)) name.prepend(marks(p));
    $('ptitle').replaceChildren(el('small', '', where), name);
    $('back').textContent = '‹ ' + (p.stage ? where : 'Board');
    buildStage();
    requestAnimationFrame(tick);
  }

  function picture(st) {
    const full = Art.render(st.scene, 900);
    if (!st.crop) return full;
    const c = document.createElement('canvas'), k = st.crop;
    c.width = Math.round(k[2] * full.width); c.height = Math.round(k[3] * full.height);
    c.getContext('2d').drawImage(full, k[0] * full.width, k[1] * full.height, c.width, c.height, 0, 0, c.width, c.height);
    return c;
  }

  function build(i) {
    if (cur.chain[i]) return cur.chain[i];
    const st = cur.p.stages[i], next = cur.p.stages[i + 1];
    const img = st.feeds && next ? build(i + 1).puzzle.snapshot() : picture(st);
    cur.chain[i] = { img: img, puzzle: Puzzles[st.type](S.cfgFor(st, img), img) };
    return cur.chain[i];
  }

  function buildStage() {
    if (!cur.chain) cur.chain = {};
    const made = build(cur.stage);
    cur.img = made.img;
    cur.puzzle = made.puzzle;
    cur.finishing = false;
    const many = cur.p.stages.length > 1;
    $('how').textContent = (many ? 'Stage ' + (cur.stage + 1) + ' of ' + cur.p.stages.length + '. ' : '') + cur.p.how +
      ' A hint here ' + cur.puzzle.help +
      (cur.timed ? ' One try: beat ' + clock(cur.p.par) + ' and you win ' + TIMED_PRIZE + ' free puzzles.' : '');
    $('hint').title = 'A hint here ' + cur.puzzle.help;
    resize();
    updateButtons();
  }

  function updateButtons() {
    const hint = $('hint'), skip = $('skip');
    hint.textContent = 'Hint (' + state.hints + ')';
    hint.disabled = state.hints <= 0;
    skip.textContent = 'Free puzzle (' + state.tokens + ')';
    skip.disabled = state.tokens <= 0;
  }

  function resize() {
    if (!cur) return;
    const box = $('stage').getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    W = Math.max(200, box.width);
    H = Math.max(200, box.height);
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cur.puzzle.layout(W, H);
  }

  function tick(now) {
    if (!cur) return;
    ctx.clearRect(0, 0, W, H);
    cur.puzzle.draw(ctx, now);
    $('timer').textContent = clock(Math.max(0, performance.now() - cur.t0) / 1000) + (cur.timed ? ' / beat ' + clock(cur.p.par) : '');
    $('status').textContent = cur.puzzle.status();
    if (!cur.finishing && cur.puzzle.solved()) {
      cur.finishing = true;
      const run = cur;
      setTimeout(function () { if (cur === run) stageDone(); }, 900);
    }
    requestAnimationFrame(tick);
  }

  function stageDone() {
    if (!cur) return;
    if (cur.stage < cur.p.stages.length - 1) {
      cur.stage++;
      state.progress[cur.p.id] = { stage: cur.stage, secs: (performance.now() - cur.t0) / 1000, skipped: cur.skipped };
      save();
      buildStage();
      $('status').textContent = 'It holds for a breath, then comes apart again.';
      return;
    }
    finish(cur.skipped);
  }

  function finish(skipped) {
    const p = cur.p, secs = (performance.now() - cur.t0) / 1000, before = state.solved[p.id];
    const earned = !skipped && (before == null || before === SKIPPED);
    delete state.progress[p.id];
    const lines = [!skipped ? 'Restored in ' + clock(secs) + '.' : p.stages.length > 1 ? 'A free puzzle carried a stage of this one, so it counts as skipped. Restore every stage by hand later to earn its rewards.' : 'Skipped with a free puzzle. You can still restore it by hand later.'];
    if (skipped) { if (before == null) state.solved[p.id] = SKIPPED; }
    else state.solved[p.id] = before == null || before === SKIPPED ? secs : Math.min(secs, before);
    if (!state.got[p.id] && p.stage) {
      state.got[p.id] = true;
      const next = nextStage(p.stage);
      if (state.keys[p.stage] === p.id && !state.finaleOpen[p.stage]) {
        state.finaleOpen[p.stage] = true;
        unsealing = p.stage;
        lines.push(S.keys[p.stage]);
      }
      if (p.finale && next && !state.unlocked[next.key]) {
        state.unlocked[next.key] = true; // its postcard comes through the letterbox once this card is closed
        lines.push(next.chapter !== STAGE[p.stage].chapter ? S.chapters[next.chapter] + ' is open.' : next.name + ' is open.');
      }
      if (p.reward === 'fragment') { state.fragments++; lines.push('Kept: fragment ' + state.fragments + ' of 7. It is pinned up in the corner of the board.'); }
    }
    if (earned) {
      state.hints++;
      lines.push('+1 hint for a restored picture.');
      if (p.finale) { state.tokens++; lines.push('+1 free puzzle for restoring a finale.'); }
    }
    if (!skipped && cur.timed) {
      if (secs <= p.par) {
        state.timedWon[p.stage] = true;
        state.tokens += TIMED_PRIZE;
        lines.push('You beat ' + clock(p.par) + ': +' + TIMED_PRIZE + ' free puzzles.');
      } else lines.push('The time to beat was ' + clock(p.par) + ', so the ' + TIMED_PRIZE + ' free puzzles are gone.');
    }
    save();
    leave();
    showCard(p, lines, false);
  }

  function leave() {
    cur = null;
    $('play').hidden = true;
    document.documentElement.classList.remove('playing');
    $('hub').hidden = false;
    $('ledge').hidden = false;
    if (placeKey) { $('place').hidden = false; document.documentElement.classList.add('placeopen'); }
    renderHub();
    window.scrollTo(0, boardScroll);
  }

  function point(e) {
    const r = cv.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }
  cv.addEventListener('pointerdown', function (e) {
    if (!cur || cur.finishing) return;
    cv.setPointerCapture(e.pointerId);
    const q = point(e);
    cur.puzzle.down(q.x, q.y);
    e.preventDefault();
  });
  cv.addEventListener('pointermove', function (e) {
    if (!cur || cur.finishing) return;
    const q = point(e);
    cur.puzzle.move(q.x, q.y);
  });
  cv.addEventListener('pointerup', function (e) {
    if (!cur || cur.finishing) return;
    const q = point(e);
    cur.puzzle.up(q.x, q.y);
  });
  cv.addEventListener('pointercancel', function () { if (cur) cur.puzzle.up(-1, -1); });
  window.addEventListener('resize', function () { resize(); scheduleStrings(); });

  $('back').addEventListener('click', leave);
  $('hint').addEventListener('click', function () {
    if (!cur || state.hints <= 0) return;
    if (cur.puzzle.hint()) { state.hints--; save(); updateButtons(); }
  });
  $('skip').addEventListener('click', function () {
    if (!cur || cur.finishing || state.tokens <= 0) return;
    const many = cur.p.stages.length > 1;
    if (!DEV && !window.confirm(many ? 'Spend a free puzzle to skip this stage? It skips one stage, not the whole picture.' : 'Spend a free puzzle to skip this one?')) return;
    if (!DEV) state.tokens--;
    cur.skipped = true;
    stageDone();
  });
  $('cardok').addEventListener('click', function () {
    $('card').hidden = true;
    if (!state.intro) { state.intro = true; save(); }
    if (unsealing) breakSeal();
    maybeArrive();
  });
  $('reset').addEventListener('click', function () {
    if (!window.confirm('Erase all progress and start over?')) return;
    state = dev(fresh());
    view = null;
    if (placeKey) { placeKey = null; $('place').hidden = true; document.documentElement.classList.remove('placeopen'); }
    save();
    renderHub();
    window.scrollTo(0, 0);
    showCard(null, [], false);
  });
  $('toboard').addEventListener('click', function () { closePlace(); });
  $('gohere').addEventListener('click', function () {
    const k = here();
    if (placeKey) { if (placeKey !== k) travel(k); return; }
    scrollToCard(k, true).then(function () { openPlace(k, cardOf(k)); });
  });
  $('toscraps').addEventListener('click', function () { showClue('scraps'); });
  $('scrapsheet').addEventListener('click', function () { showClue('scraps'); });
  $('scrapsheet').addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showClue('scraps'); } });
  $('clueclose').addEventListener('click', closeClue);
  $('clue').addEventListener('click', function (e) { if (e.target === $('clue')) closeClue(); });

  // On a phone the wall is shown close up, wider than the screen, and dragged sideways; the
  // round button steps back to see the whole route at once. Remembered per device.
  const phone = window.matchMedia('(max-width: 700px)');
  let far = false;
  try { far = localStorage.getItem('restorers-workshop-far') === '1'; } catch (e) { /* default */ }
  function applyZoom() {
    const html = document.documentElement;
    html.classList.toggle('near', phone.matches && !far);
    html.classList.toggle('far', phone.matches && far);
    $('zoom').hidden = !phone.matches;
    $('zoom').classList.toggle('out', !far);
    $('zoom').querySelector('span').textContent = far ? 'Close up' : 'Whole route';
    $('zoom').setAttribute('aria-label', far ? 'Look at the wall close up' : 'Step back to see the whole route');
  }
  $('zoom').addEventListener('click', function () {
    far = !far;
    try { localStorage.setItem('restorers-workshop-far', far ? '1' : '0'); } catch (e) { /* not kept */ }
    applyZoom();
    drawStrings();
    scrollToCard(here(), false);
    toast(far ? 'The whole route. Tap a postcard to go in.' : 'Close up. Drag the wall sideways to look along it.');
  });
  if (phone.addEventListener) phone.addEventListener('change', function () { applyZoom(); scheduleStrings(); });
  applyZoom();


  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || cur) return;
    if (!$('clue').hidden) { closeClue(); return; }
    if (!$('card').hidden) { $('cardok').click(); return; }
    if (placeKey && !arriving) closePlace();
  });

  renderHub();
  scrollToCard(here(), false);
  if (!state.intro) showCard(null, [], false);
  else setTimeout(maybeArrive, 300);
  const at = DEV && param('stage');
  if (at && STAGE[at] && stageOpen(at)) {
    $('card').hidden = true;
    if (/[?&]unseal\b/.test(location.search)) { state.finaleOpen[at] = true; unsealing = at; setTimeout(breakSeal, 1200); } // ?dev&stage=2-3&unseal
    openPlace(at, null);
  }
  const direct = DEV && param('play');
  if (direct) {
    const p = S.puzzles.concat(S.bench || []).find(function (q) { return q.id === direct; });
    if (p) { $('card').hidden = true; if (p.stage) { placeKey = p.stage; view = p.stage; } start(p); }
  }
})();
