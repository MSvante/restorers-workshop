// Workshop hub, puzzle runner, progress and rewards.
(function () {
  'use strict';
  const S = window.Story.build(), Art = window.Art, Puzzles = window.Puzzles;
  // Development: open the page with ?dev for every chapter and finale open, and hints and free
  // puzzles that never run out. It keeps its own save, so a real game is not touched.
  const DEV = /[?&]dev\b/.test(location.search);
  const KEY = DEV ? 'restorers-workshop-dev' : 'restorers-workshop-v1';
  const START_HINTS = 3, TIMED_PRIZE = 3;
  const $ = function (id) { return document.getElementById(id); };
  const STAGE = {};    // stage key -> stage
  S.stages.forEach(function (st) { STAGE[st.key] = st; });

  let state = load();
  let cur = null;      // the puzzle being played
  let view = null;     // key of the stage shown on the map; null = follow progress

  // Each stage: every ordinary picture is open from the start. Two of them are picked at
  // random for every new game:
  //   keys[stage]  hides what unlocks the stage's finale;
  //   timed[stage] is the one picture with a time to beat, worth free-puzzle tokens.
  // Restoring the finale opens the next stage; the last stage's finale opens the next chapter.
  function pick(key) {
    const pool = S.puzzles.filter(function (p) { return p.stage === key && !p.finale; });
    return pool.length ? pool[Math.floor(Math.random() * pool.length)].id : null;
  }
  function nextStage(key) { return S.stages[STAGE[key].global + 1] || null; }
  // solved[id] = seconds taken, or SKIPPED when a free-puzzle token was spent on it.
  // got[id] = its story rewards (key, fragment, next chapter) have been handed out.
  const SKIPPED = -1;
  function fresh() {
    const keys = {}, timed = {};
    S.stages.forEach(function (st) { keys[st.key] = pick(st.key); timed[st.key] = pick(st.key); });
    return { solved: {}, hints: START_HINTS, tokens: 0, fragments: 0, intro: false, keys: keys, timed: timed, timedWon: {}, timedTried: {}, got: {}, unlocked: { '1-1': true }, finaleOpen: {}, progress: {} };
  }
  function dev(st) {
    if (!DEV) return st;
    S.stages.forEach(function (s) { st.unlocked[s.key] = true; st.finaleOpen[s.key] = true; });
    st.hints = 99; st.tokens = 99; st.intro = true;
    return st;
  }
  function load() { return dev(read()); }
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
        // bring older saves in line with the current rules without losing progress
        S.puzzles.forEach(function (p) {
          if (p.finale && st.keys[p.stage] === p.id) st.keys[p.stage] = pick(p.stage);
          if (st.solved[p.id] == null) return;
          st.unlocked[p.stage] = true;
          st.got[p.id] = true;
          const next = nextStage(p.stage);
          if (p.finale) { st.finaleOpen[p.stage] = true; if (next) st.unlocked[next.key] = true; }
        });
        Object.keys(st.keys).forEach(function (k) { if (st.solved[st.keys[k]] != null) st.finaleOpen[k] = true; });
        if (j.hints == null) st.hints = Math.max(START_HINTS, j.loupe || 0); // saves from when hints were a found tool
        delete st.loupe; delete st.hasLoupe; delete st.hasLamp;
        return st;
      }
    } catch (e) { window.saveError = String(e && e.stack); /* storage unavailable: play without saving */ }
    return fresh();
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ } }

  function done(p) { return state.solved[p.id] != null; }
  function took(p) { return state.solved[p.id] === SKIPPED ? 'Skipped with a free puzzle.' : 'Restored in ' + clock(state.solved[p.id]) + '.'; }
  // the time prize is one try: it is used up the moment the picture is first opened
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
  // The finished picture shown on the map and the story card.
  function cover(p) { return p.cover || (p.file ? p.id : p.stages[p.stages.length - 1].scene); }
  // The only thing shown about a picture before it is restored.
  function kind(p) {
    return p.stages.map(function (st) { return S.typeName(st.type); }).join(', then ');
  }
  // A picture drawn into `box` once its file has loaded (at once if it already has).
  function paintInto(box, scene, height) {
    if (Art.loaded(scene)) { box.appendChild(Art.render(scene, height)); return; }
    Art.load(scene).then(function () { box.replaceChildren(Art.render(scene, height)); }, function () { /* leave it blank */ });
  }

  // ---- Hub -------------------------------------------------------------------

  function renderHub() {
    const restored = S.puzzles.filter(done).length;
    document.documentElement.style.setProperty('--light', String(restored / S.puzzles.length));
    $('progress').textContent = restored + ' of ' + S.puzzles.length + ' pictures restored' + (DEV ? ' · DEV MODE' : '');

    if (view == null || !stageOpen(view)) view = currentStage();
    const stage = STAGE[view];
    const tabs = $('chapters');
    tabs.replaceChildren();
    Object.keys(S.chapters).forEach(function (key) {
      const ch = Number(key), stages = S.stages.filter(function (st) { return st.chapter === ch; });
      const open = stages.some(function (st) { return stageOpen(st.key); });
      // a chapter's name stays hidden until the way there has been found
      const t = el('button', ch === stage.chapter ? 'current' : '', open ? S.chapters[ch] : 'Chapter ' + ch);
      t.type = 'button';
      t.disabled = !open;
      t.addEventListener('click', function () {
        const busy = stages.filter(function (st) { return stageOpen(st.key); });
        view = busy[busy.length - 1].key;
        renderHub();
      });
      tabs.appendChild(t);
    });
    const stabs = $('stages');
    stabs.replaceChildren();
    S.stages.filter(function (st) { return st.chapter === stage.chapter; }).forEach(function (st) {
      const open = stageOpen(st.key);
      const t = el('button', st.key === view ? 'current' : '', open ? st.name : 'Stage ' + (st.index + 1));
      t.type = 'button';
      t.disabled = !open;
      t.addEventListener('click', function () { view = st.key; renderHub(); });
      stabs.appendChild(t);
    });

    const m = window.Maps.get(stage), map = $('map');
    map.innerHTML = m.svg;
    stage.puzzles.forEach(function (p) {
      map.appendChild(spot(p, m.spots[p.id], done(p), !p.finale || !!state.finaleOpen[p.stage]));
    });

    const tools = $('tools');
    tools.replaceChildren();
    tools.appendChild(el('div', 'tool', 'Hints: ' + state.hints + '. Press Hint during a puzzle; what it does there is written under the title. You earn one for every picture you restore.'));
    tools.appendChild(el('div', 'tool', 'Free puzzles: ' + state.tokens + '. Spend one to skip a puzzle. Earn one by restoring a finale, and ' + TIMED_PRIZE + ' by beating the time on the one picture in each place that shows a time to beat. You get one try at it.'));
    tools.appendChild(el('div', 'tool' + (state.fragments ? '' : ' missing'),
      state.fragments ? 'Fragments: ' + state.fragments + ' of 7. They fit nowhere yet.' : 'A tray for leftover pieces. Empty.'));

    if (DEV) (S.bench || []).forEach(function (p) { // puzzle types being tried out
      const t = el('button', 'tool', p.title);
      t.type = 'button';
      t.dataset.id = p.id;
      t.addEventListener('click', function () { start(p); });
      tools.appendChild(t);
    });

    $('journalhead').textContent = 'Her notebook: ' + stage.name;
    const journal = $('journal');
    journal.replaceChildren();
    stage.puzzles.forEach(function (p) {
      if (state.solved[p.id] == null) return;
      const item = el('article');
      item.appendChild(el('h3', '', p.title));
      item.appendChild(el('p', '', p.memory));
      journal.appendChild(item);
    });
    if (!journal.children.length) journal.appendChild(el('p', 'empty', 'These pages are blank. Restore a picture here to fill them.'));
  }

  // Every picture in an open stage can be played, in any order.
  function stageOpen(key) { return !!state.unlocked[key]; }
  // The newest open stage that still has work in it, else the newest open one.
  function currentStage() {
    const open = S.stages.filter(function (st) { return stageOpen(st.key); });
    const busy = open.filter(function (st) { return st.puzzles.some(function (p) { return state.solved[p.id] == null; }); });
    const list = busy.length ? busy : open;
    return list[list.length - 1].key;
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
    if (solved) paintInto(pic, cover(p), 128);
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
    if (p) paintInto(pic, cover(p), 300);
    $('cardtitle').textContent = p ? p.title : S.title;
    $('cardtag').textContent = p ? p.tag : '';
    const body = $('cardbody');
    body.replaceChildren();
    (p ? [p.memory] : S.intro).forEach(function (t) { body.appendChild(el('p', '', t)); });
    lines.forEach(function (t) { body.appendChild(el('p', 'reward', t)); });
    $('cardagain').hidden = !replay;
    $('cardagain').onclick = function () { $('card').hidden = true; start(p); };
    $('cardok').textContent = p ? 'Back to the map' : 'Open the workshop';
    $('card').hidden = false;
  }

  // ---- Runner -----------------------------------------------------------------

  const cv = $('cv'), ctx = cv.getContext('2d');
  let W = 1, H = 1;

  let starting = null;
  function start(p) {
    const scenes = p.stages.map(function (st) { return st.scene; });
    if (!scenes.every(Art.loaded)) {
      starting = p;
      $('progress').textContent = 'Fetching the picture…';
      Art.load(scenes).then(function () { if (starting === p) { starting = null; renderHub(); start(p); } },
        function (err) { starting = null; $('progress').textContent = err.message; });
      return;
    }
    starting = null;
    // a finale left half-way resumes at the stage it had reached, with its clock
    const kept = state.progress[p.id] || { stage: 0, secs: 0 };
    if (kept.stage >= p.stages.length) kept.stage = 0;
    const timed = isTimed(p);
    if (timed) {
      if (!window.confirm('This picture has a time to beat: ' + clock(p.par) + ' wins ' + TIMED_PRIZE + ' free puzzles.\n\nYou get one try. The clock starts now, and the chance is gone if you leave or run over.\n\nStart?')) return;
      state.timedTried[p.stage] = true;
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
    if (!state.got[p.id] && p.stage) { // what the story hands out, however the picture got done
      state.got[p.id] = true;
      const next = nextStage(p.stage);
      if (state.keys[p.stage] === p.id && !state.finaleOpen[p.stage]) {
        state.finaleOpen[p.stage] = true;
        lines.push(S.keys[p.stage]);
      }
      if (p.finale && next && !state.unlocked[next.key]) {
        state.unlocked[next.key] = true;
        view = next.key; // the map moves to the new place
        lines.push(next.chapter !== STAGE[p.stage].chapter ? S.chapters[next.chapter] + ' is open.' : next.name + ' is open.');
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

  renderHub();
  if (!state.intro) showCard(null, [], false);
  // Development: ?dev&stage=<key> shows that stage's map; ?dev&play=<id> opens that puzzle at
  // once (for screenshots and checks).
  const at = DEV && /[?&]stage=([^&]+)/.exec(location.search);
  if (at && STAGE[at[1]]) { view = at[1]; $('card').hidden = true; renderHub(); }
  const direct = DEV && /[?&]play=([^&]+)/.exec(location.search);
  if (direct) {
    const p = S.puzzles.concat(S.bench || []).find(function (q) { return q.id === decodeURIComponent(direct[1]); });
    if (p) { $('card').hidden = true; start(p); }
  }
})();
