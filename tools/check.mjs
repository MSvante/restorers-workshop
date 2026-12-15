#!/usr/bin/env node
// Checks the chapter files: every stage complete, every picture file present, every puzzle
// buildable. Run from anywhere:  node tools/check.mjs [chapter number]
// Prints one line per stage, then every problem found. Exit code 1 if there are errors.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const only = process.argv[2] ? Number(process.argv[2]) : null;
const ctx = { window: {}, document: {}, console };
ctx.window.document = ctx.document;
vm.createContext(ctx);
const errors = [], warns = [];
function run(file) {
  try { vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), ctx, { filename: file }); }
  catch (e) { errors.push(file + ': ' + e.message); }
}
['js/art.js', 'js/story.js'].forEach(run);
ctx.Story = ctx.window.Story;
run('js/content.js');
for (let n = 1; n <= 7; n++) run('js/chapters/ch' + n + '.js');
if (errors.length) { console.log(errors.join('\n')); process.exit(1); }
ctx.window.Art = ctx.window.Art; // build() defines scenes on Art
const S = ctx.window.Story.build();

function jpegSize(file) {
  const b = fs.readFileSync(file);
  let i = 2;
  while (i < b.length) {
    if (b[i] !== 0xFF) { i++; continue; }
    const m = b[i + 1], len = b.readUInt16BE(i + 2);
    if (m >= 0xC0 && m <= 0xCF && m !== 0xC4 && m !== 0xC8 && m !== 0xCC) return { h: b.readUInt16BE(i + 5), w: b.readUInt16BE(i + 7) };
    i += 2 + len;
  }
  return null;
}
const TYPES = Object.keys(S.GEN);
const seen = {};
const lines = [];
for (const st of S.stages) {
  const ch = st.chapter;
  if (only && ch !== only) continue;
  const where = 'stage ' + st.key + ' (' + st.name + ')';
  const E = m => errors.push(where + ': ' + m), Wn = m => warns.push(where + ': ' + m);
  if (!st.name) E('no name');
  if (!st.keyText) E('no keyText');
  if (st.map !== 'workshop' && !fs.existsSync(path.join(root, 'pictures/maps', st.map || '-'))) E('map file missing: pictures/maps/' + st.map);
  if (st.puzzles.length !== 10) (st.puzzles.length < 10 ? Wn : E)(st.puzzles.length + ' pictures, not 10');
  const fins = st.puzzles.filter(p => p.finale);
  if (fins.length !== 1) E(fins.length + ' finales, not 1');
  else if (st.puzzles[st.puzzles.length - 1] !== fins[0]) E('the finale must be last in the list');
  const types = {};
  for (const p of st.puzzles) {
    const at = where + ' ' + p.id + ': ';
    const PE = m => errors.push(at + m), PW = m => warns.push(at + m);
    if (seen[p.id]) PE('id also used in stage ' + seen[p.id]); seen[p.id] = st.key;
    if (!/^[a-z0-9][a-z0-9-]*$/.test(p.id)) PE('id should be lowercase letters, digits and dashes');
    for (const f of ['title', 'tag', 'memory']) if (!p[f]) PE('no ' + f);
    if (p.memory && p.memory.split(/\s+/).length > 75) PW('memory is ' + p.memory.split(/\s+/).length + ' words; keep it under 75');
    if (p.finale && st.index === 4 && ch < 7 && p.reward !== 'fragment') PE("the chapter's last finale should have reward: 'fragment'");
    if (p.reward && !(p.finale && st.index === 4)) PE('only the last finale of a chapter gives a fragment');
    p.stages.forEach(s => { types[s.type] = (types[s.type] || 0) + 1; });
    if (!p.file) continue; // written out in full (the first stage of chapters 1 to 4)
    const file = path.join(root, 'pictures', p.file + '.jpg');
    if (!fs.existsSync(file)) { PE('picture missing: pictures/' + p.file + '.jpg'); continue; }
    const size = jpegSize(file);
    if (!size) { PE('cannot read ' + p.file + '.jpg as a JPEG'); continue; }
    const aspect = size.w / size.h;
    if (Math.max(size.w, size.h) < 700) PW('picture is small: ' + size.w + 'x' + size.h);
    if (aspect < 0.5 || aspect > 2.2) PE('picture is too narrow or too wide for the puzzles: ' + size.w + 'x' + size.h);
    if (fs.statSync(file).size > 450000) PW('picture file is ' + Math.round(fs.statSync(file).size / 1000) + ' kB; keep it under 450');
    if (p.finale) {
      if (!Array.isArray(p.chain) || p.chain.length < 2 || p.chain.length > 3) { PE('a finale needs chain: [2 or 3 types]'); continue; }
      p.chain.forEach((t, i) => {
        if (!TYPES.includes(t)) PE('unknown type in chain: ' + t);
        if (i > 0 && !S.FEEDABLE[t]) PE(t + ' cannot come after another stage in a chain (only swap, rings, loom, lens)');
        if (t === 'seven') PE('seven cannot be in a chain');
      });
    } else if (!TYPES.includes(p.type) || p.type === 'windows') PE('unknown type: ' + p.type);
    for (const s of p.stages) {
      if (s.type !== 'seven') continue;
      if (!Array.isArray(p.outline) || p.outline.length < 3) { PE('seven needs an outline: [[x, y], ...]'); continue; }
      if (p.outline.some(q => q[0] < 0 || q[0] > 1 || q[1] < 0 || q[1] > 1)) PE('outline points must be shares between 0 and 1');
      const sh = S.sevenShape(p.outline, aspect, s.auto.tris);
      if (sh.count < 28) PE('the hole is only ' + sh.count + ' triangles; draw a bigger outline');
      if (sh.dropped) PW('the outline makes a hole in parts; ' + sh.dropped + ' triangles were left out');
    }
  }
  if (st.spots) for (const [id, xy] of Object.entries(st.spots)) {
    if (!st.puzzles.some(p => p.id === id)) errors.push(where + ': spot for unknown id ' + id);
    if (xy[0] < 40 || xy[0] > 960 || xy[1] < 40 || xy[1] > 560) warns.push(where + ': spot ' + id + ' is near the edge');
  }
  lines.push(where.padEnd(36) + String(st.puzzles.length).padStart(3) + ' pictures  ' + Object.entries(types).map(([t, n]) => t + ' ' + n).join(', '));
}
const chs = Object.keys(S.chapters).map(Number).filter(n => !only || n === only);
for (const n of chs) {
  const count = S.stages.filter(s => s.chapter === n).length;
  if (count !== 5) warns.push('chapter ' + n + ': ' + count + ' stages, not 5');
}
console.log(lines.join('\n'));
console.log('\n' + S.puzzles.length + ' puzzles in all.');
if (warns.length) console.log('\nWarnings:\n  ' + warns.join('\n  '));
if (errors.length) { console.log('\nErrors:\n  ' + errors.join('\n  ')); process.exit(1); }
console.log('\nNo errors.');
