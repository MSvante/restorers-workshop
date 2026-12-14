// The puzzle types. Each factory returns an object with:
//   layout(W, H)  draw(ctx, now)  down/move/up(x, y)  solved()  hint()  status()
// Difficulty is entirely in the cfg object (see story.js).
(function () {
  'use strict';
  const rng = window.Art.rng;

  function shuffle(a, r) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function fit(W, H, aspect, pad) {
    let w = W - pad * 2, h = w / aspect;
    if (h > H - pad * 2) { h = H - pad * 2; w = h * aspect; }
    return { x: (W - w) / 2, y: (H - h) / 2, w: w, h: h };
  }

  // ---- Swap: tiles in the wrong slots. Uneven grids stretch a tile to fit its slot.
  // cfg: cols, rows, uneven, rotate, seed
  function swap(cfg, img) {
    const r = rng(cfg.seed || 1);
    const n = cfg.cols * cfg.rows;

    function cuts(count) {
      const w = [];
      let sum = 0;
      for (let i = 0; i < count; i++) { const v = cfg.uneven ? 0.55 + r() * 1.1 : 1; w.push(v); sum += v; }
      const edges = [0];
      for (let i = 0; i < count; i++) edges.push(edges[i] + w[i] / sum);
      return edges;
    }
    const cx = cuts(cfg.cols), cy = cuts(cfg.rows);
    const perm = [];
    for (let i = 0; i < n; i++) perm.push(i);
    const rot = new Array(n).fill(0); // indexed by tile
    // Tiles of plain dark background all look the same, so on an even grid any of them
    // may lie in any dark slot, either way up. Nobody should have to guess which is which.
    const blank = new Array(n).fill(false);
    if (!cfg.uneven && img.getContext) {
      const c = document.createElement('canvas');
      c.width = cfg.cols * 12; c.height = cfg.rows * 12;
      const x = c.getContext('2d');
      x.drawImage(img, 0, 0, c.width, c.height);
      const d = x.getImageData(0, 0, c.width, c.height).data;
      for (let i = 0; i < n; i++) {
        let top = 0;
        for (let py = 0; py < 12; py++) for (let px = 0; px < 12; px++) {
          const k = (((Math.floor(i / cfg.cols)) * 12 + py) * c.width + (i % cfg.cols) * 12 + px) * 4;
          top = Math.max(top, d[k] * 0.3 + d[k + 1] * 0.6 + d[k + 2] * 0.1);
        }
        blank[i] = top < 26;
      }
    }
    function fits(t, slot) { return t === slot || (blank[t] && blank[slot]); }
    do {
      shuffle(perm, r);
      if (cfg.rotate) for (let i = 0; i < n; i++) rot[i] = r() < 0.5 ? 1 : 0;
    } while (isSolved());

    let b = { x: 0, y: 0, w: 1, h: 1 };
    let selected = -1, pressed = -1, hintSlots = [], hintUntil = 0;

    function isSolved() {
      for (let i = 0; i < n; i++) if (!fits(perm[i], i) || (rot[i] && !blank[i])) return false;
      return true;
    }
    function cell(i) {
      const c = i % cfg.cols, rw = Math.floor(i / cfg.cols);
      return { x: cx[c], y: cy[rw], w: cx[c + 1] - cx[c], h: cy[rw + 1] - cy[rw] };
    }
    function slotAt(x, y) {
      const u = (x - b.x) / b.w, v = (y - b.y) / b.h;
      if (u < 0 || u >= 1 || v < 0 || v >= 1) return -1;
      let c = 0, rw = 0;
      while (cx[c + 1] <= u) c++;
      while (cy[rw + 1] <= v) rw++;
      return rw * cfg.cols + c;
    }

    const api = {
      layout: function (W, H) { b = fit(W, H, img.width / img.height, 14); },
      draw: function (ctx, now) {
        ctx.fillStyle = '#0c0a09';
        ctx.fillRect(b.x - 4, b.y - 4, b.w + 8, b.h + 8);
        for (let s = 0; s < n; s++) {
          const src = cell(perm[s]), dst = cell(s);
          const dx = b.x + dst.x * b.w, dy = b.y + dst.y * b.h, dw = dst.w * b.w, dh = dst.h * b.h;
          ctx.save();
          ctx.translate(dx + dw / 2, dy + dh / 2);
          if (rot[perm[s]]) ctx.rotate(Math.PI);
          ctx.drawImage(img, src.x * img.width, src.y * img.height, src.w * img.width, src.h * img.height, -dw / 2 + 1, -dh / 2 + 1, dw - 2, dh - 2);
          ctx.restore();
          if (s === selected) {
            ctx.strokeStyle = '#ffd76a';
            ctx.lineWidth = 4;
            ctx.strokeRect(dx + 2, dy + 2, dw - 4, dh - 4);
          }
          if (now < hintUntil && hintSlots.indexOf(s) >= 0) {
            ctx.strokeStyle = 'rgba(120,220,255,' + (0.55 + 0.45 * Math.sin(now / 120)) + ')';
            ctx.lineWidth = 6;
            ctx.strokeRect(dx + 3, dy + 3, dw - 6, dh - 6);
          }
        }
      },
      down: function (x, y) { pressed = slotAt(x, y); },
      move: function () {},
      up: function (x, y) {
        const s = slotAt(x, y);
        if (s < 0 || pressed < 0) { pressed = -1; return; }
        let a = -1, c = -1;
        if (s !== pressed) { a = pressed; c = s; selected = -1; }       // drag from one tile to another
        else if (selected < 0) selected = s;                            // first tap
        else if (selected === s) {                                      // tap the selected tile again
          if (cfg.rotate) rot[perm[s]] ^= 1;
          selected = -1;
        } else { a = selected; c = s; selected = -1; }                  // second tap
        if (a >= 0) { const t = perm[a]; perm[a] = perm[c]; perm[c] = t; }
        if (a >= 0 || selected < 0) hintUntil = 0; // the hint stays until the next swap or turn
        pressed = -1;
      },
      solved: isSolved,
      status: function () { return ''; },
      help: 'marks one misplaced tile and the slot it belongs in, until your next move.',
      hint: function () {
        for (let s = 0; s < n; s++) {
          if (!fits(perm[s], s)) { hintSlots = [s, perm[s]]; hintUntil = Infinity; return true; }
        }
        for (let s = 0; s < n; s++) {
          if (rot[perm[s]] && !blank[perm[s]]) { hintSlots = [s]; hintUntil = Infinity; return true; }
        }
        return false;
      }
    };
    // The arrangement as a picture of its own: a finale's first stage rebuilds exactly this.
    api.snapshot = function () {
      const c = document.createElement('canvas'), keep = b;
      c.width = img.width; c.height = img.height;
      b = { x: 0, y: 0, w: c.width, h: c.height };
      api.draw(c.getContext('2d'), 0);
      b = keep;
      return c;
    };
    return api;
  }

  // ---- Rings: the picture cut into rings and sectors around a round centre. The centre
  // is the empty place. A piece next to the gap slides into it: along its own ring, across
  // from the ring inside or outside it, or between the centre and any piece of the innermost
  // ring. The picture is right when every piece is home, which leaves the hole in the middle.
  // cfg: rings, sectors, moves (how long the scramble is), seed
  function rings(cfg, img) {
    const r = rng(cfg.seed || 1);
    const K = cfg.rings, N = cfg.sectors, HUB = 0.24, A = Math.PI * 2 / N;
    const C = K * N;          // the centre cell; it touches every cell of the innermost ring
    const cells = [];         // cells[c] = the piece lying in cell c, or -1 for the gap
    for (let c = 0; c < C; c++) cells.push(c);
    cells.push(-1);
    let gap = C, cxp = 0, cyp = 0, R = 1, hintUntil = 0;

    function around(c) {
      const out = [];
      if (c === C) { for (let j = 0; j < N; j++) out.push(j); return out; }
      const i = Math.floor(c / N), j = c % N;
      out.push(i * N + (j + 1) % N, i * N + (j + N - 1) % N);
      out.push(i > 0 ? (i - 1) * N + j : C);
      if (i < K - 1) out.push((i + 1) * N + j);
      return out;
    }
    function slide(c) { cells[gap] = cells[c]; cells[c] = -1; gap = c; }
    function isSolved() { return gap === C && cells.every(function (t, c) { return t === -1 || t === c; }); }
    do { // scramble with real moves, never straight back, so it can always be undone
      let last = -1;
      for (let m = 0; m < cfg.moves; m++) {
        const opts = around(gap).filter(function (c) { return c !== last; });
        const from = gap;
        slide(opts[Math.floor(r() * opts.length)]);
        last = from;
      }
    } while (isSolved());

    function inner(i) { return R * (HUB + (1 - HUB) * i / K); }
    function wedge(ctx, c, x, y) { // the outline of ring cell c, around (x, y)
      const i = Math.floor(c / N), j = c % N, a0 = j * A - Math.PI / 2;
      ctx.beginPath();
      ctx.arc(x, y, inner(i + 1), a0, a0 + A);
      ctx.arc(x, y, inner(i), a0 + A, a0, true);
      ctx.closePath();
    }
    function disc(ctx, radius) { ctx.beginPath(); ctx.arc(cxp, cyp, radius, 0, Math.PI * 2); }
    function whole(ctx) {
      ctx.save();
      disc(ctx, R);
      ctx.clip();
      ctx.drawImage(img, cxp - R, cyp - R, R * 2, R * 2);
      ctx.restore();
    }
    function cellAt(x, y) {
      const d = Math.hypot(x - cxp, y - cyp);
      if (d < inner(0)) return C;
      if (d >= R) return -1;
      const i = Math.min(K - 1, Math.floor((d / R - HUB) / (1 - HUB) * K));
      let a = Math.atan2(y - cyp, x - cxp) + Math.PI / 2;
      if (a < 0) a += Math.PI * 2;
      return i * N + Math.min(N - 1, Math.floor(a / A));
    }

    const api = {
      layout: function (W, H) { cxp = W / 2; cyp = H / 2; R = Math.min(W, H) / 2 - 16; },
      draw: function (ctx, now) {
        ctx.fillStyle = '#0c0a09';
        disc(ctx, R + 6);
        ctx.fill();
        if (isSolved()) { whole(ctx); return; } // the middle is put back in
        for (let c = 0; c < C; c++) {
          const t = cells[c];
          if (t >= 0) {
            const i = Math.floor(c / N), ti = Math.floor(t / N);
            ctx.save();
            wedge(ctx, c, cxp, cyp);
            ctx.clip();
            ctx.translate(cxp, cyp);
            ctx.rotate(((c % N) - (t % N)) * A);
            // a piece in a foreign ring is scaled to that ring's radius, so it visibly does not fit
            const sc = (inner(i) + inner(i + 1)) / (inner(ti) + inner(ti + 1));
            ctx.scale(sc, sc);
            ctx.drawImage(img, -R, -R, R * 2, R * 2);
            ctx.restore();
          }
          wedge(ctx, c, cxp, cyp);
          ctx.strokeStyle = 'rgba(12,10,9,0.9)';
          ctx.lineWidth = 2;
          ctx.stroke();
        }
        if (cells[C] >= 0) { // a piece resting in the middle: shown whole, shrunk to fit the hole
          const t = cells[C], ti = Math.floor(t / N), mid = (inner(ti) + inner(ti + 1)) / 2;
          const am = ((t % N) + 0.5) * A - Math.PI / 2, px = Math.cos(am) * mid, py = Math.sin(am) * mid;
          const size = Math.max(inner(ti + 1) - inner(ti), 2 * inner(ti + 1) * Math.sin(A / 2));
          const sc = inner(0) * 1.5 / size;
          ctx.save();
          disc(ctx, inner(0) - 2);
          ctx.clip();
          ctx.translate(cxp, cyp);
          ctx.scale(sc, sc);
          ctx.translate(-px, -py);
          wedge(ctx, t, 0, 0);
          ctx.clip();
          ctx.drawImage(img, -R, -R, R * 2, R * 2);
          ctx.restore();
        }
        disc(ctx, inner(0));
        ctx.strokeStyle = 'rgba(12,10,9,0.9)';
        ctx.lineWidth = 2;
        ctx.stroke();
        if (now < hintUntil) { // big number: where the piece belongs. Small number: this cell.
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          for (let c = 0; c <= C; c++) {
            const i = Math.floor(c / N), mid = (inner(i) + inner(i + 1)) / 2, a = ((c % N) + 0.5) * A - Math.PI / 2;
            const x = c === C ? cxp : cxp + Math.cos(a) * mid, y = c === C ? cyp : cyp + Math.sin(a) * mid, t = cells[c];
            ctx.font = '12px Georgia, serif';
            ctx.fillStyle = 'rgba(12,10,9,0.75)';
            ctx.fillRect(x - 23, y + 9, 46, 16);
            ctx.fillStyle = '#cfe6ff';
            ctx.fillText(c === C ? 'middle' : 'cell ' + (c + 1), x, y + 17);
            if (t < 0) continue;
            ctx.font = 'bold 20px Georgia, serif';
            ctx.lineWidth = 4;
            ctx.strokeStyle = 'rgba(12,10,9,0.85)';
            ctx.strokeText(String(t + 1), x, y - 6);
            ctx.fillStyle = t === c ? '#9fd6a3' : '#fff';
            ctx.fillText(String(t + 1), x, y - 6);
          }
          ctx.textAlign = 'start';
          ctx.textBaseline = 'alphabetic';
        }
      },
      down: function (x, y) {
        const c = cellAt(x, y);
        if (c >= 0 && around(gap).indexOf(c) >= 0) slide(c);
      },
      move: function () {},
      up: function () {},
      solved: isSolved,
      status: function () { return ''; },
      help: 'numbers every piece with the cell it belongs in, for 8 seconds. Green means it is home.',
      hint: function () {
        if (isSolved()) return false;
        hintUntil = performance.now() + 8000;
        return true;
      }
    };
    // The arrangement as a picture of its own, for a finale stage that rebuilds it.
    api.snapshot = function () {
      const c = document.createElement('canvas'), keep = [cxp, cyp, R];
      c.width = c.height = Math.min(img.width, img.height);
      const x = c.getContext('2d');
      x.fillStyle = '#14100d';
      x.fillRect(0, 0, c.width, c.height);
      cxp = cyp = c.width / 2; R = c.width / 2 - 6;
      api.draw(x, 0);
      cxp = keep[0]; cyp = keep[1]; R = keep[2];
      return c;
    };
    return api;
  }

  // ---- Jigsaw: rectangular pieces of uneven size that overlap their neighbours. There
  // is no board: pieces lock to each other when they sit right, and then move as one.
  // cfg: cols, rows, overlap (0..0.5), seed,
  //      spin (pieces may be upside down; tap a piece or a group to turn it. Pieces lock when
  //      they face the same way, so the whole picture can also be built upside down)
  function jigsaw(cfg, img) {
    const r = rng(cfg.seed || 1);
    const aspect = img.width / img.height, TOL = 0.03;

    function edges(count) {
      const e = [0];
      for (let i = 1; i < count; i++) e.push((i + (r() - 0.5) * 0.4) / count);
      e.push(1);
      return e;
    }
    const ex = edges(cfg.cols), ey = edges(cfg.rows);
    const pieces = []; // order is stacking order, last on top
    for (let rw = 0; rw < cfg.rows; rw++) {
      for (let c = 0; c < cfg.cols; c++) {
        const w = ex[c + 1] - ex[c], h = ey[rw + 1] - ey[rw];
        const x0 = Math.max(0, ex[c] - w * cfg.overlap * r());
        const y0 = Math.max(0, ey[rw] - h * cfg.overlap * r());
        const x1 = Math.min(1, ex[c + 1] + w * cfg.overlap * r());
        const y1 = Math.min(1, ey[rw + 1] + h * cfg.overlap * r());
        // u, v: where the piece lies, in picture widths/heights from the picture's corner.
        // g: the group it has locked into. It sits right when u = sx and v = sy.
        pieces.push({ sx: x0, sy: y0, sw: x1 - x0, sh: y1 - y0, u: 0, v: 0, g: pieces.length, rot: cfg.spin && r() < 0.5 ? 1 : 0 });
      }
    }
    shuffle(pieces, r);

    let b = { x: 0, y: 0, w: 1, h: 1 }, W = 1, H = 1, scattered = false;
    let drag = -1, lastU = 0, lastV = 0, downX = 0, downY = 0, moved = false, hintPair = [], hintUntil = 0;

    function rect(p) { return { x: b.x + p.u * b.w, y: b.y + p.v * b.h, w: p.sw * b.w, h: p.sh * b.h }; }
    function group(g) { return pieces.filter(function (p) { return p.g === g; }); }
    function oneGroup() { return pieces.every(function (p) { return p.g === pieces[0].g; }); }
    // True neighbours: their places in the finished picture touch or overlap.
    // Where a piece lies in the picture as it faces now: upright, or the picture turned round.
    function place(p) { return p.rot ? { x: 1 - p.sx - p.sw, y: 1 - p.sy - p.sh } : { x: p.sx, y: p.sy }; }
    function touch(p, q) {
      return p.sx < q.sx + q.sw + 0.01 && q.sx < p.sx + p.sw + 0.01 && p.sy < q.sy + q.sh + 0.01 && q.sy < p.sy + p.sh + 0.01;
    }
    // Lock group g onto any neighbour it has been dropped close enough to. Repeats,
    // because joining one group can bring another within reach.
    function join(g) {
      let again = true;
      while (again) {
        again = false;
        const mine = group(g);
        for (let a = 0; a < mine.length && !again; a++) {
          for (let k = 0; k < pieces.length && !again; k++) {
            const p = mine[a], q = pieces[k];
            if (q.g === g || p.rot !== q.rot || !touch(p, q)) continue;
            const hp = place(p), hq = place(q);
            const du = (q.u - hq.x) - (p.u - hp.x), dv = (q.v - hq.y) - (p.v - hp.y);
            if (Math.abs(du) > TOL || Math.abs(dv) > TOL * aspect) continue;
            mine.forEach(function (m) { m.u += du; m.v += dv; });
            const other = q.g;
            pieces.forEach(function (m) { if (m.g === other) m.g = g; });
            again = true;
          }
        }
      }
    }

    return {
      layout: function (w, h) {
        W = w; H = h;
        const full = fit(W, H, aspect, 10);
        b = { w: full.w * 0.62, h: full.h * 0.62 };
        b.x = (W - b.w) / 2;
        b.y = (H - b.h) / 2;
        pieces.forEach(function (p) {
          const pw = p.sw * b.w, ph = p.sh * b.h;
          if (!scattered) {
            p.u = (6 + r() * Math.max(1, W - pw - 12) - b.x) / b.w;
            p.v = (6 + r() * Math.max(1, H - ph - 12) - b.y) / b.h;
          }
        });
        scattered = true;
      },
      draw: function (ctx, now) {
        pieces.forEach(function (p) {
          const q = rect(p), loose = !pieces.some(function (m) { return m !== p && m.g === p.g; });
          if (loose) {
            ctx.fillStyle = 'rgba(0,0,0,0.45)';
            ctx.fillRect(q.x + 3, q.y + 4, q.w, q.h);
          }
          ctx.save();
          ctx.translate(q.x + q.w / 2, q.y + q.h / 2);
          if (p.rot) ctx.rotate(Math.PI);
          ctx.drawImage(img, p.sx * img.width, p.sy * img.height, p.sw * img.width, p.sh * img.height, -q.w / 2, -q.h / 2, q.w, q.h);
          ctx.restore();
          if (loose) {
            ctx.strokeStyle = 'rgba(245,236,214,0.55)';
            ctx.lineWidth = 1;
            ctx.strokeRect(q.x + 0.5, q.y + 0.5, q.w - 1, q.h - 1);
          }
        });
        if (now < hintUntil) {
          ctx.strokeStyle = 'rgba(120,220,255,' + (0.55 + 0.45 * Math.sin(now / 120)) + ')';
          ctx.lineWidth = 5;
          hintPair.forEach(function (p) { const q = rect(p); ctx.strokeRect(q.x, q.y, q.w, q.h); });
        }
      },
      down: function (x, y) {
        for (let i = pieces.length - 1; i >= 0; i--) {
          const q = rect(pieces[i]);
          if (x < q.x || y < q.y || x > q.x + q.w || y > q.y + q.h) continue;
          drag = pieces[i].g;
          lastU = (x - b.x) / b.w; lastV = (y - b.y) / b.h;
          downX = x; downY = y; moved = false;
          const mine = group(drag); // lift the whole group to the top
          mine.forEach(function (m) { pieces.splice(pieces.indexOf(m), 1); });
          mine.forEach(function (m) { pieces.push(m); });
          return;
        }
      },
      move: function (x, y) {
        if (drag < 0) return;
        if (Math.hypot(x - downX, y - downY) > 6) moved = true;
        x = Math.max(4, Math.min(W - 4, x));
        y = Math.max(4, Math.min(H - 4, y));
        const u = (x - b.x) / b.w, v = (y - b.y) / b.h;
        group(drag).forEach(function (m) { m.u += u - lastU; m.v += v - lastV; });
        lastU = u; lastV = v;
      },
      up: function () {
        if (drag < 0) return;
        const mine = group(drag);
        if (cfg.spin && !moved) { // a tap turns the piece, or the whole group, half a turn about its middle
          let u0 = Infinity, v0 = Infinity, u1 = -Infinity, v1 = -Infinity;
          mine.forEach(function (m) {
            u0 = Math.min(u0, m.u); v0 = Math.min(v0, m.v);
            u1 = Math.max(u1, m.u + m.sw); v1 = Math.max(v1, m.v + m.sh);
          });
          mine.forEach(function (m) { m.u = u0 + u1 - m.u - m.sw; m.v = v0 + v1 - m.v - m.sh; m.rot ^= 1; });
        }
        join(drag);
        drag = -1;
        hintUntil = 0; // the hint stays until the next move
        if (oneGroup()) pieces.forEach(function (p) { p.u = p.sx; p.v = p.sy; p.rot = 0; }); // finished: centre it, right way up
      },
      solved: function () { return drag < 0 && oneGroup(); },
      status: function () { return ''; },
      help: 'marks two pieces that belong side by side, until your next move.',
      hint: function () {
        for (let a = 0; a < pieces.length; a++) {
          for (let k = 0; k < pieces.length; k++) {
            if (pieces[a].g !== pieces[k].g && touch(pieces[a], pieces[k])) {
              hintPair = [pieces[a], pieces[k]];
              hintUntil = Infinity;
              return true;
            }
          }
        }
        return false;
      }
    };
  }

  // Shared by the puzzles that have a row along the bottom.
  const TRAY = 62;
  function trayBoxes(W, H, count, maxW) {
    const w = Math.min(maxW, (W - 16) / count - 6), x0 = (W - count * (w + 6) + 6) / 2;
    const boxes = [];
    for (let i = 0; i < count; i++) boxes.push({ x: x0 + i * (w + 6), y: H - TRAY + 8, w: w, h: TRAY - 16 });
    return boxes;
  }
  function boxAt(boxes, x, y) {
    for (let i = 0; i < boxes.length; i++) {
      const q = boxes[i];
      if (x >= q.x && x <= q.x + q.w && y >= q.y && y <= q.y + q.h) return i;
    }
    return -1;
  }

  // ---- Loom: the picture is woven from rows and columns of squares. Push a whole row
  // sideways or a whole column up or down; what leaves one edge comes back in at the other.
  // Every push moves squares that were already right, which is the difficulty.
  // cfg: cols, rows, moves (how many pushes scrambled it), seed
  function loom(cfg, img) {
    const r = rng(cfg.seed || 1);
    const n = cfg.cols * cfg.rows;
    const grid = [];   // grid[slot] = the square lying there
    for (let i = 0; i < n; i++) grid.push(i);
    // Every push made so far, the scramble's included. Undoing them from the end is always
    // one way home, and that is what a hint shows. Pushes on the same line are merged.
    const path = [];
    function push(row, idx, k) { // k squares right (row) or down (column)
      const len = row ? cfg.cols : cfg.rows;
      k = ((k % len) + len) % len;
      if (!k) return;
      const at = function (j) { return row ? idx * cfg.cols + j : j * cfg.cols + idx; };
      const old = [];
      for (let j = 0; j < len; j++) old.push(grid[at(j)]);
      for (let j = 0; j < len; j++) grid[at((j + k) % len)] = old[j];
      const top = path[path.length - 1];
      if (top && top.row === row && top.idx === idx) {
        top.k = (top.k + k) % len;
        if (!top.k) path.pop();
      } else path.push({ row: row, idx: idx, k: k });
    }
    function isSolved() { return grid.every(function (t, i) { return t === i; }); }
    do {
      let row = r() < 0.5, last = -1;
      for (let m = 0; m < cfg.moves; m++) {
        const len = row ? cfg.rows : cfg.cols; // how many lines there are to pick from
        let idx = Math.floor(r() * len);
        if (idx === last) idx = (idx + 1) % len;
        push(row, idx, 1 + Math.floor(r() * ((row ? cfg.cols : cfg.rows) - 1)));
        last = -1;
        row = !row;
      }
    } while (isSolved());

    let b = { x: 0, y: 0, w: 1, h: 1 }, tw = 1, th = 1;
    let drag = null, hint = false; // drag: { c, rw, x, y, row (undefined until the direction is clear), off }

    function tile(ctx, t, x, y) {
      const c = t % cfg.cols, rw = Math.floor(t / cfg.cols);
      ctx.drawImage(img, c * img.width / cfg.cols, rw * img.height / cfg.rows, img.width / cfg.cols, img.height / cfg.rows, x + 1, y + 1, tw - 2, th - 2);
    }
    function arrow(ctx, x0, y0, x1, y1) {
      const a = Math.atan2(y1 - y0, x1 - x0);
      ctx.beginPath();
      ctx.moveTo(x0, y0); ctx.lineTo(x1, y1);
      ctx.moveTo(x1, y1); ctx.lineTo(x1 - 16 * Math.cos(a - 0.5), y1 - 16 * Math.sin(a - 0.5));
      ctx.moveTo(x1, y1); ctx.lineTo(x1 - 16 * Math.cos(a + 0.5), y1 - 16 * Math.sin(a + 0.5));
      ctx.stroke();
    }

    const api = {
      layout: function (W, H) {
        b = fit(W, H, img.width / img.height, 14);
        tw = b.w / cfg.cols; th = b.h / cfg.rows;
      },
      draw: function (ctx, now) {
        ctx.fillStyle = '#0c0a09';
        ctx.fillRect(b.x - 4, b.y - 4, b.w + 8, b.h + 8);
        ctx.save();
        ctx.beginPath();
        ctx.rect(b.x, b.y, b.w, b.h);
        ctx.clip();
        const moving = drag && drag.row !== undefined;
        for (let i = 0; i < n; i++) {
          const c = i % cfg.cols, rw = Math.floor(i / cfg.cols);
          if (moving && (drag.row ? rw === drag.rw : c === drag.c)) continue;
          tile(ctx, grid[i], b.x + c * tw, b.y + rw * th);
        }
        if (moving) { // the line being pushed, drawn three times over so it wraps round the edges
          const len = drag.row ? cfg.cols : cfg.rows;
          for (let j = 0; j < len; j++) {
            for (let w = -1; w <= 1; w++) {
              if (drag.row) tile(ctx, grid[drag.rw * cfg.cols + j], b.x + j * tw + drag.off + w * b.w, b.y + drag.rw * th);
              else tile(ctx, grid[j * cfg.cols + drag.c], b.x + drag.c * tw, b.y + j * th + drag.off + w * b.h);
            }
          }
          ctx.strokeStyle = '#ffd76a';
          ctx.lineWidth = 3;
          if (drag.row) ctx.strokeRect(b.x + 1.5, b.y + drag.rw * th + 1.5, b.w - 3, th - 3);
          else ctx.strokeRect(b.x + drag.c * tw + 1.5, b.y + 1.5, tw - 3, b.h - 3);
        }
        ctx.restore();
        if (hint && path.length) { // undo the last push: the shorter way round
          const m = path[path.length - 1], len = m.row ? cfg.cols : cfg.rows;
          let k = len - m.k;
          if (k > len / 2) k -= len;
          ctx.strokeStyle = 'rgba(120,220,255,' + (0.6 + 0.4 * Math.sin(now / 120)) + ')';
          ctx.lineWidth = 5;
          ctx.lineCap = 'round';
          if (m.row) {
            const y = b.y + (m.idx + 0.5) * th, x0 = b.x + b.w / 2 - Math.sign(k) * tw * Math.abs(k) / 2;
            ctx.strokeRect(b.x + 3, b.y + m.idx * th + 3, b.w - 6, th - 6);
            arrow(ctx, x0, y, x0 + k * tw, y);
          } else {
            const x = b.x + (m.idx + 0.5) * tw, y0 = b.y + b.h / 2 - Math.sign(k) * th * Math.abs(k) / 2;
            ctx.strokeRect(b.x + m.idx * tw + 3, b.y + 3, tw - 6, b.h - 6);
            arrow(ctx, x, y0, x, y0 + k * th);
          }
          ctx.lineCap = 'butt';
        }
      },
      down: function (x, y) {
        if (x < b.x || y < b.y || x >= b.x + b.w || y >= b.y + b.h) return;
        drag = { c: Math.floor((x - b.x) / tw), rw: Math.floor((y - b.y) / th), x: x, y: y, off: 0 };
      },
      move: function (x, y) {
        if (!drag) return;
        const dx = x - drag.x, dy = y - drag.y;
        if (drag.row === undefined) { // the first clear movement decides row or column
          if (Math.max(Math.abs(dx), Math.abs(dy)) < 10) return;
          drag.row = Math.abs(dx) >= Math.abs(dy);
        }
        const span = drag.row ? b.w : b.h;
        drag.off = Math.max(-span, Math.min(span, drag.row ? dx : dy));
      },
      up: function () {
        if (!drag) return;
        if (drag.row !== undefined) {
          const k = Math.round(drag.off / (drag.row ? tw : th));
          if (k) { push(drag.row, drag.row ? drag.rw : drag.c, k); hint = false; } // the hint stays until the next push
        }
        drag = null;
      },
      solved: function () { return !drag && isSolved(); },
      status: function () { return ''; },
      help: 'shows one push that leads home: which row or column, which way, and how far. It stays until your next push.',
      hint: function () {
        if (isSolved()) return false;
        hint = true;
        return true;
      }
    };
    // The arrangement as a picture of its own (see swap's snapshot).
    api.snapshot = function () {
      const c = document.createElement('canvas'), keep = [b, tw, th];
      c.width = img.width; c.height = img.height;
      b = { x: 0, y: 0, w: c.width, h: c.height };
      tw = b.w / cfg.cols; th = b.h / cfg.rows;
      api.draw(c.getContext('2d'), 0);
      b = keep[0]; tw = keep[1]; th = keep[2];
      return c;
    };
    return api;
  }

  // ---- Looking Glass: every square of the picture has been distorted. Lay the lens
  // that undoes it over each square. Each lens is its own opposite, so a square is
  // right when its lenses are exactly its distortions.
  // cfg: cols, rows, kinds (how many of the lenses below are in play), stack (1 or 2
  //      distortions per square), labels (write on each square which lenses lie on it), seed
  const LENSES = [
    { name: 'Mirror', bit: 1 },    // left and right reversed
    { name: 'Flip', bit: 2 },      // top and bottom reversed
    { name: 'Slide', bit: 4 },     // left and right halves trade places
    { name: 'Lift', bit: 8 }       // top and bottom halves trade places
  ];
  function lens(cfg, img) {
    const r = rng(cfg.seed || 1);
    const n = cfg.cols * cfg.rows, kinds = LENSES.slice(0, cfg.kinds || 3);
    const warp = new Array(n).fill(0), worn = new Array(n).fill(0), cache = new Array(n).fill(null);
    do {
      for (let i = 0; i < n; i++) {
        warp[i] = 0;
        const count = r() < 0.15 ? 0 : (cfg.stack === 2 && r() < 0.5 ? 2 : 1);
        while (bits(warp[i]) < count) warp[i] |= kinds[Math.floor(r() * kinds.length)].bit;
      }
    } while (warp.every(function (v) { return v === 0; }));

    let b = { x: 0, y: 0, w: 1, h: 1 }, boxes = [], sel = 0, hintAt = -1;

    function bits(v) { let c = 0; while (v) { c += v & 1; v >>= 1; } return c; }
    function cellRect(i) {
      const c = i % cfg.cols, rw = Math.floor(i / cfg.cols);
      return { x: b.x + c * b.w / cfg.cols, y: b.y + rw * b.h / cfg.rows, w: b.w / cfg.cols, h: b.h / cfg.rows };
    }
    // The square as it looks through its distortions and lenses together.
    function look(i) {
      const q = cellRect(i), w = Math.max(2, Math.round(q.w)), h = Math.max(2, Math.round(q.h)), mask = warp[i] ^ worn[i];
      const key = mask + ':' + w + ':' + h;
      if (cache[i] && cache[i].key === key) return cache[i].cv;
      const c = i % cfg.cols, rw = Math.floor(i / cfg.cols);
      let cv = document.createElement('canvas');
      cv.width = w; cv.height = h;
      let x = cv.getContext('2d');
      x.translate(mask & 1 ? w : 0, mask & 2 ? h : 0);
      x.scale(mask & 1 ? -1 : 1, mask & 2 ? -1 : 1);
      x.drawImage(img, c * img.width / cfg.cols, rw * img.height / cfg.rows, img.width / cfg.cols, img.height / cfg.rows, 0, 0, w, h);
      if (mask & 12) {
        const out = document.createElement('canvas');
        out.width = w; out.height = h;
        const o = out.getContext('2d'), dx = mask & 4 ? Math.round(w / 2) : 0, dy = mask & 8 ? Math.round(h / 2) : 0;
        for (let ix = -1; ix <= 0; ix++) for (let iy = -1; iy <= 0; iy++) o.drawImage(cv, dx + ix * w, dy + iy * h);
        cv = out;
        x = o;
      }
      cache[i] = { key: key, cv: cv };
      return cv;
    }

    const api = {
      layout: function (W, H) {
        b = fit(W, H - TRAY, img.width / img.height, 12);
        boxes = trayBoxes(W, H, kinds.length, 130);
      },
      draw: function (ctx, now) {
        ctx.fillStyle = '#0c0a09';
        ctx.fillRect(b.x - 4, b.y - 4, b.w + 8, b.h + 8);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (let i = 0; i < n; i++) {
          const q = cellRect(i);
          ctx.drawImage(look(i), q.x + 1, q.y + 1, q.w - 2, q.h - 2);
          if (worn[i]) { // glass over the square; the lenses on it are named only when cfg.labels
            ctx.strokeStyle = 'rgba(170,215,255,0.85)';
            ctx.lineWidth = 3;
            ctx.strokeRect(q.x + 4, q.y + 4, q.w - 8, q.h - 8);
            if (cfg.labels) {
              const tags = kinds.filter(function (k) { return worn[i] & k.bit; }).map(function (k) { return k.name; }).join(' + ');
              ctx.font = '12px Georgia, serif';
              const tw = ctx.measureText(tags).width + 10;
              ctx.fillStyle = 'rgba(12,10,9,0.8)';
              ctx.fillRect(q.x + 6, q.y + 6, tw, 18);
              ctx.fillStyle = '#cfe6ff';
              ctx.fillText(tags, q.x + 6 + tw / 2, q.y + 15);
            }
          }
          if (i === hintAt && (warp[i] ^ worn[i])) { // name one lens this square needs, or has too many of
            ctx.strokeStyle = 'rgba(120,220,255,' + (0.55 + 0.45 * Math.sin(now / 120)) + ')';
            ctx.lineWidth = 6;
            ctx.strokeRect(q.x + 3, q.y + 3, q.w - 6, q.h - 6);
            const k = kinds.find(function (k) { return (warp[i] ^ worn[i]) & k.bit; });
            const say = (worn[i] & k.bit ? 'Take off ' : 'Needs ') + k.name;
            ctx.font = 'bold 16px Georgia, serif';
            const tw = ctx.measureText(say).width + 16;
            ctx.fillStyle = 'rgba(12,10,9,0.85)';
            ctx.fillRect(q.x + q.w / 2 - tw / 2, q.y + q.h / 2 - 14, tw, 28);
            ctx.fillStyle = '#cfe6ff';
            ctx.fillText(say, q.x + q.w / 2, q.y + q.h / 2);
          }
        }
        ctx.font = '15px Georgia, serif';
        boxes.forEach(function (q, i) {
          ctx.fillStyle = i === sel ? '#4a3524' : '#2a1e15';
          ctx.fillRect(q.x, q.y, q.w, q.h);
          ctx.strokeStyle = i === sel ? '#ffd76a' : '#6b5138';
          ctx.lineWidth = i === sel ? 3 : 1;
          ctx.strokeRect(q.x, q.y, q.w, q.h);
          ctx.fillStyle = i === sel ? '#ffd76a' : '#f1e6d0';
          ctx.fillText(kinds[i].name, q.x + q.w / 2, q.y + q.h / 2);
        });
        ctx.textAlign = 'start';
        ctx.textBaseline = 'alphabetic';
      },
      // Pick a lens in the tray, then tap a square to lay it on or take it off.
      down: function (x, y) {
        const k = boxAt(boxes, x, y);
        if (k >= 0) { sel = k; return; }
        const u = (x - b.x) / b.w, v = (y - b.y) / b.h;
        if (u < 0 || u >= 1 || v < 0 || v >= 1) return;
        const i = Math.floor(v * cfg.rows) * cfg.cols + Math.floor(u * cfg.cols);
        worn[i] ^= kinds[sel].bit;
        hintAt = -1; // the hint stays until the next lens is laid or lifted
      },
      move: function () {},
      up: function () {},
      solved: function () { return warp.every(function (v, i) { return v === worn[i]; }); },
      status: function () { return ''; },
      help: 'picks one wrong square and names a lens it needs or must lose, until your next move.',
      hint: function () {
        hintAt = warp.findIndex(function (v, i) { return v !== worn[i]; });
        return hintAt >= 0;
      }
    };
    // The distorted picture as a picture of its own (see swap's snapshot).
    api.snapshot = function () {
      const c = document.createElement('canvas'), keep = b;
      c.width = img.width; c.height = img.height;
      b = { x: 0, y: 0, w: c.width, h: c.height };
      api.draw(c.getContext('2d'), 0);
      b = keep;
      return c;
    };
    return api;
  }

  // ---- Windows: the picture is dark. Holes in the dark, each cut to the shape of one thing
  // in the picture, wander about and show what lies under them. Click a hole to mark it,
  // then click where it belongs: a click on the thing it was cut from locks it there. Any
  // other click sends it to that spot, from where it wanders on.
  // cfg: shapes (one outline per thing: a list of [x, y] corners, as shares of the picture's
  //      width and height), drift (speed, picture heights per second), seed
  function windows(cfg, img) {
    const r = rng(cfg.seed || 1);
    const aspect = img.width / img.height;
    // positions are in picture heights: x runs 0..aspect, y runs 0..1.
    // x, y: how far the hole lies from the thing it was cut from.
    const holes = cfg.shapes.map(function (shape) {
      const pts = shape.map(function (p) { return [p[0] * aspect, p[1]]; });
      const xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; });
      return { pts: pts, x0: Math.min.apply(null, xs), x1: Math.max.apply(null, xs), y0: Math.min.apply(null, ys), y1: Math.max.apply(null, ys), x: 0, y: 0, locked: false };
    });
    let b = { x: 0, y: 0, w: 1, h: 1 }, lastNow = 0, marked = null, hinted = null, hintUntil = 0;
    function aim(o) { o.tx = r() * (aspect - (o.x1 - o.x0)) - o.x0; o.ty = r() * (1 - (o.y1 - o.y0)) - o.y0; }
    holes.forEach(function (o) {
      do { aim(o); o.x = o.tx; o.y = o.ty; } while (Math.hypot(o.x, o.y) < 0.25);
      aim(o);
    });
    function open() { return holes.filter(function (o) { return !o.locked; }); }
    function trace(ctx, o, dx, dy) {
      ctx.beginPath();
      o.pts.forEach(function (p, i) {
        const X = b.x + (p[0] + dx) * b.h, Y = b.y + (p[1] + dy) * b.h;
        if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y);
      });
      ctx.closePath();
    }
    function inside(o, x, y, atHome) { // is the screen point on the hole (or on the thing it was cut from)?
      const px = (x - b.x) / b.h - (atHome ? 0 : o.x), py = (y - b.y) / b.h - (atHome ? 0 : o.y);
      let hit = false;
      for (let i = 0, j = o.pts.length - 1; i < o.pts.length; j = i++) {
        const p = o.pts[i], q = o.pts[j];
        if ((p[1] > py) !== (q[1] > py) && px < (q[0] - p[0]) * (py - p[1]) / (q[1] - p[1]) + p[0]) hit = !hit;
      }
      return hit;
    }
    function show(ctx, o, color, width) { // the picture through one hole, and its rim
      ctx.save();
      trace(ctx, o, o.x, o.y);
      ctx.clip();
      ctx.drawImage(img, b.x, b.y, b.w, b.h);
      ctx.restore();
      trace(ctx, o, o.x, o.y);
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.lineJoin = 'round';
      ctx.stroke();
    }

    return {
      layout: function (W, H) { b = fit(W, H, aspect, 12); },
      draw: function (ctx, now) {
        const dt = lastNow ? Math.min(0.05, (now - lastNow) / 1000) : 0;
        lastNow = now;
        if (!open().length) { ctx.drawImage(img, b.x, b.y, b.w, b.h); return; }
        ctx.fillStyle = '#000';
        ctx.fillRect(b.x, b.y, b.w, b.h);
        ctx.save();
        ctx.beginPath();
        ctx.rect(b.x, b.y, b.w, b.h);
        ctx.clip();
        holes.forEach(function (o) { if (o.locked) show(ctx, o, '#8a6a3c', 2); });
        const hinting = now < hintUntil && hinted && !hinted.locked;
        if (hinting) { // where the hinted hole belongs
          trace(ctx, hinted, 0, 0);
          ctx.strokeStyle = 'rgba(120,220,255,' + (0.55 + 0.45 * Math.sin(now / 120)) + ')';
          ctx.lineWidth = 3;
          ctx.setLineDash([8, 6]);
          ctx.stroke();
          ctx.setLineDash([]);
        }
        holes.forEach(function (o) {
          if (o.locked) return;
          const d = Math.hypot(o.tx - o.x, o.ty - o.y), step = cfg.drift * dt;
          if (d <= step) aim(o);
          else { o.x += (o.tx - o.x) / d * step; o.y += (o.ty - o.y) / d * step; }
          if (o === marked) show(ctx, o, '#fff', 3 + 2 * Math.abs(Math.sin(now / 200))); // the marked hole: white, pulsing
          else show(ctx, o, hinting && o === hinted ? '#78dcff' : '#ffd76a', 3);
        });
        ctx.restore();
        ctx.strokeStyle = '#3a2a1e';
        ctx.lineWidth = 2;
        ctx.strokeRect(b.x, b.y, b.w, b.h);
      },
      down: function (x, y) {
        if (x < b.x || y < b.y || x > b.x + b.w || y > b.y + b.h) return;
        for (let i = holes.length - 1; i >= 0; i--) { // a click on a hole marks it; on the marked one, unmarks it
          const o = holes[i];
          if (o.locked || !inside(o, x, y)) continue;
          marked = o === marked ? null : o;
          holes.splice(i, 1); // the marked hole lies on top
          holes.push(o);
          return;
        }
        if (!marked) return;
        const o = marked;
        if (inside(o, x, y, true)) { o.x = 0; o.y = 0; o.locked = true; }
        else { // not its place: it goes where the click was, so you see what is there
          o.x = (x - b.x) / b.h - (o.x0 + o.x1) / 2;
          o.y = (y - b.y) / b.h - (o.y0 + o.y1) / 2;
          aim(o);
        }
        marked = null;
      },
      move: function () {},
      up: function () {},
      solved: function () { return !open().length; },
      status: function () { return ''; },
      help: 'shows, for 10 seconds, where one of the holes belongs.',
      hint: function () {
        const left = open();
        if (!left.length) return false;
        hinted = left[0];
        hintUntil = performance.now() + 10000;
        return true;
      }
    };
  }

  // ---- Trays: the picture is cut into long strips that overlap, and the strips are sorted
  // into five trays. Each tray lies under coloured glass, and a strip keeps the colour of
  // its glass until it locks onto another strip. There is no board: build it anywhere.
  // cfg: bands (strips from top to bottom), cuts (most pieces a band is cut into), overlap, seed
  const GLASS = [
    { name: 'Red', hue: '#d9584f' }, { name: 'Green', hue: '#4fa85a' }, { name: 'Blue', hue: '#4f7fd9' },
    { name: 'Yellow', hue: '#d9b53f' }, { name: 'Grey', hue: '#808080' }
  ];
  function trays(cfg, img) {
    const r = rng(cfg.seed || 1);
    const aspect = img.width / img.height, TOL = 0.03;
    function edges(count, wobble) {
      const e = [0];
      for (let i = 1; i < count; i++) e.push((i + (r() - 0.5) * wobble) / count);
      e.push(1);
      return e;
    }
    const ey = edges(cfg.bands, 0.4), pieces = [];
    for (let rw = 0; rw < cfg.bands; rw++) {
      const parts = 2 + Math.floor(r() * (cfg.cuts - 1)), ex = edges(parts, 0.7);
      for (let c = 0; c < parts; c++) {
        const w = ex[c + 1] - ex[c], h = ey[rw + 1] - ey[rw];
        const x0 = Math.max(0, ex[c] - w * cfg.overlap * r() * 0.5), y0 = Math.max(0, ey[rw] - h * cfg.overlap * r());
        const x1 = Math.min(1, ex[c + 1] + w * cfg.overlap * r() * 0.5), y1 = Math.min(1, ey[rw + 1] + h * cfg.overlap * r());
        pieces.push({ sx: x0, sy: y0, sw: x1 - x0, sh: y1 - y0, u: 0, v: 0, g: pieces.length, out: false, tray: 0 });
      }
    }
    shuffle(pieces, r);
    pieces.forEach(function (p, i) { p.tray = i % GLASS.length; });
    // The picture as seen through each glass, at half size.
    const tinted = GLASS.map(function (g) {
      if (!img.getContext) return img;
      const c = document.createElement('canvas');
      c.width = Math.round(img.width / 2); c.height = Math.round(img.height / 2);
      const x = c.getContext('2d');
      x.drawImage(img, 0, 0, c.width, c.height);
      x.globalCompositeOperation = 'color'; // the glass gives its colour, the picture keeps its light and dark
      x.fillStyle = g.hue;
      x.fillRect(0, 0, c.width, c.height);
      return c;
    });

    let b = { x: 0, y: 0, w: 1, h: 1 }, W = 1, H = 1, T = 100, tabs = [], sel = 0;
    let drag = -1, lastU = 0, lastV = 0, hintPair = [], hinting = false;

    function rect(p) { return { x: b.x + p.u * b.w, y: b.y + p.v * b.h, w: p.sw * b.w, h: p.sh * b.h }; }
    function group(g) { return pieces.filter(function (p) { return p.g === g; }); }
    function alone(p) { return !pieces.some(function (m) { return m !== p && m.g === p.g; }); }
    function oneGroup() { return pieces.every(function (p) { return p.out && p.g === pieces[0].g; }); }
    function touch(p, q) {
      return p.sx < q.sx + q.sw + 0.01 && q.sx < p.sx + p.sw + 0.01 && p.sy < q.sy + q.sh + 0.01 && q.sy < p.sy + p.sh + 0.01;
    }
    function join(g) {
      let again = true;
      while (again) {
        again = false;
        const mine = group(g);
        for (let a = 0; a < mine.length && !again; a++) {
          for (let k = 0; k < pieces.length && !again; k++) {
            const p = mine[a], q = pieces[k];
            if (q.g === g || !q.out || !touch(p, q)) continue;
            const du = (q.u - q.sx) - (p.u - p.sx), dv = (q.v - q.sy) - (p.v - p.sy);
            if (Math.abs(du) > TOL || Math.abs(dv) > TOL * aspect) continue;
            mine.forEach(function (m) { m.u += du; m.v += dv; });
            const other = q.g;
            pieces.forEach(function (m) { if (m.g === other) m.g = g; });
            again = true;
          }
        }
      }
    }
    // Where the strips still in the open tray lie: side by side, shrunk to fit.
    function slots() {
      const inTray = pieces.filter(function (p) { return !p.out && p.tray === sel; });
      const slotW = (W - 16) / Math.max(1, inTray.length), top = H - T + 34, room = T - 42;
      return inTray.map(function (p, i) {
        const sc = Math.min(1, (slotW - 12) / (p.sw * b.w), room / (p.sh * b.h));
        const w = p.sw * b.w * sc, h = p.sh * b.h * sc;
        return { p: p, x: 8 + i * slotW + (slotW - w) / 2, y: top + (room - h) / 2, w: w, h: h };
      });
    }
    function paint(ctx, p, q) {
      const src = alone(p) ? tinted[p.tray] : img;
      ctx.drawImage(src, p.sx * src.width, p.sy * src.height, p.sw * src.width, p.sh * src.height, q.x, q.y, q.w, q.h);
    }

    return {
      layout: function (w, h) {
        W = w; H = h;
        T = Math.min(150, Math.max(96, H * 0.24));
        const full = fit(W, H - T, aspect, 10);
        b = { w: full.w * 0.6, h: full.h * 0.6 };
        b.x = (W - b.w) / 2;
        b.y = (H - T - b.h) / 2;
        const tw = Math.min(150, (W - 16) / GLASS.length - 6), x0 = (W - GLASS.length * (tw + 6) + 6) / 2;
        tabs = GLASS.map(function (g, i) { return { x: x0 + i * (tw + 6), y: H - T + 2, w: tw, h: 26 }; });
      },
      draw: function (ctx, now) {
        const pulse = 'rgba(120,220,255,' + (0.55 + 0.45 * Math.sin(now / 120)) + ')';
        pieces.forEach(function (p) {
          if (!p.out) return;
          const q = rect(p), loose = alone(p);
          if (loose) { ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(q.x + 3, q.y + 4, q.w, q.h); }
          paint(ctx, p, q);
          if (loose) { ctx.strokeStyle = 'rgba(245,236,214,0.55)'; ctx.lineWidth = 1; ctx.strokeRect(q.x + 0.5, q.y + 0.5, q.w - 1, q.h - 1); }
          if (hinting && hintPair.indexOf(p) >= 0) { ctx.strokeStyle = pulse; ctx.lineWidth = 5; ctx.strokeRect(q.x, q.y, q.w, q.h); }
        });
        ctx.fillStyle = '#1b1511'; // the trays
        ctx.fillRect(0, H - T, W, T);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '14px Georgia, serif';
        tabs.forEach(function (q, i) {
          const left = pieces.filter(function (p) { return !p.out && p.tray === i; }).length;
          ctx.fillStyle = i === sel ? '#4a3524' : '#2a1e15';
          ctx.fillRect(q.x, q.y, q.w, q.h);
          ctx.strokeStyle = i === sel ? '#ffd76a' : '#6b5138';
          ctx.lineWidth = i === sel ? 3 : 1;
          if (hinting && hintPair.some(function (p) { return !p.out && p.tray === i; })) { ctx.strokeStyle = pulse; ctx.lineWidth = 4; }
          ctx.strokeRect(q.x, q.y, q.w, q.h);
          ctx.fillStyle = left ? (i === sel ? '#ffd76a' : '#f1e6d0') : '#6b5c4a';
          ctx.fillText(GLASS[i].name + ' (' + left + ')', q.x + q.w / 2, q.y + q.h / 2);
        });
        ctx.textAlign = 'start';
        ctx.textBaseline = 'alphabetic';
        slots().forEach(function (s) {
          paint(ctx, s.p, s);
          ctx.strokeStyle = hinting && hintPair.indexOf(s.p) >= 0 ? pulse : 'rgba(245,236,214,0.55)';
          ctx.lineWidth = hinting && hintPair.indexOf(s.p) >= 0 ? 4 : 1;
          ctx.strokeRect(s.x + 0.5, s.y + 0.5, s.w - 1, s.h - 1);
        });
      },
      down: function (x, y) {
        if (y >= H - T) {
          const t = boxAt(tabs, x, y);
          if (t >= 0) { sel = t; return; }
          const s = slots().find(function (s) { return x >= s.x && x <= s.x + s.w && y >= s.y && y <= s.y + s.h; });
          if (!s) return;
          const p = s.p; // lift the strip out of its tray, full size, under the finger
          p.out = true;
          p.u = (x - b.x) / b.w - p.sw / 2;
          p.v = (y - b.y) / b.h - p.sh / 2;
          pieces.splice(pieces.indexOf(p), 1);
          pieces.push(p);
          drag = p.g;
          lastU = (x - b.x) / b.w; lastV = (y - b.y) / b.h;
          return;
        }
        for (let i = pieces.length - 1; i >= 0; i--) {
          if (!pieces[i].out) continue;
          const q = rect(pieces[i]);
          if (x < q.x || y < q.y || x > q.x + q.w || y > q.y + q.h) continue;
          drag = pieces[i].g;
          lastU = (x - b.x) / b.w; lastV = (y - b.y) / b.h;
          const mine = group(drag);
          mine.forEach(function (m) { pieces.splice(pieces.indexOf(m), 1); });
          mine.forEach(function (m) { pieces.push(m); });
          return;
        }
      },
      move: function (x, y) {
        if (drag < 0) return;
        x = Math.max(4, Math.min(W - 4, x));
        y = Math.max(4, Math.min(H - T - 4, y)); // a strip cannot be put back under glass
        const u = (x - b.x) / b.w, v = (y - b.y) / b.h;
        group(drag).forEach(function (m) { m.u += u - lastU; m.v += v - lastV; });
        lastU = u; lastV = v;
      },
      up: function () {
        if (drag < 0) return;
        const mine = group(drag);
        // let go over the trays: it comes to rest just above them
        const low = Math.max.apply(null, mine.map(function (m) { return rect(m).y + rect(m).h * 0.5; })) - (H - T);
        if (low > 0) mine.forEach(function (m) { m.v -= low / b.h; });
        join(drag);
        drag = -1;
        hinting = false;
        if (oneGroup()) pieces.forEach(function (p) { p.u = p.sx; p.v = p.sy; });
      },
      solved: function () { return drag < 0 && oneGroup(); },
      status: function () { return ''; },
      help: 'marks two strips that belong together, on the table or by their tray, until your next move.',
      hint: function () {
        for (let a = 0; a < pieces.length; a++) {
          for (let k = 0; k < pieces.length; k++) {
            if (pieces[a].g !== pieces[k].g && touch(pieces[a], pieces[k])) {
              hintPair = [pieces[a], pieces[k]];
              hinting = true;
              return true;
            }
          }
        }
        return false;
      }
    };
  }

  // ---- Seven: the whole picture is on show, but one thing in it has been cut out, leaving a
  // dark hole on a grid of triangles. Seven plain pieces, each a few triangles, fill the hole
  // exactly. The pieces carry no picture, so only their shapes say where they go, and each
  // can be turned. Fill the hole and the missing part comes back.
  // cfg: shape (the hole, one string per row of triangles: 'x' is part of it; the triangle
  //      at column c of row r points up when c + r is even), at ([x, y] of the shape's top
  //      left corner, as shares of the picture's width and height), side (a triangle's side,
  //      as a share of the picture's height), pieces, seed. Every piece lies turned at random;
  //      a tap turns it a sixth of a turn.
  const PAINTS = ['#e0362c', '#f2d21f', '#35c43a', '#2c57e0', '#8a2fb5', '#f08a1c', '#5b3fd6', '#1fb5b0', '#d94f9a'];
  function seven(cfg, img) {
    const r = rng(cfg.seed || 1);
    const aspect = img.width / img.height, ROOT = Math.sqrt(3) / 2;
    // A cell is a triangle [i, j]: i counts half sides across, j rows down. It spans i..i+2.
    const hole = {};
    cfg.shape.forEach(function (row, j) { for (let i = 0; i < row.length; i++) if (row[i] === 'x') hole[i + ',' + j] = true; });
    const cells = Object.keys(hole).map(function (k) { return k.split(',').map(Number); });
    function up(i, j) { return (((i + j) % 2) + 2) % 2 === 0; }
    function near(c) { return [[c[0] - 1, c[1]], [c[0] + 1, c[1]], [c[0], c[1] + (up(c[0], c[1]) ? 1 : -1)]]; }
    // Grow the pieces from seeds, always feeding the smallest, so they come out even.
    const owner = {}, sizes = [];
    for (let p = 0; p < cfg.pieces; p++) {
      let c, tries = 0;
      do { c = cells[Math.floor(r() * cells.length)]; tries++; }
      while (owner[c] !== undefined || (tries < 200 && near(c).some(function (v) { return owner[v] !== undefined; })));
      owner[c] = p;
      sizes.push(1);
    }
    for (let left = cells.length - cfg.pieces; left > 0;) {
      const order = sizes.map(function (v, p) { return p; }).sort(function (a, c) { return sizes[a] - sizes[c] || a - c; });
      let grew = false;
      for (let o = 0; o < order.length && !grew; o++) {
        const p = order[o], edge = [];
        cells.forEach(function (c) {
          if (owner[c] === p) near(c).forEach(function (v) { if (hole[v] && owner[v] === undefined) edge.push(v); });
        });
        if (!edge.length) continue;
        owner[edge[Math.floor(r() * edge.length)]] = p;
        sizes[p]++;
        left--;
        grew = true;
      }
      if (!grew) break; // a hole in two parts: leave the rest out
    }
    // From here on a triangle is its three corners on the lattice of grid points: point
    // [a, b] lies a sides along the row and b rows down, each row shifted half a side. On
    // that lattice a sixth of a turn about a point is exact: [a, b] -> [-b, a + b].
    function latt(c) {
      const k = up(c[0], c[1]) ? [[c[0], c[1] + 1], [c[0] + 2, c[1] + 1], [c[0] + 1, c[1]]] : [[c[0], c[1]], [c[0] + 2, c[1]], [c[0] + 1, c[1] + 1]];
      return k.map(function (q) { return [(q[0] + 1 - q[1]) / 2, q[1]]; });
    }
    function key(t) { return t.map(function (q) { return q[0] + ',' + q[1]; }).sort().join(' '); }
    const holeTris = cells.map(latt), holeKeys = {};
    holeTris.forEach(function (t) { holeKeys[key(t)] = true; });
    const pieces = [];
    for (let p = 0; p < cfg.pieces; p++) {
      const tris = cells.filter(function (c) { return owner[c] === p; }).map(latt);
      let ma = 0, mb = 0;
      tris.forEach(function (t) { t.forEach(function (q) { ma += q[0]; mb += q[1]; }); });
      // it turns about the grid point nearest its middle
      const pivot = [Math.round(ma / (tris.length * 3)), Math.round(mb / (tris.length * 3))];
      // rot: sixths of a turn. dx, dy: how far it lies from its own place, in half sides and rows.
      pieces.push({ tris: tris, pivot: pivot, rot: Math.floor(r() * 6), dx: 0, dy: 0, set: false, paint: PAINTS[p % PAINTS.length] });
    }
    shuffle(pieces, r);

    let b = { x: 0, y: 0, w: 1, h: 1 }, ox = 0, oy = 0, half = 1, rowH = 1, W = 1, H = 1, scattered = false;
    let drag = null, hinted = null;

    // The piece's triangles on the lattice as it is turned now, before its offset.
    function turned(p) {
      return p.tris.map(function (t) {
        return t.map(function (q) {
          let a = q[0] - p.pivot[0], c = q[1] - p.pivot[1];
          for (let k = 0; k < p.rot; k++) { const na = -c; c = a + c; a = na; }
          return [a + p.pivot[0], c + p.pivot[1]];
        });
      });
    }
    function screen(t, dx, dy) { // screen corners of a lattice triangle moved by dx half sides, dy rows
      return t.map(function (q) { return [ox + (2 * q[0] + q[1] - 1 + dx) * half, oy + (q[1] + dy) * rowH]; });
    }
    function tri(ctx, k) { ctx.moveTo(k[0][0], k[0][1]); ctx.lineTo(k[1][0], k[1][1]); ctx.lineTo(k[2][0], k[2][1]); ctx.closePath(); }
    function hit(p, x, y) {
      return turned(p).some(function (t) {
        const k = screen(t, p.dx, p.dy);
        const s = function (a, d) { return (x - d[0]) * (a[1] - d[1]) - (a[0] - d[0]) * (y - d[1]); };
        const d1 = s(k[0], k[1]), d2 = s(k[1], k[2]), d3 = s(k[2], k[0]);
        return !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0));
      });
    }
    // The hole triangles a piece would cover if it were shifted by whole grid steps (a sides, c rows).
    function keysAt(p, a, c) { return turned(p).map(function (t) { return key(t.map(function (q) { return [q[0] + a, q[1] + c]; })); }); }
    function step(p) { const c = Math.round(p.dy); return [Math.round((p.dx - c) / 2), c]; } // nearest grid step to where it lies
    function covered() { // hole triangles under snapped pieces
      const on = {};
      pieces.forEach(function (p) { if (p.set) { const g = step(p); keysAt(p, g[0], g[1]).forEach(function (k) { on[k] = true; }); } });
      return on;
    }
    function full() { const on = covered(); return holeTris.every(function (t) { return on[key(t)]; }); }
    function home(p) { return p.set && !p.rot && p.dx === 0 && p.dy === 0; }
    function order() { return pieces.filter(function (p) { return p.set; }).concat(pieces.filter(function (p) { return !p.set; })); }

    return {
      layout: function (w, h) {
        W = w; H = h;
        b = fit(W, H, aspect, 12);
        ox = b.x + cfg.at[0] * b.w; oy = b.y + cfg.at[1] * b.h;
        half = cfg.side * b.h / 2; rowH = cfg.side * b.h * ROOT;
        if (!scattered) pieces.forEach(function (p) { // anywhere on the picture, at no grid position
          const pts = [].concat.apply([], turned(p).map(function (t) { return screen(t, 0, 0); }));
          const xs = pts.map(function (q) { return q[0]; }), ys = pts.map(function (q) { return q[1]; });
          const x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
          p.dx = (b.x + 8 + r() * Math.max(1, b.w - (x1 - x0) - 16) - x0) / half + 0.31;
          p.dy = (b.y + 8 + r() * Math.max(1, b.h - (y1 - y0) - 16) - y0) / rowH + 0.27;
        });
        scattered = true;
      },
      draw: function (ctx, now) {
        ctx.drawImage(img, b.x, b.y, b.w, b.h);
        if (!drag && full()) return; // filled: the missing part is back
        ctx.beginPath(); // the hole
        holeTris.forEach(function (t) { tri(ctx, screen(t, 0, 0)); });
        ctx.fillStyle = '#000';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.16)';
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.lineJoin = 'round';
        order().forEach(function (p) {
          const ks = turned(p).map(function (t) { return screen(t, p.dx, p.dy); });
          if (!p.set) { // a loose piece casts a shadow
            ctx.beginPath();
            ks.forEach(function (k) { tri(ctx, k.map(function (q) { return [q[0] + 4, q[1] + 5]; })); });
            ctx.fillStyle = 'rgba(0,0,0,0.4)';
            ctx.fill();
          }
          ctx.beginPath();
          ks.forEach(function (k) { tri(ctx, k); });
          ctx.fillStyle = p.paint;
          ctx.fill();
          ctx.strokeStyle = p === hinted ? '#fff' : 'rgba(0,0,0,0.75)';
          ctx.lineWidth = p === hinted ? 2.5 : 1.2;
          ctx.stroke();
        });
        if (hinted) { // the hinted piece's own place in the hole
          ctx.beginPath();
          hinted.tris.forEach(function (t) { tri(ctx, screen(t, 0, 0)); });
          ctx.strokeStyle = 'rgba(120,220,255,' + (0.6 + 0.4 * Math.sin(now / 120)) + ')';
          ctx.lineWidth = 3;
          ctx.setLineDash([7, 5]);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      },
      down: function (x, y) {
        const list = order();
        for (let i = list.length - 1; i >= 0; i--) {
          const p = list[i];
          if (!hit(p, x, y)) continue;
          drag = { p: p, x: x, y: y, lx: x, ly: y, moved: false };
          p.set = false;
          pieces.splice(pieces.indexOf(p), 1); // lifted to the top
          pieces.push(p);
          return;
        }
      },
      move: function (x, y) {
        if (!drag) return;
        if (Math.hypot(x - drag.x, y - drag.y) > 6) drag.moved = true;
        x = Math.max(4, Math.min(W - 4, x));
        y = Math.max(4, Math.min(H - 4, y));
        drag.p.dx += (x - drag.lx) / half;
        drag.p.dy += (y - drag.ly) / rowH;
        drag.lx = x; drag.ly = y;
      },
      up: function () {
        if (!drag) return;
        const p = drag.p;
        if (!drag.moved) p.rot = (p.rot + 1) % 6; // a tap turns it a sixth of a turn
        const g = step(p), sx = 2 * g[0] + g[1], sy = g[1];
        if (Math.abs(p.dx - sx) < 0.95 && Math.abs(p.dy - sy) < 0.45) {
          const on = covered(); // it snaps where every triangle of it lands on a free part of the hole
          if (keysAt(p, g[0], g[1]).every(function (k) { return holeKeys[k] && !on[k]; })) { p.dx = sx; p.dy = sy; p.set = true; }
        }
        drag = null;
        hinted = null; // the hint stays until the next move
      },
      solved: function () { return !drag && full(); },
      status: function () { return ''; },
      help: 'marks one piece and draws the place in the hole where it goes, until your next move.',
      hint: function () {
        if (full()) return false;
        hinted = pieces.find(function (p) { return !home(p); }) || null;
        return !!hinted;
      }
    };
  }

  window.Puzzles = { swap: swap, rings: rings, jigsaw: jigsaw, loom: loom, lens: lens, windows: windows, trays: trays, seven: seven };
})();
