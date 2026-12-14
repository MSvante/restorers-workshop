// Workshop hub, puzzle runner, progress and rewards.
(function () {
  'use strict';
  const S = window.Story, Art = window.Art, Puzzles = window.Puzzles;
  // Development: open the page with ?dev for every chapter and finale open, and hints and free
  // puzzles that never run out. It keeps its own save, so a real game is not touched.
  const DEV = /[?&]dev\b/.test(location.search);
  const KEY = DEV ? 'restorers-workshop-dev' : 'restorers-workshop-v1';
  const START_HINTS = 3, TIMED_PRIZE = 3;
  const $ = function (id) { return document.getElementById(id); };

  let state = load();
  let cur = null;      // the puzzle being played
  let view = null;     // chapter shown on the map; null = follow progress

  // Each chapter: every ordinary picture is open from the start. Two of them are picked at
  // random for every new game:
  //   keys[c]  hides what unlocks the chapter's finale;
  //   timed[c] is the one picture with a time to beat, worth free-puzzle tokens.
  // Restoring the finale opens the next chapter.
  function pick(c) {
    const pool = S.puzzles.filter(function (p) { return p.chapter === Number(c) && !p.finale; });
    return pool[Math.floor(Math.random() * pool.length)].id;
  }
  // solved[id] = seconds taken, or SKIPPED when a free-puzzle token was spent on it.
  // got[id] = its story rewards (key, fragment, next chapter) have been handed out.
  const SKIPPED = -1;
  function fresh() {
    const keys = {}, timed = {};
    Object.keys(S.chapters).forEach(function (c) { keys[c] = pick(c); timed[c] = pick(c); });
    return { solved: {}, hints: START_HINTS, tokens: 0, fragments: 0, intro: false, keys: keys, timed: timed, timedWon: {}, timedTried: {}, got: {}, unlocked: { 1: true }, finaleOpen: {}, progress: {} };
  }
  function dev(st) {
    if (!DEV) return st;
    Object.keys(S.chapters).forEach(function (c) { st.unlocked[c] = true; st.finaleOpen[c] = true; });
    st.hints = 99; st.tokens = 99; st.intro = true;
    return st;
  }
  function load() { return dev(read()); }
  function read() {
    try {
      const j = JSON.parse(localStorage.getItem(KEY));
      if (j && j.solved) {
        const st = Object.assign(fresh(), j);
        // bring older saves in line with the current rules without losing progress
        S.puzzles.forEach(function (p) {
          if (p.finale && st.keys[p.chapter] === p.id) st.keys[p.chapter] = pick(p.chapter);
          if (st.solved[p.id] == null) return;
          st.unlocked[p.chapter] = true;
          st.got[p.id] = true;
          if (p.finale) { st.finaleOpen[p.chapter] = true; if (S.chapters[p.chapter + 1]) st.unlocked[p.chapter + 1] = true; }
        });
        Object.keys(S.chapters).forEach(function (c) { // chapters added since this save was made
          if (!st.keys[c]) st.keys[c] = pick(c);
          if (!st.timed[c]) st.timed[c] = pick(c);
        });
        Object.keys(st.keys).forEach(function (c) { if (st.solved[st.keys[c]] != null) st.finaleOpen[c] = true; });
        if (j.hints == null) st.hints = Math.max(START_HINTS, j.loupe || 0); // saves from when hints were a found tool
        delete st.loupe; delete st.hasLoupe; delete st.hasLamp;
        return st;
      }
    } catch (e) { /* storage unavailable: play without saving */ }
    return fresh();
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ } }

  function done(p) { return state.solved[p.id] != null; }
  function took(p) { return state.solved[p.id] === SKIPPED ? 'Skipped with a free puzzle.' : 'Restored in ' + clock(state.solved[p.id]) + '.'; }
  // the time prize is one try: it is used up the moment the picture is first opened
  function isTimed(p) { return state.timed[p.chapter] === p.id && !state.timedWon[p.chapter] && !state.timedTried[p.chapter]; }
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
  // The finished picture shown on the map and the story card.
  function cover(p) { return p.cover || p.stages[p.stages.length - 1].scene; }
  // The only thing shown about a picture before it is restored.
  function kind(p) {
    const names = { swap: 'Mosaic Drift', rings: 'Clockwork Halo', jigsaw: 'Palimpsest', loom: 'The Loom', lens: 'Looking Glass', windows: 'Wandering Windows', trays: 'Five Trays', seven: 'Seven' };
    return p.stages.map(function (st) { return names[st.type]; }).join(', then ');
  }

  // ---- Hub -------------------------------------------------------------------

  function renderHub() {
    const restored = S.puzzles.filter(done).length;
    document.documentElement.style.setProperty('--light', String(restored / S.puzzles.length));
    $('progress').textContent = restored + ' of ' + S.puzzles.length + ' pictures restored' + (DEV ? ' · DEV MODE' : '');

    if (view == null || !chapterOpen(view)) view = currentChapter();
    const tabs = $('chapters');
    tabs.replaceChildren();
    Object.keys(S.chapters).forEach(function (key) {
      const ch = Number(key), open = chapterOpen(ch);
      // a chapter's name stays hidden until the way there has been found
      const t = el('button', ch === view ? 'current' : '', open ? S.chapters[ch] : 'Chapter ' + ch);
      t.type = 'button';
      t.disabled = !open;
      t.addEventListener('click', function () { view = ch; renderHub(); });
      tabs.appendChild(t);
    });

    const m = window.Maps[view], map = $('map');
    const here = S.puzzles.filter(function (p) { return p.chapter === view; });
    let route = '';
    if (m.route) {
      const pts = here.map(function (p) { return m.spots[p.id].join(','); }).join(' ');
      route = '<polyline points="' + pts + '" fill="none" stroke="#3a2a1e" stroke-width="4" stroke-dasharray="3 12" stroke-linecap="round"/>';
    }
    map.innerHTML = m.svg.replace('</svg>', route + '</svg>');
    here.forEach(function (p) {
      map.appendChild(spot(p, m.spots[p.id], done(p), !p.finale || !!state.finaleOpen[p.chapter]));
    });

    const tools = $('tools');
    tools.replaceChildren();
    tools.appendChild(el('div', 'tool', 'Hints: ' + state.hints + '. Press Hint during a puzzle; what it does there is written under the title. You earn one for every picture you restore.'));
    tools.appendChild(el('div', 'tool', 'Free puzzles: ' + state.tokens + '. Spend one to skip a puzzle. Earn one by restoring a finale, and ' + TIMED_PRIZE + ' by beating the time on the one picture in each chapter that shows a time to beat. You get one try at it.'));
    tools.appendChild(el('div', 'tool' + (state.fragments ? '' : ' missing'),
      state.fragments ? 'Fragments: ' + state.fragments + ' of 7. They fit nowhere yet.' : 'A tray for leftover pieces. Empty.'));

    if (DEV) (S.bench || []).forEach(function (p) { // puzzle types being tried out
      const t = el('button', 'tool', p.title);
      t.type = 'button';
      t.dataset.id = p.id;
      t.addEventListener('click', function () { start(p); });
      tools.appendChild(t);
    });

    const journal = $('journal');
    journal.replaceChildren();
    S.puzzles.forEach(function (p) {
      if (state.solved[p.id] == null) return;
      const item = el('article');
      item.appendChild(el('h3', '', p.title));
      item.appendChild(el('p', '', p.memory));
      journal.appendChild(item);
    });
    if (!journal.children.length) journal.appendChild(el('p', 'empty', 'Her notebook is blank. Restore a picture to fill it.'));
  }

  // Every picture in an open chapter can be played, in any order.
  function chapterOpen(ch) { return !!state.unlocked[ch]; }
  // The newest open chapter that still has work in it, else the newest open one.
  function currentChapter() {
    const open = Object.keys(S.chapters).map(Number).filter(chapterOpen);
    const busy = open.filter(function (ch) {
      return S.puzzles.some(function (p) { return p.chapter === ch && state.solved[p.id] == null; });
    });
    return Math.max.apply(null, busy.length ? busy : open);
  }

  // A place on the map. Before the picture is restored it shows only the puzzle type;
  // afterwards the picture and its title. at = [x, y] in the map's 1000 x 600 space.
  function spot(p, at, solved, open) {
    const f = el('button', 'spot' + (solved ? ' solved' : open ? ' open' : ' locked') + (isTimed(p) ? ' timed' : ''));
    f.dataset.id = p.id;
    f.type = 'button';
    f.style.left = at[0] / 10 + '%';
    f.style.top = at[1] / 6 + '%';
    const pic = el('span', 'pic');
    if (solved) pic.appendChild(Art.render(cover(p), 128));
    f.appendChild(pic);
    f.appendChild(el('span', 'label', solved ? p.title : kind(p)));
    if (isTimed(p)) f.appendChild(el('span', 'label clock', 'One try: beat ' + clock(p.par) + ' for ' + TIMED_PRIZE + ' free puzzles'));
    f.disabled = !solved && !open;
    f.addEventListener('click', function () {
      if (solved) showCard(p, [took(p)], true);
      else start(p);
    });
    return f;
  }

  // ---- Card (story text between puzzles) ------------------------------------

  function showCard(p, lines, replay) {
    const pic = $('cardpic');
    pic.replaceChildren();
    if (p) pic.appendChild(Art.render(cover(p), 300));
    $('cardtitle').textContent = p ? p.title : S.title;
    $('cardtag').textContent = p ? p.tag : '';
    const body = $('cardbody');
    body.replaceChildren();
    (p ? [p.memory] : S.intro).forEach(function (t) { body.appendChild(el('p', '', t)); });
    lines.forEach(function (t) { body.appendChild(el('p', 'reward', t)); });
    $('cardagain').hidden = !replay;
    $('cardagain').onclick = function () { $('card').hidden = true; start(p); };
    $('cardok').textContent = p ? 'Back to the workshop' : 'Open the workshop';
    $('card').hidden = false;
  }

  // ---- Runner -----------------------------------------------------------------

  const cv = $('cv'), ctx = cv.getContext('2d');
  let W = 1, H = 1;

  function start(p) {
    // a finale left half-way resumes at the stage it had reached, with its clock
    const kept = state.progress[p.id] || { stage: 0, secs: 0 };
    if (kept.stage >= p.stages.length) kept.stage = 0;
    const timed = isTimed(p);
    if (timed) {
      if (!window.confirm('This picture has a time to beat: ' + clock(p.par) + ' wins ' + TIMED_PRIZE + ' free puzzles.\n\nYou get one try. The clock starts now, and the chance is gone if you leave or run over.\n\nStart?')) return;
      state.timedTried[p.chapter] = true;
      save();
    }
    cur = { p: p, timed: timed, skipped: !!kept.skipped, stage: Math.min(kept.stage, p.stages.length - 1), t0: performance.now() - kept.secs * 1000, puzzle: null, img: null, finishing: false };
    $('hub').hidden = true;
    $('play').hidden = false;
    $('ptitle').textContent = done(p) ? p.title : kind(p);
    buildStage();
    requestAnimationFrame(tick);
  }

  // The picture a stage works on: the whole scene, or with `crop: [x, y, w, h]` (shares of
  // its width and height) only that part of it.
  function picture(st) {
    const full = Art.render(st.scene, 900);
    if (!st.crop) return full;
    const c = document.createElement('canvas'), k = st.crop;
    c.width = Math.round(k[2] * full.width); c.height = Math.round(k[3] * full.height);
    c.getContext('2d').drawImage(full, k[0] * full.width, k[1] * full.height, c.width, c.height, 0, 0, c.width, c.height);
    return c;
  }

  // Stage i's picture and puzzle. A stage marked `feeds` does not rebuild the real picture
  // but the scrambled start of the stage after it, so the later stages are made first and
  // their opening arrangement becomes this stage's picture. Chains may be any length.
  function build(i) {
    if (cur.chain[i]) return cur.chain[i];
    const st = cur.p.stages[i], next = cur.p.stages[i + 1];
    const img = st.feeds && next ? build(i + 1).puzzle.snapshot() : picture(st);
    cur.chain[i] = { img: img, puzzle: Puzzles[st.type](st.cfg, img) };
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
      const run = cur; // ignore the timer if the player left or started another puzzle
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
    finish(cur.skipped); // a finale with a skipped stage counts as skipped
  }

  // The picture is done: restored by hand, or skipped with a free-puzzle token.
  function finish(skipped) {
    const p = cur.p, secs = (performance.now() - cur.t0) / 1000, before = state.solved[p.id];
    const earned = !skipped && (before == null || before === SKIPPED); // first time restored by hand
    delete state.progress[p.id];
    const lines = [!skipped ? 'Restored in ' + clock(secs) + '.' : p.stages.length > 1 ? 'A free puzzle carried a stage of this one, so it counts as skipped. Restore every stage by hand later to earn its rewards.' : 'Skipped with a free puzzle. You can still restore it by hand later.'];
    if (skipped) { if (before == null) state.solved[p.id] = SKIPPED; }
    else state.solved[p.id] = before == null || before === SKIPPED ? secs : Math.min(secs, before);
    if (!state.got[p.id]) { // what the story hands out, however the picture got done
      state.got[p.id] = true;
      const next = p.chapter + 1;
      if (state.keys[p.chapter] === p.id && !state.finaleOpen[p.chapter]) {
        state.finaleOpen[p.chapter] = true;
        lines.push(S.keys[p.chapter]);
      }
      if (p.finale && S.chapters[next] && !state.unlocked[next]) {
        state.unlocked[next] = true;
        view = next; // the map moves to the new chapter
        lines.push(S.chapters[next] + ' is open.');
      }
      if (p.reward === 'fragment') { state.fragments++; lines.push('Kept: fragment ' + state.fragments + ' of 7.'); }
    }
    if (earned) { // what only your own work earns
      state.hints++;
      lines.push('+1 hint for a restored picture.');
      if (p.finale) { state.tokens++; lines.push('+1 free puzzle for restoring a finale.'); }
    }
    if (!skipped && cur.timed) {
      if (secs <= p.par) {
        state.timedWon[p.chapter] = true;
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
    $('hub').hidden = false;
    renderHub();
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
  window.addEventListener('resize', resize);

  $('back').addEventListener('click', leave);
  $('hint').addEventListener('click', function () {
    if (!cur || state.hints <= 0) return;
    if (cur.puzzle.hint()) { state.hints--; save(); updateButtons(); }
  });
  $('skip').addEventListener('click', function () {
    if (!cur || cur.finishing || state.tokens <= 0) return;
    const many = cur.p.stages.length > 1; // on a finale a free puzzle carries one stage only
    if (!DEV && !window.confirm(many ? 'Spend a free puzzle to skip this stage? It skips one stage, not the whole picture.' : 'Spend a free puzzle to skip this one?')) return;
    if (!DEV) state.tokens--;
    cur.skipped = true;
    stageDone();
  });
  $('cardok').addEventListener('click', function () {
    $('card').hidden = true;
    if (!state.intro) { state.intro = true; save(); }
  });
  $('reset').addEventListener('click', function () {
    if (!window.confirm('Erase all progress and start over?')) return;
    state = dev(fresh());
    view = null;
    save();
    renderHub();
    showCard(null, [], false);
  });

  Art.ready.then(function () {
    renderHub();
    if (!state.intro) showCard(null, [], false);
  }, function (err) { $('progress').textContent = err.message; });
})();
